<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PartyParticipant extends Model
{
    protected $fillable = [
        'party_room_id',
        'user_id',
        'display_name',
        'avatar_color',
        'is_host',
        'status',
        'score',
        'answers',
    ];

    protected function casts(): array
    {
        return [
            'is_host' => 'boolean',
            'score' => 'integer',
            'answers' => 'array',
        ];
    }

    /**
     * @return BelongsTo<PartyRoom, $this>
     */
    public function partyRoom(): BelongsTo
    {
        return $this->belongsTo(PartyRoom::class);
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
