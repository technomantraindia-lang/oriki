<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Appointment;
use App\Models\Category;
use App\Models\Coupon;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class AdminController extends Controller
{
    private function ensureAdmin(Request $request): void
    {
        abort_unless($request->user()?->isAdmin(), 403, 'Admin access required.');
    }

    public function dashboard(Request $request): JsonResponse
    {
        $this->ensureAdmin($request);

        return response()->json([
            'stats' => [
                'totalProducts' => Product::count(),
                'totalOrders' => Order::count(),
                'totalRevenue' => (int) Order::where('order_status', '!=', 'cancelled')->sum('total'),
                'totalCustomers' => User::where('role', 'customer')->count(),
                'pendingAppointments' => Appointment::where('status', 'pending')->count(),
            ],
            'recentOrders' => Order::with('items')->latest()->limit(10)->get(),
        ]);
    }

    public function storeProduct(Request $request): JsonResponse
    {
        $this->ensureAdmin($request);

        $data = $request->validate([
            'code' => ['required', 'string', 'max:20', 'unique:products,code'],
            'category_id' => ['required', 'exists:categories,id'],
            'occasion_id' => ['nullable', 'exists:occasions,id'],
            'name' => ['required', 'string', 'max:200'],
            'price' => ['required', 'integer', 'min:1'],
            'original_price' => ['nullable', 'integer', 'min:1'],
            'badge' => ['nullable', 'string', 'max:50'],
            'fabric' => ['nullable', 'string', 'max:180'],
            'description' => ['nullable', 'string'],
            'colors' => ['nullable', 'array'],
            'sizes' => ['nullable', 'array'],
            'image' => ['required', 'string'],
            'stock' => ['nullable', 'integer', 'min:0'],
            'is_new_arrival' => ['nullable', 'boolean'],
            'is_bestseller' => ['nullable', 'boolean'],
        ]);

        $product = Product::create([
            ...$data,
            'slug' => Str::slug($data['name']).'-'.Str::lower(Str::random(4)),
            'sizes' => $data['sizes'] ?? ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
            'gallery' => [$data['image']],
        ]);

        return response()->json([
            'message' => 'Product created.',
            'data' => $product->load(['category', 'occasion'])->toFrontendArray(),
        ], 201);
    }

    public function updateProduct(Request $request, Product $product): JsonResponse
    {
        $this->ensureAdmin($request);

        $data = $request->validate([
            'category_id' => ['sometimes', 'exists:categories,id'],
            'occasion_id' => ['nullable', 'exists:occasions,id'],
            'name' => ['sometimes', 'string', 'max:200'],
            'price' => ['sometimes', 'integer', 'min:1'],
            'original_price' => ['nullable', 'integer', 'min:1'],
            'badge' => ['nullable', 'string', 'max:50'],
            'fabric' => ['nullable', 'string', 'max:180'],
            'description' => ['nullable', 'string'],
            'colors' => ['nullable', 'array'],
            'sizes' => ['nullable', 'array'],
            'image' => ['sometimes', 'string'],
            'stock' => ['nullable', 'integer', 'min:0'],
            'is_new_arrival' => ['nullable', 'boolean'],
            'is_bestseller' => ['nullable', 'boolean'],
            'is_active' => ['nullable', 'boolean'],
        ]);

        $product->update($data);

        return response()->json([
            'message' => 'Product updated.',
            'data' => $product->fresh(['category', 'occasion'])->toFrontendArray(),
        ]);
    }

    public function deleteProduct(Request $request, Product $product): JsonResponse
    {
        $this->ensureAdmin($request);
        $product->delete();

        return response()->json(['message' => 'Product deleted.']);
    }

    public function orders(Request $request): JsonResponse
    {
        $this->ensureAdmin($request);

        return response()->json([
            'data' => Order::with('items')->latest()->paginate(20),
        ]);
    }

    public function updateOrderStatus(Request $request, Order $order): JsonResponse
    {
        $this->ensureAdmin($request);

        $data = $request->validate([
            'order_status' => ['sometimes', 'in:confirmed,packed,shipped,delivered,cancelled'],
            'payment_status' => ['sometimes', 'in:pending,paid,failed'],
        ]);

        if (in_array($order->order_status, ['cancelled', 'delivered'], true) && isset($data['order_status']) && $data['order_status'] !== $order->order_status) {
            return response()->json([
                'message' => ucfirst($order->order_status).' orders have a fixed status and cannot be changed.',
            ], 422);
        }

        if (($data['order_status'] ?? null) === 'delivered' && $order->payment_status === 'pending') {
            $data['payment_status'] = 'paid';
        }

        $order->update($data);

        return response()->json([
            'message' => 'Order updated.',
            'data' => $order->fresh('items'),
        ]);
    }

    public function appointments(Request $request): JsonResponse
    {
        $this->ensureAdmin($request);

        return response()->json([
            'data' => Appointment::with('store')->latest()->paginate(20),
        ]);
    }

    public function updateAppointment(Request $request, Appointment $appointment): JsonResponse
    {
        $this->ensureAdmin($request);

        $data = $request->validate([
            'status' => ['required', 'in:pending,confirmed,completed,cancelled'],
        ]);

        $appointment->update($data);

        return response()->json(['message' => 'Appointment updated.', 'data' => $appointment]);
    }

    public function coupons(Request $request): JsonResponse
    {
        $this->ensureAdmin($request);

        return response()->json(['data' => Coupon::latest()->get()]);
    }

    public function storeCoupon(Request $request): JsonResponse
    {
        $this->ensureAdmin($request);

        $data = $request->validate([
            'code' => ['required', 'string', 'max:40', 'unique:coupons,code'],
            'type' => ['required', 'in:percent,fixed'],
            'value' => ['required', 'integer', 'min:1'],
            'min_order' => ['nullable', 'integer', 'min:0'],
            'max_discount' => ['nullable', 'integer', 'min:1'],
            'description' => ['nullable', 'string', 'max:255'],
            'is_active' => ['nullable', 'boolean'],
        ]);

        $coupon = Coupon::create([
            ...$data,
            'code' => strtoupper(trim($data['code'])),
        ]);

        return response()->json(['message' => 'Coupon created.', 'data' => $coupon], 201);
    }

    public function categories(Request $request): JsonResponse
    {
        $this->ensureAdmin($request);

        return response()->json(['data' => Category::orderBy('sort_order')->get()]);
    }
}
