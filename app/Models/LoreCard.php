<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class LoreCard extends Model
{
    protected $fillable = [
        'pusaka_satwa_id',
        'order_number',
        'title',
        'opk_tags',
        'narrative',
        'quote',
        'reference_source',
        'unlock_stage_required',
    ];

    protected function casts(): array
    {
        return [
            'opk_tags' => 'array',
            'order_number' => 'integer',
            'unlock_stage_required' => 'integer',
        ];
    }

    /**
     * @return BelongsTo<PusakaSatwa, $this>
     */
    public function pusakaSatwa(): BelongsTo
    {
        return $this->belongsTo(PusakaSatwa::class);
    }
}
