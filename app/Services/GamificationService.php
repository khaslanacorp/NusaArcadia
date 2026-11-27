<?php

namespace App\Services;

use App\Models\PusakaSatwa;
use App\Models\User;
use App\Models\UserPusakaSatwa;
use Illuminate\Support\Carbon;

class GamificationService
{
    /**
     * Ensure a user has starter Pusaka Satwa unlocked (the 3 core MVP mascots or Sembara).
     */
    public function ensureStarterPusaka(User $user): void
    {
        if ($user->userPusakaSatwas()->exists()) {
            return;
        }

        $starters = PusakaSatwa::query()
            ->whereIn('slug', ['sembara-rimba', 'anoa-zirah', 'ora-sebae'])
            ->get();

        foreach ($starters as $pusaka) {
            $isSembara = $pusaka->slug === 'sembara-rimba';
            UserPusakaSatwa::create([
                'user_id' => $user->id,
                'pusaka_satwa_id' => $pusaka->id,
                'current_stage' => 1,
                'current_exp' => $isSembara ? 120 : 40,
                'next_stage_exp' => 450,
                'is_active' => $isSembara,
                'unlocked_at' => now(),
            ]);
        }
    }

    /**
     * Award EXP to user and active Pusaka Satwa, handling level-ups and stage evolutions.
     *
     * @return array{exp_added: int, leveled_up: bool, evolved: bool, new_stage: int, new_level: int}
     */
    public function awardExp(User $user, int $amount, bool $updateStreak = false, int $rankPointsDelta = 0): array
    {
        $this->ensureStarterPusaka($user);

        $oldLevel = $user->level;
        $user->exp += $amount;
        $user->rank_points = max(0, $user->rank_points + $rankPointsDelta);

        // Simple predictable leveling: every 250 EXP = +1 level
        $computedLevel = max(1, (int) floor($user->exp / 250) + 1);
        $leveledUp = $computedLevel > $oldLevel;
        $user->level = $computedLevel;

        if ($updateStreak) {
            $this->touchDailyStreak($user);
        }

        $user->save();

        // Update active Pusaka Satwa EXP & evolution stage (1 -> 2 -> 3)
        $activePusaka = $user->userPusakaSatwas()->where('is_active', true)->first()
            ?? $user->userPusakaSatwas()->first();

        $evolved = false;
        $newStage = 1;

        if ($activePusaka) {
            $oldStage = $activePusaka->current_stage;
            $activePusaka->current_exp = max(0, $activePusaka->current_exp + $amount);

            // Stage thresholds: Stage 1 (0-449), Stage 2 (450-899), Stage 3 (900+)
            if ($activePusaka->current_exp >= 900) {
                $activePusaka->current_stage = 3;
                $activePusaka->next_stage_exp = 1500;
            } elseif ($activePusaka->current_exp >= 450) {
                $activePusaka->current_stage = max(2, $activePusaka->current_stage);
                $activePusaka->next_stage_exp = 900;
            } else {
                $activePusaka->next_stage_exp = 450;
            }

            $evolved = $activePusaka->current_stage > $oldStage;
            $newStage = $activePusaka->current_stage;
            $activePusaka->save();
        }

        // Auto-unlock quiz-gated Pusaka Satwa if user reached the threshold
        $completedQuizzes = $user->quizSessions()->whereNotNull('completed_at')->count();
        $unlockable = PusakaSatwa::query()
            ->where('unlock_quizzes_required', '>', 0)
            ->where('unlock_quizzes_required', '<=', $completedQuizzes)
            ->get();

        foreach ($unlockable as $pusaka) {
            UserPusakaSatwa::firstOrCreate(
                [
                    'user_id' => $user->id,
                    'pusaka_satwa_id' => $pusaka->id,
                ],
                [
                    'current_stage' => 1,
                    'current_exp' => 0,
                    'next_stage_exp' => 450,
                    'is_active' => false,
                    'unlocked_at' => now(),
                ]
            );
        }

        return [
            'exp_added' => $amount,
            'leveled_up' => $leveledUp,
            'evolved' => $evolved,
            'new_stage' => $newStage,
            'new_level' => $user->level,
        ];
    }

    /**
     * Update daily streak and grant +1 Token Artha every 7 consecutive days (Anti Pay-to-Win).
     */
    public function touchDailyStreak(User $user): void
    {
        $today = Carbon::today();
        $lastDate = $user->last_activity_date?->copy()->startOfDay();

        $days = $user->streak_days ?? [false, false, false, false, false, false, false];
        if (count($days) !== 7) {
            $days = [false, false, false, false, false, false, false];
        }

        $dayIndex = ((int) $today->dayOfWeekIso) - 1; // 0 = Senin .. 6 = Minggu

        if ($lastDate === null) {
            $user->streak_count = 1;
            $days[$dayIndex] = true;
        } elseif ($lastDate->equalTo($today)) {
            $days[$dayIndex] = true;
        } elseif ($lastDate->equalTo($today->copy()->subDay())) {
            $user->streak_count += 1;
            $days[$dayIndex] = true;
            if ($user->streak_count > 0 && $user->streak_count % 7 === 0) {
                $user->token_artha += 1;
            }
        } else {
            // Streak reset, start fresh
            $user->streak_count = 1;
            $days = [false, false, false, false, false, false, false];
            $days[$dayIndex] = true;
        }

        $user->streak_days = $days;
        $user->last_activity_date = $today;
    }
}
