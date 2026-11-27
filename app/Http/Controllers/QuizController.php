<?php

namespace App\Http\Controllers;

use App\Http\Requests\SubmitQuizRequest;
use App\Models\Question;
use App\Models\Quiz;
use App\Models\QuizSession;
use App\Models\User;
use App\Services\GamificationService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class QuizController extends Controller
{
    public function __construct(
        private readonly GamificationService $gamificationService,
    ) {}

    public function daily(): RedirectResponse
    {
        $daily = Quiz::query()->where('is_daily', true)->first() ?? Quiz::query()->firstOrFail();

        return redirect()->route('quiz.show', ['quiz' => $daily->slug]);
    }

    public function show(Request $request, Quiz $quiz): Response
    {
        $questions = $quiz->questions()->take(5)->get();
        if ($questions->isEmpty()) {
            $questions = Question::query()->inRandomOrder()->take(5)->get();
        }

        return Inertia::render('quiz/play', [
            'quiz' => [
                'id' => $quiz->id,
                'slug' => $quiz->slug,
                'title' => $quiz->title,
                'opk_category' => $quiz->opk_category,
                'estimated_minutes' => $quiz->estimated_minutes,
                'base_exp' => $quiz->base_exp,
            ],
            'questions' => $questions->map(fn (Question $q) => [
                'id' => $q->id,
                'opk_category' => $q->opk_category,
                'region' => $q->region,
                'question_text' => $q->question_text,
                'options' => [
                    'A' => $q->option_a,
                    'B' => $q->option_b,
                    'C' => $q->option_c,
                    'D' => $q->option_d,
                ],
                'correct_option' => $q->correct_option,
                'explanation' => $q->explanation,
                'reference_source' => $q->reference_source,
            ])->values(),
        ]);
    }

    public function submit(SubmitQuizRequest $request, Quiz $quiz): RedirectResponse
    {
        /** @var User $user */
        $user = $request->user();
        $data = $request->validated();

        $questions = Question::query()
            ->whereIn('id', $data['question_ids'])
            ->get()
            ->keyBy('id');

        $correctCount = 0;
        $total = count($data['question_ids']);

        foreach ($data['question_ids'] as $qId) {
            $question = $questions->get($qId);
            $userAns = $data['answers'][(string) $qId] ?? $data['answers'][$qId] ?? null;
            if ($question && $userAns === $question->correct_option) {
                $correctCount++;
            }
        }

        // Base +30 EXP + up to +40 accuracy/combo bonus => max +70 EXP
        $expEarned = $quiz->base_exp + ($correctCount * 8);

        // Update user accuracy rolling average
        $sessionAccuracy = $total > 0 ? (int) round(($correctCount / $total) * 100) : 75;
        $user->accuracy_rate = (int) round(($user->accuracy_rate + $sessionAccuracy) / 2);

        $this->gamificationService->awardExp(
            user: $user,
            amount: $expEarned,
            updateStreak: true,
            rankPointsDelta: $correctCount * 5
        );

        $session = QuizSession::create([
            'user_id' => $user->id,
            'quiz_id' => $quiz->id,
            'type' => 'daily',
            'opk_category' => $quiz->opk_category,
            'question_ids' => $data['question_ids'],
            'answers' => $data['answers'],
            'marked_question_ids' => $data['marked_question_ids'] ?? [],
            'score' => $correctCount,
            'total_questions' => $total,
            'exp_earned' => $expEarned,
            'completed_at' => now(),
        ]);

        return redirect()->route('quiz.result', ['session' => $session->id]);
    }

    public function result(Request $request, QuizSession $session): Response
    {
        /** @var User $user */
        $user = $request->user();
        abort_if($session->user_id !== $user->id, 403);

        $session->load('quiz');
        $questions = Question::query()
            ->whereIn('id', $session->question_ids ?? [])
            ->get()
            ->keyBy('id');

        $markedIds = collect($session->marked_question_ids ?? []);
        $reviewItems = collect($session->question_ids)->map(function (int $qId) use ($questions, $session, $markedIds) {
            $q = $questions->get($qId);
            if (! $q) {
                return null;
            }
            $answers = $session->answers ?? [];
            $selected = $answers[(string) $qId] ?? null;

            return [
                'id' => $q->id,
                'topic_summary' => $q->topic_summary,
                'opk_category' => $q->opk_category,
                'region' => $q->region,
                'question_text' => $q->question_text,
                'options' => [
                    'A' => $q->option_a,
                    'B' => $q->option_b,
                    'C' => $q->option_c,
                    'D' => $q->option_d,
                ],
                'selected_option' => $selected,
                'correct_option' => $q->correct_option,
                'is_correct' => $selected === $q->correct_option,
                'explanation' => $q->explanation,
                'reference_source' => $q->reference_source,
                'is_marked' => $markedIds->contains($q->id),
            ];
        })->filter()->values();

        $activeEntry = $user->activePusaka()->with('pusakaSatwa')->first();

        return Inertia::render('quiz/result', [
            'session' => [
                'id' => $session->id,
                'quiz_title' => $session->quiz ? $session->quiz->title : 'Kuis Nusantara',
                'opk_category' => $session->opk_category,
                'score' => $session->score,
                'total_questions' => $session->total_questions,
                'exp_earned' => $session->exp_earned,
            ],
            'activePusaka' => $activeEntry ? [
                'slug' => $activeEntry->pusakaSatwa->slug,
                'name' => $activeEntry->pusakaSatwa->name,
                'short_name' => explode(' ', $activeEntry->pusakaSatwa->name)[0],
                'current_stage' => $activeEntry->current_stage,
                'current_exp' => $activeEntry->current_exp,
                'next_stage_exp' => $activeEntry->next_stage_exp,
            ] : null,
            'reviewItems' => $reviewItems,
        ]);
    }
}
