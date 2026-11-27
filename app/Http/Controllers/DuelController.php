<?php

namespace App\Http\Controllers;

use App\Models\DuelRoom;
use App\Models\Question;
use App\Models\QuizSession;
use App\Models\User;
use App\Services\GamificationService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class DuelController extends Controller
{
    public function __construct(
        private readonly GamificationService $gamificationService,
    ) {}

    public function lobby(Request $request): Response
    {
        /** @var User $user */
        $user = $request->user();
        $this->gamificationService->ensureStarterPusaka($user);

        $friends = User::query()
            ->where('id', '!=', $user->id)
            ->with('activePusaka.pusakaSatwa')
            ->take(3)
            ->get()
            ->map(function (User $u, int $idx) {
                $pusaka = $u->activePusaka?->pusakaSatwa;

                return [
                    'id' => $u->id,
                    'name' => $u->name,
                    'level' => $u->level,
                    'accuracy_rate' => $u->accuracy_rate,
                    'province' => $u->province,
                    'mascot_name' => $pusaka ? explode(' ', $pusaka->name)[0].' (Lv '.$u->level.')' : 'Sembara (Lv '.$u->level.')',
                    'mascot_full' => $pusaka ? $pusaka->name : 'Sembara Rimba',
                    'mascot_slug' => $pusaka ? $pusaka->slug : 'sembara-rimba',
                    'status' => $idx === 2 ? 'Sedang Duel' : 'Siap',
                ];
            });

        $activeRoom = DuelRoom::query()
            ->where('player_1_id', $user->id)
            ->where('status', 'waiting')
            ->latest()
            ->first();

        return Inertia::render('duel/lobby', [
            'friends' => $friends,
            'existingChallengeCode' => $activeRoom?->room_code,
        ]);
    }

    public function startMatchmaking(Request $request): RedirectResponse
    {
        /** @var User $user */
        $user = $request->user();
        $data = $request->validate([
            'opk_category' => ['nullable', 'string', 'max:60'],
            'friend_id' => ['nullable', 'integer', 'exists:users,id'],
            'mode' => ['nullable', 'string', 'in:random,challenge,friend'],
        ]);

        $topic = $data['opk_category'] ?? 'Acak (10 OPK)';
        $mode = $data['mode'] ?? 'random';

        $questionsQuery = Question::query();
        if ($topic !== 'Acak (10 OPK)' && $topic !== '') {
            $questionsQuery->where('opk_category', $topic);
        }
        $questionIds = $questionsQuery->inRandomOrder()->take(5)->pluck('id')->toArray();
        if (count($questionIds) < 5) {
            $extra = Question::query()->whereNotIn('id', $questionIds)->inRandomOrder()->take(5 - count($questionIds))->pluck('id')->toArray();
            $questionIds = array_merge($questionIds, $extra);
        }

        $code = 'DUEL'.strtoupper(Str::random(3)).rand(10, 99);
        while (DuelRoom::where('room_code', $code)->exists()) {
            $code = 'DUEL'.strtoupper(Str::random(4));
        }

        $roomPayload = [
            'room_code' => $code,
            'player_1_id' => $user->id,
            'opk_category' => $topic,
            'status' => 'waiting',
            'question_ids' => $questionIds,
            'player_1_answers' => [],
            'player_2_answers' => [],
        ];

        if ($mode === 'friend' && ! empty($data['friend_id'])) {
            $friend = User::with('activePusaka.pusakaSatwa')->find((int) $data['friend_id']);
            if ($friend instanceof User) {
                $friendSatwa = $friend->activePusaka?->pusakaSatwa;
                $roomPayload['is_bot_match'] = true;
                $roomPayload['bot_name'] = $friend->name;
                $roomPayload['bot_level'] = $friend->level;
                $roomPayload['bot_accuracy'] = $friend->accuracy_rate;
                $roomPayload['bot_mascot_slug'] = $friendSatwa ? $friendSatwa->slug : 'anoa-zirah';
                $roomPayload['bot_region'] = $friend->province;
                $roomPayload['status'] = 'matched';
                $roomPayload['started_at'] = now();
            }
        }

        $room = DuelRoom::create($roomPayload);

        return redirect()->route('duel.room', ['code' => $room->room_code]);
    }

    public function joinByCode(Request $request): RedirectResponse
    {
        /** @var User $user */
        $user = $request->user();
        $data = $request->validate([
            'room_code' => ['required', 'string', 'max:16'],
        ]);

        $code = strtoupper(trim($data['room_code']));
        $room = DuelRoom::where('room_code', $code)->first();

        if (! $room) {
            return back()->with('error', "Kode duel {$code} tidak ditemukan.");
        }

        if ($room->player_1_id !== $user->id && $room->player_2_id === null && ! $room->is_bot_match) {
            $room->update([
                'player_2_id' => $user->id,
                'status' => 'matched',
                'started_at' => now(),
            ]);
        }

        return redirect()->route('duel.room', ['code' => $room->room_code]);
    }

    public function room(Request $request, string $code): Response
    {
        /** @var User $user */
        $user = $request->user();
        $room = DuelRoom::where('room_code', strtoupper($code))->firstOrFail();

        return Inertia::render('duel/room', [
            'initialRoom' => $this->serializeRoom($room, $user),
        ]);
    }

    public function matchBot(Request $request, string $code): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();
        $room = DuelRoom::where('room_code', strtoupper($code))->firstOrFail();

        if ($room->status === 'waiting' && $room->player_2_id === null) {
            $challengers = [
                ['name' => 'Raka', 'level' => 8, 'accuracy' => 70, 'mascot' => 'anoa-zirah', 'region' => 'Sulawesi Selatan'],
                ['name' => 'Nia', 'level' => 6, 'accuracy' => 74, 'mascot' => 'ora-sebae', 'region' => 'Nusa Tenggara Timur'],
            ];
            $pick = $challengers[array_rand($challengers)];

            $room->update([
                'is_bot_match' => true,
                'bot_name' => $pick['name'],
                'bot_level' => $pick['level'],
                'bot_accuracy' => $pick['accuracy'],
                'bot_mascot_slug' => $pick['mascot'],
                'bot_region' => $pick['region'],
                'status' => 'matched',
                'started_at' => now(),
            ]);
        }

        return response()->json($this->serializeRoom($room->fresh(), $user));
    }

    public function beginMatch(Request $request, string $code): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();
        $room = DuelRoom::where('room_code', strtoupper($code))->firstOrFail();

        if ($room->status === 'matched') {
            $room->update([
                'status' => 'ongoing',
                'started_at' => now(),
            ]);
        }

        return response()->json($this->serializeRoom($room->fresh(), $user));
    }

    public function state(Request $request, string $code): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();
        $room = DuelRoom::where('room_code', strtoupper($code))->firstOrFail();

        return response()->json($this->serializeRoom($room, $user));
    }

    public function answer(Request $request, string $code): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();
        $room = DuelRoom::where('room_code', strtoupper($code))->firstOrFail();

        $data = $request->validate([
            'question_index' => ['required', 'integer', 'min:0', 'max:4'],
            'option' => ['nullable', 'string', 'in:A,B,C,D'],
        ]);

        $idx = $data['question_index'];
        $questionIds = $room->question_ids ?? [];
        $questionId = $questionIds[$idx] ?? null;
        $question = $questionId ? Question::find($questionId) : null;
        $isCorrect = $question && $data['option'] === $question->correct_option;

        $isPlayer1 = $room->player_1_id === $user->id;

        if ($isPlayer1) {
            $answers = $room->player_1_answers ?? [];
            if (! array_key_exists((string) $idx, $answers)) {
                $answers[(string) $idx] = [
                    'option' => $data['option'],
                    'is_correct' => $isCorrect,
                ];
                $room->player_1_answers = $answers;
                if ($isCorrect) {
                    $room->player_1_score += 1;
                    $room->player_1_combo += 1;
                } else {
                    $room->player_1_combo = 0;
                }
            }
        } elseif ($room->player_2_id === $user->id) {
            $answers = $room->player_2_answers ?? [];
            if (! array_key_exists((string) $idx, $answers)) {
                $answers[(string) $idx] = [
                    'option' => $data['option'],
                    'is_correct' => $isCorrect,
                ];
                $room->player_2_answers = $answers;
                if ($isCorrect) {
                    $room->player_2_score += 1;
                    $room->player_2_combo += 1;
                } else {
                    $room->player_2_combo = 0;
                }
            }
        }

        // Simulate opponent answer on bot matches
        if ($room->is_bot_match) {
            $botAnswers = $room->player_2_answers ?? [];
            if (! array_key_exists((string) $idx, $botAnswers)) {
                $botCorrect = rand(1, 100) <= ($room->bot_accuracy ?? 70);
                $botAnswers[(string) $idx] = [
                    'option' => $botCorrect && $question ? $question->correct_option : 'A',
                    'is_correct' => $botCorrect,
                ];
                $room->player_2_answers = $botAnswers;
                if ($botCorrect) {
                    $room->player_2_score += 1;
                    $room->player_2_combo += 1;
                } else {
                    $room->player_2_combo = 0;
                }
            }
        }

        $totalQuestions = count($questionIds);
        $nextIndex = $idx + 1;
        if ($nextIndex >= $totalQuestions && $room->status !== 'finished') {
            $room->status = 'finished';
            $room->finished_at = now();
            $room->current_question_index = $totalQuestions - 1;

            if ($room->player_1_score > $room->player_2_score) {
                $room->winner_id = $room->player_1_id;
            } elseif ($room->player_2_score > $room->player_1_score && $room->player_2_id) {
                $room->winner_id = $room->player_2_id;
            }

            $room->save();

            // Award EXP to player(s)
            $this->finalizeDuelRewards($room);
        } else {
            $room->current_question_index = max($room->current_question_index, $nextIndex);
            $room->save();
        }

        return response()->json([
            'is_correct' => $isCorrect,
            'correct_option' => $question?->correct_option,
            'room' => $this->serializeRoom($room->fresh(), $user),
        ]);
    }

    public function emote(Request $request, string $code): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();
        $room = DuelRoom::where('room_code', strtoupper($code))->firstOrFail();

        $data = $request->validate([
            'emote' => ['required', 'string', 'in:Semangat,Mantap,Makasih,Kaget'],
        ]);

        $room->update([
            'last_emote' => [
                'sender_id' => $user->id,
                'sender_name' => $user->name,
                'emote' => $data['emote'],
                'sent_at' => now()->toIso8601String(),
            ],
        ]);

        return response()->json(['last_emote' => $room->last_emote]);
    }

    private function finalizeDuelRewards(DuelRoom $room): void
    {
        $p1 = User::find($room->player_1_id);
        if ($p1) {
            $p1Won = $room->player_1_score >= $room->player_2_score;
            $p1Exp = $p1Won ? 50 : ($room->player_1_score * 8 + 10);
            if ($room->player_1_combo >= 2) {
                $p1Exp += 10;
            }
            $this->gamificationService->awardExp($p1, $p1Exp, true, $p1Won ? 25 : 5);
            QuizSession::create([
                'user_id' => $p1->id,
                'type' => 'duel',
                'opk_category' => $room->opk_category,
                'question_ids' => $room->question_ids,
                'answers' => $room->player_1_answers,
                'score' => $room->player_1_score,
                'total_questions' => count($room->question_ids ?? []),
                'exp_earned' => $p1Exp,
                'completed_at' => now(),
            ]);
        }

        if ($room->player_2_id) {
            $p2 = User::find($room->player_2_id);
            if ($p2) {
                $p2Won = $room->player_2_score > $room->player_1_score;
                $p2Exp = $p2Won ? 50 : ($room->player_2_score * 8 + 10);
                $this->gamificationService->awardExp($p2, $p2Exp, true, $p2Won ? 25 : 5);
            }
        }
    }

    /**
     * @return array<string, mixed>
     */
    private function serializeRoom(DuelRoom $room, User $viewer): array
    {
        $room->loadMissing(['playerOne.activePusaka.pusakaSatwa', 'playerTwo.activePusaka.pusakaSatwa']);

        $questions = Question::query()
            ->whereIn('id', $room->question_ids ?? [])
            ->get()
            ->keyBy('id');

        $orderedQuestions = collect($room->question_ids ?? [])
            ->map(function ($id) use ($questions) {
                $q = $questions->get($id);
                if (! $q) {
                    return null;
                }

                return [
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
                ];
            })
            ->filter()
            ->values();

        $p1 = $room->playerOne;
        $p1Satwa = $p1->activePusaka?->pusakaSatwa;

        $p2 = $room->playerTwo;
        $p2Satwa = $p2?->activePusaka?->pusakaSatwa;

        $opponent = $p2 ? [
            'name' => $p2->name,
            'level' => $p2->level,
            'accuracy' => $p2->accuracy_rate,
            'region' => $p2->province,
            'mascot_name' => $p2Satwa ? $p2Satwa->name : 'Anoa Zirah',
            'mascot_short' => $p2Satwa ? explode(' ', $p2Satwa->name)[0] : 'Anoa Zirah',
            'mascot_slug' => $p2Satwa ? $p2Satwa->slug : 'anoa-zirah',
            'mascot_tagline' => $p2Satwa ? $p2Satwa->title_tagline : 'Tangguh menjaga budaya',
            'mascot_stage' => $p2->activePusaka ? $p2->activePusaka->current_stage : 2,
        ] : ($room->is_bot_match ? [
            'name' => $room->bot_name ?? 'Raka',
            'level' => $room->bot_level ?? 8,
            'accuracy' => $room->bot_accuracy ?? 70,
            'region' => $room->bot_region ?? 'Sulawesi Selatan',
            'mascot_name' => $room->bot_mascot_slug === 'ora-sebae' ? 'Ora Sebae' : 'Anoa Zirah',
            'mascot_short' => $room->bot_mascot_slug === 'ora-sebae' ? 'Ora Sebae' : 'Anoa Zirah',
            'mascot_slug' => $room->bot_mascot_slug ?? 'anoa-zirah',
            'mascot_tagline' => $room->bot_mascot_slug === 'ora-sebae' ? 'Penjelajah Pulau Purba' : 'Tangguh menjaga budaya',
            'mascot_stage' => 2,
        ] : null);

        $isPlayer1 = $room->player_1_id === $viewer->id;

        return [
            'id' => $room->id,
            'room_code' => $room->room_code,
            'opk_category' => $room->opk_category,
            'status' => $room->status,
            'is_bot_match' => $room->is_bot_match,
            'is_player_1' => $isPlayer1,
            'current_question_index' => $room->current_question_index,
            'questions' => $orderedQuestions,
            'player_1' => [
                'id' => $p1->id,
                'name' => $p1->name,
                'level' => $p1->level,
                'accuracy' => $p1->accuracy_rate,
                'region' => $p1->province,
                'mascot_name' => $p1Satwa ? $p1Satwa->name : 'Sembara Rimba',
                'mascot_short' => $p1Satwa ? explode(' ', $p1Satwa->name)[0] : 'Sembara',
                'mascot_slug' => $p1Satwa ? $p1Satwa->slug : 'sembara-rimba',
                'mascot_tagline' => $p1Satwa ? $p1Satwa->title_tagline : 'Penjaga Suara Hutan',
                'mascot_stage' => $p1->activePusaka ? $p1->activePusaka->current_stage : 2,
                'score' => $room->player_1_score,
                'combo' => $room->player_1_combo,
            ],
            'player_2' => $opponent ? [
                ...$opponent,
                'score' => $room->player_2_score,
                'combo' => $room->player_2_combo,
            ] : null,
            'last_emote' => $room->last_emote,
        ];
    }
}
