<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Appointment;
use App\Models\Banner;
use App\Models\Category;
use App\Models\Occasion;
use App\Models\Product;
use App\Models\Review;
use App\Models\Setting;
use App\Models\Store;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CatalogController extends Controller
{
    /**
     * Single fast bootstrap payload for the Oriki storefront homepage.
     */
    public function bootstrap(): JsonResponse
    {
        $announcements = Banner::where('slot', 'announcement')
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->pluck('eyebrow')
            ->values();

        $heroSlides = Banner::where('slot', 'hero')
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->get()
            ->map(fn (Banner $b) => [
                'id' => 'hero-'.$b->id,
                'eyebrow' => $b->eyebrow,
                'titleLine1' => $b->title_line1,
                'titleLine2' => $b->title_line2,
                'subtitle' => $b->subtitle,
                'cta' => $b->cta_label,
                'ctaHref' => $b->cta_href,
                'image' => $b->image,
                'alt' => $b->alt_text,
                'timelessStyle' => $b->timeless_style,
            ]);

        $categories = Category::where('is_active', true)
            ->orderBy('sort_order')
            ->get()
            ->map(fn (Category $c) => [
                'id' => $c->slug,
                'name' => $c->name,
                'subtitle' => $c->subtitle,
                'count' => $c->count_label,
                'image' => $c->image,
            ]);

        $occasions = Occasion::where('is_active', true)
            ->orderBy('sort_order')
            ->get()
            ->map(fn (Occasion $o) => [
                'id' => $o->slug,
                'name' => $o->name,
                'tagline' => $o->tagline,
                'palette' => $o->palette,
                'image' => $o->image,
            ]);

        $products = Product::with(['category', 'occasion'])
            ->where('is_active', true)
            ->orderBy('id')
            ->get()
            ->map(fn (Product $p) => $p->toFrontendArray());

        $reviews = Review::where('is_featured', true)
            ->latest()
            ->get()
            ->map(fn (Review $r) => [
                'id' => $r->id,
                'author' => $r->author_name,
                'location' => $r->location,
                'event' => $r->event,
                'rating' => $r->rating,
                'quote' => $r->quote,
                'image' => $r->image,
                'verified' => $r->is_verified,
            ]);

        $stores = Store::where('is_active', true)->get();

        return response()->json([
            'announcements' => $announcements,
            'heroSlides' => $heroSlides,
            'categories' => $categories,
            'occasions' => $occasions,
            'products' => $products,
            'reviews' => $reviews,
            'stores' => $stores,
            'settings' => Setting::publicPayload(),
        ]);
    }

    public function settings(): JsonResponse
    {
        return response()->json(Setting::publicPayload());
    }

    public function categories(): JsonResponse
    {
        $categories = Category::where('is_active', true)
            ->withCount('products')
            ->orderBy('sort_order')
            ->get();

        return response()->json(['data' => $categories]);
    }

    public function occasions(): JsonResponse
    {
        $occasions = Occasion::where('is_active', true)
            ->withCount('products')
            ->orderBy('sort_order')
            ->get();

        return response()->json(['data' => $occasions]);
    }

    public function products(Request $request): JsonResponse
    {
        $query = Product::with(['category', 'occasion'])->where('is_active', true);

        if ($category = $request->query('category')) {
            if (strtolower($category) !== 'all') {
                $query->whereHas('category', function ($q) use ($category) {
                    $q->whereRaw('LOWER(name) = ?', [strtolower($category)])
                        ->orWhereRaw('LOWER(slug) = ?', [strtolower($category)]);
                });
            }
        }

        if ($occasion = $request->query('occasion')) {
            $query->whereHas('occasion', function ($q) use ($occasion) {
                $q->whereRaw('LOWER(name) = ?', [strtolower($occasion)])
                    ->orWhereRaw('LOWER(slug) = ?', [strtolower($occasion)]);
            });
        }

        if ($request->boolean('new_arrivals')) {
            $query->where('is_new_arrival', true);
        }

        if ($request->boolean('bestsellers')) {
            $query->where('is_bestseller', true);
        }

        if ($search = trim((string) $request->query('q', ''))) {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('fabric', 'like', "%{$search}%")
                    ->orWhere('badge', 'like', "%{$search}%");
            });
        }

        if ($min = $request->query('min_price')) {
            $query->where('price', '>=', (int) $min);
        }
        if ($max = $request->query('max_price')) {
            $query->where('price', '<=', (int) $max);
        }

        match ($request->query('sort')) {
            'price_asc' => $query->orderBy('price'),
            'price_desc' => $query->orderByDesc('price'),
            'rating' => $query->orderByDesc('rating'),
            'newest' => $query->orderByDesc('created_at'),
            default => $query->orderBy('id'),
        };

        $items = $query->get()->map(fn (Product $p) => $p->toFrontendArray());

        return response()->json([
            'count' => $items->count(),
            'data' => $items,
        ]);
    }

    public function showProduct(string $identifier): JsonResponse
    {
        $product = Product::with(['category', 'occasion', 'reviews'])
            ->where('is_active', true)
            ->where(function ($q) use ($identifier) {
                $q->where('code', $identifier)
                    ->orWhere('slug', $identifier)
                    ->orWhere('id', is_numeric($identifier) ? (int) $identifier : -1);
            })
            ->firstOrFail();

        $related = Product::with(['category', 'occasion'])
            ->where('is_active', true)
            ->where('id', '!=', $product->id)
            ->where('category_id', $product->category_id)
            ->limit(4)
            ->get()
            ->map(fn (Product $p) => $p->toFrontendArray());

        return response()->json([
            'data' => $product->toFrontendArray(),
            'reviews' => $product->reviews,
            'related' => $related,
        ]);
    }

    public function stores(): JsonResponse
    {
        return response()->json([
            'data' => Store::where('is_active', true)->get(),
        ]);
    }

    public function reviews(Request $request): JsonResponse
    {
        $query = Review::query()->latest();

        if ($request->boolean('featured')) {
            $query->where('is_featured', true);
        }
        if ($code = $request->query('product_id')) {
            $product = Product::where('code', $code)->orWhere('id', $code)->first();
            if ($product) {
                $query->where('product_id', $product->id);
            }
        }

        return response()->json(['data' => $query->get()]);
    }

    public function storeReview(Request $request): JsonResponse
    {
        $data = $request->validate([
            'product_id' => ['nullable', 'string'],
            'author_name' => ['required', 'string', 'max:120'],
            'location' => ['nullable', 'string', 'max:100'],
            'event' => ['nullable', 'string', 'max:100'],
            'rating' => ['required', 'integer', 'min:1', 'max:5'],
            'quote' => ['required', 'string', 'min:10', 'max:1000'],
        ]);

        $productDbId = null;
        if (! empty($data['product_id'])) {
            $product = Product::where('code', $data['product_id'])
                ->orWhere('id', is_numeric($data['product_id']) ? (int) $data['product_id'] : -1)
                ->first();
            $productDbId = $product?->id;
        }

        $review = Review::create([
            'product_id' => $productDbId,
            'author_name' => $data['author_name'],
            'location' => $data['location'] ?? null,
            'event' => $data['event'] ?? null,
            'rating' => $data['rating'],
            'quote' => $data['quote'],
            'is_featured' => false,
            'is_verified' => (bool) $request->user(),
        ]);

        return response()->json([
            'message' => 'Thank you for sharing your review!',
            'data' => $review,
        ], 201);
    }

    public function bookAppointment(Request $request): JsonResponse
    {
        $data = $request->validate([
            'store_id' => ['nullable', 'exists:stores,id'],
            'name' => ['required', 'string', 'max:120'],
            'email' => ['nullable', 'email', 'max:160'],
            'phone' => ['required', 'string', 'max:25'],
            'preferred_date' => ['nullable', 'date'],
            'consultation_type' => ['required', 'in:video,in_store'],
            'notes' => ['nullable', 'string', 'max:800'],
        ]);

        $appointment = Appointment::create([
            ...$data,
            'user_id' => $request->user()?->id,
            'status' => 'pending',
        ]);

        return response()->json([
            'message' => 'Your styling appointment request has been received. Our bridal desk will call you shortly.',
            'data' => $appointment,
        ], 201);
    }

    public function checkPincode(string $pincode): JsonResponse
    {
        if (! preg_match('/^[1-9][0-9]{5}$/', $pincode)) {
            return response()->json([
                'serviceable' => false,
                'message' => 'Please enter a valid 6-digit Indian pincode.',
            ], 422);
        }

        $metroPrefixes = ['110', '400', '560', '500', '302', '600', '700', '411', '380'];
        $prefix = substr($pincode, 0, 3);
        $isMetro = in_array($prefix, $metroPrefixes, true);

        return response()->json([
            'serviceable' => true,
            'pincode' => $pincode,
            'cod_available' => true,
            'estimated_days' => $isMetro ? '3–4 business days' : '5–7 business days',
            'message' => $isMetro
                ? "Express insured delivery available to {$pincode} in 3–4 business days."
                : "Insured delivery available to {$pincode} in 5–7 business days.",
        ]);
    }
}
