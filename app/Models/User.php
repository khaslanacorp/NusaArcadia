<?php

namespace App\Models;

use Carbon\CarbonInterface;
use Database\Factories\UserFactory;
use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Support\Carbon;
use Laravel\Fortify\TwoFactorAuthenticatable;

/**
 * @property int $id
 * @property string $name
 * @property string $email
 * @property string|null $google_id
 * @property string|null $avatar
 * @property string $role
 * @property string $province
 * @property int $level
 * @property int $exp
 * @property int $rank_points
 * @property int $token_artha
 * @property int $streak_count
 * @property CarbonInterface|null $last_activity_date
 * @property array<int, bool>|null $streak_days
 * @property bool $is_nusapass
 * @property int $arca_daily_quota_used
 * @property CarbonInterface|null $arca_quota_reset_date
 * @property int $accuracy_rate
 * @property Carbon|null $email_verified_at
 * @property string|null $password
 * @property string|null $two_factor_secret
 * @property string|null $two_factor_recovery_codes
 * @property Carbon|null $two_factor_confirmed_at
 * @property string|null $remember_token
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class User extends Authenticatable implements MustVerifyEmail
{
    /**
     * Determine if the user has an active subscription.
     */
    public function hasActiveSubscription(): bool
    {
        return $this->subscription_expires_at && $this->subscription_expires_at->isFuture();
    }

    /** @use HasFactory<UserFactory> */
    use HasFactory, Notifiable, TwoFactorAuthenticatable;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'email',
        'google_id',
        'avatar',
        'password',
        'email_verified_at',
        'role',
        'province',
        'level',
        'exp',
        'rank_points',
        'token_artha',
        'streak_count',
        'last_activity_date',
        'streak_days',
        'is_nusapass',
        'arca_daily_quota_used',
        'arca_quota_reset_date',
        'accuracy_rate',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'two_factor_secret',
        'two_factor_recovery_codes',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'two_factor_confirmed_at' => 'datetime',
            'last_activity_date' => 'date',
            'arca_quota_reset_date' => 'date',
            'streak_days' => 'array',
            'is_nusapass' => 'boolean',
            'level' => 'integer',
            'exp' => 'integer',
            'rank_points' => 'integer',
            'token_artha' => 'integer',
            'streak_count' => 'integer',
            'arca_daily_quota_used' => 'integer',
            'accuracy_rate' => 'integer',
            'subscription_expires_at' => 'datetime',
        ];
    }

    /**
     * @return HasMany<UserPusakaSatwa, $this>
     */
    public function userPusakaSatwas(): HasMany
    {
        return $this->hasMany(UserPusakaSatwa::class);
    }

    /**
     * @return HasOne<UserPusakaSatwa, $this>
     */
    public function activePusaka(): HasOne
    {
        return $this->hasOne(UserPusakaSatwa::class)->where('is_active', true);
    }

    /**
     * @return HasMany<QuizSession, $this>
     */
    public function quizSessions(): HasMany
    {
        return $this->hasMany(QuizSession::class);
    }

    /**
     * @return HasMany<CulturalDirectory, $this>
     */
    public function culturalDirectories(): HasMany
    {
        return $this->hasMany(CulturalDirectory::class);
    }

    /**
     * @return HasMany<ArcaChatLog, $this>
     */
    public function arcaChatLogs(): HasMany
    {
        return $this->hasMany(ArcaChatLog::class);
    }

    /**
     * Compute the remaining Arca AI daily quota (5 per day).
     */
    public function remainingArcaQuota(): int
    {
        $today = now()->toDateString();
        if (! $this->arca_quota_reset_date || $this->arca_quota_reset_date->toDateString() !== $today) {
            return 5;
        }

        return max(0, 5 - $this->arca_daily_quota_used);
    }
}
