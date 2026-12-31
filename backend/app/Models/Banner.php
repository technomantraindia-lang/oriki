<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Banner extends Model
{
    protected $fillable = [
        'slot',
        'eyebrow',
        'title_line1',
        'title_line2',
        'subtitle',
        'cta_label',
        'cta_href',
        'image',
        'alt_text',
        'timeless_style',
        'sort_order',
        'is_active',
    ];

    protected function casts(): array
    {
        return [
            'timeless_style' => 'boolean',
            'is_active' => 'boolean',
        ];
    }
}
