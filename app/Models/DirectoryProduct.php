<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class DirectoryProduct extends Model
{
    protected $fillable = [
        'cultural_directory_id',
        'name',
        'price_range',
        'image_url',
    ];

    /**
     * @return BelongsTo<CulturalDirectory, $this>
     */
    public function culturalDirectory(): BelongsTo
    {
        return $this->belongsTo(CulturalDirectory::class);
    }
}
