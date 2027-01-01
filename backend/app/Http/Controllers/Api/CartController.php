<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\CartItem;
use App\Models\Product;
use App\Models\Setting;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CartController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $items = $request->user()
            ->cartItems()
            ->with('product.category')
            ->get()
            ->map(function (CartItem $item) {
                $p = $item->product;
                return [
                    'id' => $item->id,
                    'productCode' => $p->code,
                    'name' => $p->name,
                    'category' => $p->category?->name,
                    'image' => $p->image,
                    'imagePosition' => $p->image_position,
                    'price' => $p->price,
                    'originalPrice' => $p->original_price ?? $p->price,
                    'size' => $item->size,
                    'color' => $item->color,
                    'qty' => $item->quantity,
                    'lineTotal' => $p->price * $item->quantity,
                ];
            });

        $subtotal = $items->sum('lineTotal');
        $shipping = $subtotal >= 4999 || $subtotal === 0 ? 0 : 199;

        return response()->json([
            'items' => $items,
            'count' => $items->sum('qty'),
            'subtotal' => $subtotal,
            'shipping' => $shipping,
            'total' => $subtotal + $shipping,
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        if (Setting::isMaintenanceMode()) {
            return response()->json([
                'message' => Setting::maintenanceMessage(),
                'maintenance_mode' => true,
            ], 503);
        }

        $data = $request->validate([
            'product_id' => ['required', 'string'],
            'size' => ['nullable', 'string', 'max:16'],
            'color' => ['nullable', 'string', 'max:30'],
            'qty' => ['nullable', 'integer', 'min:1', 'max:20'],
        ]);

        $product = Product::where('code', $data['product_id'])
            ->orWhere('id', is_numeric($data['product_id']) ? (int) $data['product_id'] : -1)
            ->firstOrFail();

        $size = $data['size'] ?? 'M';
        $color = $data['color'] ?? ($product->colors[0] ?? null);
        $qty = $data['qty'] ?? 1;

        $existing = CartItem::where('user_id', $request->user()->id)
            ->where('product_id', $product->id)
            ->where('size', $size)
            ->where('color', $color)
            ->first();

        if ($existing) {
            $existing->increment('quantity', $qty);
        } else {
            CartItem::create([
                'user_id' => $request->user()->id,
                'product_id' => $product->id,
                'size' => $size,
                'color' => $color,
                'quantity' => $qty,
            ]);
        }

        return $this->index($request);
    }

    public function update(Request $request, CartItem $cartItem): JsonResponse
    {
        abort_unless($cartItem->user_id === $request->user()->id, 403);

        $data = $request->validate([
            'qty' => ['required', 'integer', 'min:0', 'max:20'],
        ]);

        if ($data['qty'] === 0) {
            $cartItem->delete();
        } else {
            $cartItem->update(['quantity' => $data['qty']]);
        }

        return $this->index($request);
    }

    public function destroy(Request $request, CartItem $cartItem): JsonResponse
    {
        abort_unless($cartItem->user_id === $request->user()->id, 403);
        $cartItem->delete();

        return $this->index($request);
    }

    public function clear(Request $request): JsonResponse
    {
        $request->user()->cartItems()->delete();

        return $this->index($request);
    }
}
