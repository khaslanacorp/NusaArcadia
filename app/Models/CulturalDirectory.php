<?php

namespace App\Models;

use Carbon\CarbonInterface;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * @property int $id
 * @property int $user_id
 * @property string $slug
 * @property string $business_name
 * @property string $maestro_name
 * @property string $province
 * @property string $city
 * @property string $category
 * @property list<string> $opk_categories
 * @property string $lore_story
 * @property string|null $quote
 * @property string $contact_link
 * @property list<string>|null $photos
 * @property string|null $illustration_key
 * @property bool $is_verified
 * @property string $status
 * @property CarbonInterface|null $consent_agreed_at
 * @property int $views_count
 * @property int $contact_clicks_count
 */
class CulturalDirectory extends Model
{
    protected $fillable = [
        'user_id',
        'slug',
        'business_name',
        'maestro_name',
        'province',
        'city',
        'category',
        'opk_categories',
        'lore_story',
        'quote',
        'contact_link',
        'photos',
        'illustration_key',
        'is_verified',
        'status',
        'consent_agreed_at',
        'views_count',
        'contact_clicks_count',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'opk_categories' => 'array',
            'photos' => 'array',
            'is_verified' => 'boolean',
            'consent_agreed_at' => 'datetime',
            'views_count' => 'integer',
            'contact_clicks_count' => 'integer',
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
     * @return HasMany<DirectoryProduct, $this>
     */
    public function products(): HasMany
    {
        return $this->hasMany(DirectoryProduct::class);
    }
}
