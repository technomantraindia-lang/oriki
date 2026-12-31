<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Product extends Model
{
    protected $fillable = [
        'code',
        'category_id',
        'occasion_id',
        'name',
        'slug',
        'price',
        'original_price',
        'rating',
        'reviews_count',
        'badge',
        'fabric',
        'description',
        'care_instructions',
        'colors',
        'sizes',
        'image',
        'image_position',
        'gallery',
        'stock',
        'is_new_arrival',
        'is_bestseller',
        'is_active',
    ];

    protected function casts(): array
    {
        return [
            'rating' => 'float',
            'colors' => 'array',
            'sizes' => 'array',
            'gallery' => 'array',
            'is_new_arrival' => 'boolean',
            'is_bestseller' => 'boolean',
            'is_active' => 'boolean',
        ];
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    public function occasion(): BelongsTo
    {
        return $this->belongsTo(Occasion::class);
    }

    public function reviews(): HasMany
    {
        return $this->hasMany(Review::class);
    }

    /**
     * Format product cleanly for the Oriki React storefront.
     */
    public function toFrontendArray(): array
    {
        return [
            'id' => $this->code,
            'dbId' => $this->id,
            'slug' => $this->slug,
            'name' => $this->name,
            'category' => $this->category?->name ?? 'Collections',
            'occasion' => $this->occasion?->name,
            'price' => $this->price,
            'originalPrice' => $this->original_price ?? $this->price,
            'rating' => $this->rating,
            'reviews' => $this->reviews_count,
            'badge' => $this->badge,
            'fabric' => $this->fabric,
            'description' => $this->description,
            'careInstructions' => $this->care_instructions,
            'colors' => $this->colors ?? [],
            'sizes' => $this->sizes ?? ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
            'image' => $this->image,
            'imagePosition' => $this->image_position,
            'gallery' => $this->gallery ?? [$this->image],
            'stock' => $this->stock,
            'isNewArrival' => $this->is_new_arrival,
            'isBestseller' => $this->is_bestseller,
        ];
    }
}
