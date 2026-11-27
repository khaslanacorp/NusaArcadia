<?php

namespace App\Models;

use Carbon\CarbonInterface;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * @property int $id
 * @property string $room_code
 * @property int $player_1_id
 * @property int|null $player_2_id
 * @property bool $is_bot_match
 * @property string|null $bot_name
 * @property int|null $bot_level
 * @property int|null $bot_accuracy
 * @property string|null $bot_mascot_slug
 * @property string|null $bot_region
 * @property string $opk_category
 * @property string $status
 * @property list<int> $question_ids
 * @property int $current_question_index
 * @property int $player_1_score
 * @property int $player_2_score
 * @property int $player_1_combo
 * @property int $player_2_combo
 * @property array<string, array{option: string|null, is_correct: bool}>|null $player_1_answers
 * @property array<string, array{option: string|null, is_correct: bool}>|null $player_2_answers
 * @property array<string, mixed>|null $last_emote
 * @property int|null $winner_id
 * @property CarbonInterface|null $started_at
 * @property CarbonInterface|null $finished_at
 */
class DuelRoom extends Model
{
    protected $fillable = [
        'room_code',
        'player_1_id',
        'player_2_id',
        'is_bot_match',
        'bot_name',
        'bot_level',
        'bot_accuracy',
        'bot_mascot_slug',
        'bot_region',
        'opk_category',
        'status',
        'question_ids',
        'current_question_index',
        'player_1_score',
        'player_2_score',
        'player_1_combo',
        'player_2_combo',
        'player_1_answers',
        'player_2_answers',
        'last_emote',
        'winner_id',
        'started_at',
        'finished_at',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'is_bot_match' => 'boolean',
            'bot_level' => 'integer',
            'bot_accuracy' => 'integer',
            'question_ids' => 'array',
            'current_question_index' => 'integer',
            'player_1_score' => 'integer',
            'player_2_score' => 'integer',
            'player_1_combo' => 'integer',
            'player_2_combo' => 'integer',
            'player_1_answers' => 'array',
            'player_2_answers' => 'array',
            'last_emote' => 'array',
            'started_at' => 'datetime',
            'finished_at' => 'datetime',
        ];
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function playerOne(): BelongsTo
    {
        return $this->belongsTo(User::class, 'player_1_id');
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function playerTwo(): BelongsTo
    {
        return $this->belongsTo(User::class, 'player_2_id');
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function winner(): BelongsTo
    {
        return $this->belongsTo(User::class, 'winner_id');
    }
}
