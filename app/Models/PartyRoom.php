<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * @property int $id
 * @property string $room_code
 * @property int $host_id
 * @property string $opk_category
 * @property int $question_count
 * @property int $seconds_per_question
 * @property string $mode
 * @property string $status
 * @property list<int>|null $question_ids
 * @property int $current_question_index
 */
class PartyRoom extends Model
{
    protected $fillable = [
        'room_code',
        'host_id',
        'opk_category',
        'question_count',
        'seconds_per_question',
        'mode',
        'status',
        'question_ids',
        'current_question_index',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'question_count' => 'integer',
            'seconds_per_question' => 'integer',
            'question_ids' => 'array',
            'current_question_index' => 'integer',
        ];
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function host(): BelongsTo
    {
        return $this->belongsTo(User::class, 'host_id');
    }

    /**
     * @return HasMany<PartyParticipant, $this>
     */
    public function participants(): HasMany
    {
        return $this->hasMany(PartyParticipant::class);
    }
}
