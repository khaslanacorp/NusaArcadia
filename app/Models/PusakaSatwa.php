<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class PusakaSatwa extends Model
{
    protected $fillable = [
        'slug',
        'name',
        'species_name',
        'region',
        'region_filter',
        'opk_category',
        'rarity',
        'title_tagline',
        'description',
        'unlock_requirement_text',
        'unlock_quizzes_required',
        'unlock_token_cost',
        'stage_1_image',
        'stage_2_image',
        'stage_3_image',
        'accent_color',
    ];

    protected function casts(): array
    {
        return [
            'unlock_quizzes_required' => 'integer',
            'unlock_token_cost' => 'integer',
        ];
    }

    /**
     * @return HasMany<LoreCard, $this>
     */
    public function loreCards(): HasMany
    {
        return $this->hasMany(LoreCard::class)->orderBy('order_number');
    }

    /**
     * @return HasMany<UserPusakaSatwa, $this>
     */
    public function userEntries(): HasMany
    {
        return $this->hasMany(UserPusakaSatwa::class);
    }
}
