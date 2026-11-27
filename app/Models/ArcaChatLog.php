<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * @property int $id
 * @property int $user_id
 * @property string $user_message
 * @property string $ai_response
 * @property list<string> $references_cited
 * @property list<string>|null $follow_up_topics
 * @property string|null $context_type
 */
class ArcaChatLog extends Model
{
    protected $fillable = [
        'user_id',
        'user_message',
        'ai_response',
        'references_cited',
        'follow_up_topics',
        'context_type',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'references_cited' => 'array',
            'follow_up_topics' => 'array',
        ];
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
