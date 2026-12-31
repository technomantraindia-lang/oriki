<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Coupon extends Model
{
    protected $fillable = [
        'code',
        'type',
        'value',
        'min_order',
        'max_discount',
        'description',
        'is_active',
        'expires_at',
    ];

    protected function casts(): array
    {
        return [
            'is_active' => 'boolean',
            'expires_at' => 'datetime',
        ];
    }

    public function calculateDiscount(int $subtotal): int
    {
        if (! $this->is_active) {
            return 0;
        }
        if ($this->expires_at && $this->expires_at->isPast()) {
            return 0;
        }
        if ($subtotal < $this->min_order) {
            return 0;
        }

        $discount = $this->type === 'percent'
            ? (int) round($subtotal * ($this->value / 100))
            : (int) min($subtotal, $this->value);

        if ($this->max_discount !== null) {
            $discount = min($discount, (int) $this->max_discount);
        }

        return max(0, $discount);
    }
}
