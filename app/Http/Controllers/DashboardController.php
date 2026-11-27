<?php

namespace App\Http\Controllers;

use App\Models\PusakaSatwa;
use App\Models\Quiz;
use App\Models\User;
use App\Services\GamificationService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __construct(
        private readonly GamificationService $gamificationService,
    ) {}

    public function index(Request $request): Response
    {
        /** @var User $user */
        $user = $request->user();
        $this->gamificationService->ensureStarterPusaka($user);

        $activeEntry = $user->userPusakaSatwas()
            ->with('pusakaSatwa')
            ->where('is_active', true)
            ->first()
            ?? $user->userPusakaSatwas()->with('pusakaSatwa')->first();

        $dailyQuiz = Quiz::query()
            ->where('is_daily', true)
            ->withCount('questions')
            ->first()
            ?? Quiz::query()->withCount('questions')->first();

        $allQuizzes = Quiz::query()
            ->withCount('questions')
            ->get()
            ->map(fn (Quiz $quiz) => [
                'id' => $quiz->id,
                'slug' => $quiz->slug,
                'title' => $quiz->title,
                'opk_category' => $quiz->opk_category,
                'estimated_minutes' => $quiz->estimated_minutes,
                'base_exp' => $quiz->base_exp,
                'questions_count' => $quiz->questions_count,
                'is_daily' => $quiz->is_daily,
            ]);

        $leaderboard = User::query()
            ->orderByDesc('rank_points')
            ->orderByDesc('exp')
            ->take(10)
            ->get()
            ->map(fn (User $u, int $idx) => [
                'rank' => $idx + 1,
                'id' => $u->id,
                'name' => $u->name,
                'level' => $u->level,
                'rank_points' => $u->rank_points,
                'province' => $u->province,
                'is_me' => $u->id === $user->id,
            ]);

        $unlockedCount = $user->userPusakaSatwas()->count();
        $totalPusakaCount = PusakaSatwa::query()->count();

        return Inertia::render('dashboard', [
            'activePusaka' => $activeEntry ? [
                'id' => $activeEntry->id,
                'slug' => $activeEntry->pusakaSatwa->slug,
                'name' => $activeEntry->pusakaSatwa->name,
                'short_name' => explode(' ', $activeEntry->pusakaSatwa->name)[0],
                'region' => $activeEntry->pusakaSatwa->region,
                'title_tagline' => $activeEntry->pusakaSatwa->title_tagline,
                'current_stage' => $activeEntry->current_stage,
                'current_exp' => $activeEntry->current_exp,
                'next_stage_exp' => $activeEntry->next_stage_exp,
            ] : null,
            'dailyQuiz' => $dailyQuiz ? [
                'id' => $dailyQuiz->id,
                'slug' => $dailyQuiz->slug,
                'title' => $dailyQuiz->title,
                'opk_category' => $dailyQuiz->opk_category,
                'estimated_minutes' => $dailyQuiz->estimated_minutes,
                'base_exp' => $dailyQuiz->base_exp,
                'questions_count' => min(5, $dailyQuiz->questions_count ?: 5),
            ] : null,
            'topicQuizzes' => $allQuizzes,
            'leaderboard' => $leaderboard,
            'collectionProgress' => [
                'unlocked' => $unlockedCount,
                'total' => max(12, $totalPusakaCount),
                'available' => $totalPusakaCount,
            ],
        ]);
    }
}
