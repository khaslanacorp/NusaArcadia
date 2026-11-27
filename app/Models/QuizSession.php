<?php

namespace App\Models;

use Carbon\CarbonInterface;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * @property int $id
 * @property int $user_id
 * @property int|null $quiz_id
 * @property string $type
 * @property string $opk_category
 * @property list<int> $question_ids
 * @property array<string, string>|null $answers
 * @property list<int>|null $marked_question_ids
 * @property int $score
 * @property int $total_questions
 * @property int $exp_earned
 * @property CarbonInterface|null $completed_at
 */
class QuizSession extends Model
{
    protected $fillable = [
        'user_id',
        'quiz_id',
        'type',
        'opk_category',
        'question_ids',
        'answers',
        'marked_question_ids',
        'score',
        'total_questions',
        'exp_earned',
        'completed_at',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'question_ids' => 'array',
            'answers' => 'array',
            'marked_question_ids' => 'array',
            'score' => 'integer',
            'total_questions' => 'integer',
            'exp_earned' => 'integer',
            'completed_at' => 'datetime',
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
     * @return BelongsTo<Quiz, $this>
     */
    public function quiz(): BelongsTo
    {
        return $this->belongsTo(Quiz::class);
    }
}
