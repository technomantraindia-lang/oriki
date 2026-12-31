<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\Wishlist;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class WishlistController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $items = $request->user()
            ->wishlists()
            ->with('product.category', 'product.occasion')
            ->get()
            ->filter(fn (Wishlist $w) => $w->product !== null)
            ->map(fn (Wishlist $w) => $w->product->toFrontendArray())
            ->values();

        return response()->json([
            'ids' => $items->pluck('id')->values(),
            'items' => $items,
        ]);
    }

    public function toggle(Request $request): JsonResponse
    {
        $data = $request->validate([
            'product_id' => ['required', 'string'],
        ]);

        $product = Product::where('code', $data['product_id'])
            ->orWhere('id', is_numeric($data['product_id']) ? (int) $data['product_id'] : -1)
            ->firstOrFail();

        $existing = Wishlist::where('user_id', $request->user()->id)
            ->where('product_id', $product->id)
            ->first();

        if ($existing) {
            $existing->delete();
            $wishlisted = false;
        } else {
            Wishlist::create([
                'user_id' => $request->user()->id,
                'product_id' => $product->id,
            ]);
            $wishlisted = true;
        }

        $res = $this->index($request)->getData(true);

        return response()->json([
            'wishlisted' => $wishlisted,
            ...$res,
        ]);
    }
}
