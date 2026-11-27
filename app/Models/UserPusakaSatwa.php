<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class UserPusakaSatwa extends Model
{
    protected $fillable = [
        'user_id',
        'pusaka_satwa_id',
        'current_stage',
        'current_exp',
        'next_stage_exp',
        'is_active',
        'unlocked_at',
    ];

    protected function casts(): array
    {
        return [
            'current_stage' => 'integer',
            'current_exp' => 'integer',
            'next_stage_exp' => 'integer',
            'is_active' => 'boolean',
            'unlocked_at' => 'datetime',
        ];
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * @return BelongsTo<PusakaSatwa, $this>
     */
    public function pusakaSatwa(): BelongsTo
    {
        return $this->belongsTo(PusakaSatwa::class);
    }
}
