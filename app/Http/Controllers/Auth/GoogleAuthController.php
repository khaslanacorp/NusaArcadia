<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Services\GamificationService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Laravel\Socialite\Facades\Socialite;
use Laravel\Socialite\Two\AbstractProvider;
use Throwable;

class GoogleAuthController extends Controller
{
    public function __construct(
        private readonly GamificationService $gamificationService,
    ) {}

    /**
     * Redirect the user to Google's OAuth consent screen.
     */
    public function redirect(): RedirectResponse
    {
        $driver = Socialite::driver('google');
        if ($driver instanceof AbstractProvider) {
            $driver->redirectUrl(route('auth.google.callback'));
        }

        return $driver->redirect();
    }

    /**
     * Handle callback from Google OAuth, auto-creating or updating the user.
     */
    public function callback(): RedirectResponse
    {
        try {
            $driver = Socialite::driver('google');
            if ($driver instanceof AbstractProvider) {
                $driver->redirectUrl(route('auth.google.callback'));
            }
            $googleUser = $driver->user();
        } catch (Throwable $e) {
            Log::warning('Google OAuth callback failed', [
                'message' => $e->getMessage(),
            ]);

            return redirect()->route('login')->with(
                'status',
                'Autentikasi Google dibatalkan atau gagal. Silakan coba lagi.'
            );
        }

        $user = User::query()
            ->where('google_id', $googleUser->getId())
            ->orWhere('email', $googleUser->getEmail())
            ->first();

        if (! $user) {
            $user = User::create([
                'name' => $googleUser->getName() ?: ($googleUser->getNickname() ?: 'Penjelajah Nusantara'),
                'email' => $googleUser->getEmail(),
                'google_id' => $googleUser->getId(),
                'avatar' => $googleUser->getAvatar(),
                'email_verified_at' => now(),
                'role' => 'learner',
                'province' => 'Jawa Barat',
                'level' => 1,
                'exp' => 0,
                'rank_points' => 1000,
                'token_artha' => 1,
                'streak_count' => 0,
                'streak_days' => [false, false, false, false, false, false, false],
                'accuracy_rate' => 75,
            ]);
        } else {
            $user->forceFill([
                'google_id' => $user->google_id ?: $googleUser->getId(),
                'avatar' => $googleUser->getAvatar() ?: $user->avatar,
                'email_verified_at' => $user->email_verified_at ?: now(),
            ])->save();
        }

        $this->gamificationService->ensureStarterPusaka($user);

        Auth::login($user, remember: true);

        request()->session()->regenerate();

        return redirect()->intended(route('dashboard'));
    }
}
