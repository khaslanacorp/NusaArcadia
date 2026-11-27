<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $user = $request->user();
        $activePusaka = null;

        if ($user) {
            $activeEntry = $user->activePusaka()->with('pusakaSatwa')->first()
                ?? $user->userPusakaSatwas()->with('pusakaSatwa')->first();

            if ($activeEntry) {
                $activePusaka = [
                    'id' => $activeEntry->id,
                    'slug' => $activeEntry->pusakaSatwa->slug,
                    'name' => $activeEntry->pusakaSatwa->name,
                    'short_name' => explode(' ', $activeEntry->pusakaSatwa->name)[0],
                    'region' => $activeEntry->pusakaSatwa->region,
                    'title_tagline' => $activeEntry->pusakaSatwa->title_tagline,
                    'current_stage' => $activeEntry->current_stage,
                    'current_exp' => $activeEntry->current_exp,
                    'next_stage_exp' => $activeEntry->next_stage_exp,
                    'accent_color' => $activeEntry->pusakaSatwa->accent_color,
                ];
            }
        }

        return [
            ...parent::share($request),
            'name' => config('app.name', 'NusaArcadia'),
            'auth' => [
                'user' => $user ? [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                    'avatar' => $user->avatar ?: null,
                    'role' => $user->role,
                    'province' => $user->province,
                    'level' => $user->level,
                    'exp' => $user->exp,
                    'rank_points' => $user->rank_points,
                    'token_artha' => $user->token_artha,
                    'streak_count' => $user->streak_count,
                    'streak_days' => $user->streak_days ?? [false, false, false, false, false, false, false],
                    'accuracy_rate' => $user->accuracy_rate,
                    'arca_remaining_quota' => $user->remainingArcaQuota(),
                    'email_verified_at' => $user->email_verified_at,
                    'created_at' => $user->created_at,
                    'updated_at' => $user->updated_at,
                    'active_pusaka' => $activePusaka,
                ] : null,
            ],
            'flash' => [
                'status' => $request->session()->get('status'),
                'success' => $request->session()->get('success'),
                'error' => $request->session()->get('error'),
            ],
            'sidebarOpen' => ! $request->hasCookie('sidebar_state') || $request->cookie('sidebar_state') === 'true',
        ];
    }
}
