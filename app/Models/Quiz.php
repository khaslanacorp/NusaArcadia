<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Quiz extends Model
{
    protected $fillable = [
        'slug',
        'title',
        'opk_category',
        'description',
        'estimated_minutes',
        'base_exp',
        'is_daily',
    ];

    protected function casts(): array
    {
        return [
            'estimated_minutes' => 'integer',
            'base_exp' => 'integer',
            'is_daily' => 'boolean',
        ];
    }

    /**
     * @return HasMany<Question, $this>
     */
    public function questions(): HasMany
    {
        return $this->hasMany(Question::class);
    }

    /**
     * @return HasMany<QuizSession, $this>
     */
    public function sessions(): HasMany
    {
        return $this->hasMany(QuizSession::class);
    }
}
