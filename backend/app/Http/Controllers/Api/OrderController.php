<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Coupon;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\Setting;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class OrderController extends Controller
{
    private const FREE_SHIPPING_THRESHOLD = 4999;
    private const SHIPPING_FEE = 199;

    public function validateCoupon(Request $request): JsonResponse
    {
        $data = $request->validate([
            'code' => ['required', 'string', 'max:40'],
            'subtotal' => ['required', 'integer', 'min:0'],
        ]);

        $code = strtoupper(trim($data['code']));
        $coupon = Coupon::where('code', $code)->first();

        if (! $coupon || ! $coupon->is_active || ($coupon->expires_at && $coupon->expires_at->isPast())) {
            return response()->json([
                'valid' => false,
                'message' => 'Invalid or expired coupon code. Try ORIKI15 or ORIKI1500.',
            ], 422);
        }

        if ($data['subtotal'] < $coupon->min_order) {
            return response()->json([
                'valid' => false,
                'message' => "Minimum order of ₹{$coupon->min_order} required for {$coupon->code}.",
            ], 422);
        }

        $discount = $coupon->calculateDiscount($data['subtotal']);

        return response()->json([
            'valid' => true,
            'code' => $coupon->code,
            'type' => $coupon->type,
            'value' => $coupon->value,
            'discount' => $discount,
            'message' => "Code {$coupon->code} applied — {$coupon->description}!",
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
            'customer_name' => ['required', 'string', 'max:120'],
            'customer_email' => ['nullable', 'email', 'max:160'],
            'customer_phone' => ['required', 'string', 'max:25'],
            'shipping_street' => ['required', 'string', 'max:400'],
            'shipping_city' => ['required', 'string', 'max:100'],
            'shipping_state' => ['required', 'string', 'max:100'],
            'shipping_pincode' => ['required', 'string', 'max:12'],
            'payment_method' => ['required', 'in:upi,card,netbanking,cod'],
            'coupon_code' => ['nullable', 'string', 'max:40'],
            'notes' => ['nullable', 'string', 'max:500'],
            'items' => ['required', 'array', 'min:1'],
            'items.*.product_id' => ['required', 'string'],
            'items.*.qty' => ['required', 'integer', 'min:1', 'max:20'],
            'items.*.size' => ['nullable', 'string', 'max:16'],
            'items.*.color' => ['nullable', 'string', 'max:30'],
        ]);

        $authUser = $request->user('sanctum') ?? $request->user();

        $order = DB::transaction(function () use ($data, $authUser) {
            $subtotal = 0;
            $preparedItems = [];

            foreach ($data['items'] as $row) {
                $product = Product::where('code', $row['product_id'])
                    ->orWhere('id', is_numeric($row['product_id']) ? (int) $row['product_id'] : -1)
                    ->where('is_active', true)
                    ->firstOrFail();

                $lineTotal = $product->price * $row['qty'];
                $subtotal += $lineTotal;

                $preparedItems[] = [
                    'product' => $product,
                    'size' => $row['size'] ?? 'M',
                    'color' => $row['color'] ?? ($product->colors[0] ?? null),
                    'qty' => $row['qty'],
                    'unit_price' => $product->price,
                    'line_total' => $lineTotal,
                ];
            }

            $discount = 0;
            $appliedCouponCode = null;
            if (! empty($data['coupon_code'])) {
                $coupon = Coupon::where('code', strtoupper(trim($data['coupon_code'])))->first();
                if ($coupon) {
                    $discount = $coupon->calculateDiscount($subtotal);
                    if ($discount > 0) {
                        $appliedCouponCode = $coupon->code;
                    }
                }
            }

            $shipping = $subtotal >= self::FREE_SHIPPING_THRESHOLD ? 0 : self::SHIPPING_FEE;
            $total = max(0, $subtotal - $discount + $shipping);

            do {
                $orderNumber = 'ORK-'.date('Y').'-'.random_int(10000, 99999);
            } while (Order::where('order_number', $orderNumber)->exists());

            $order = Order::create([
                'order_number' => $orderNumber,
                'user_id' => $authUser?->id,
                'customer_name' => $data['customer_name'],
                'customer_email' => $data['customer_email'] ?? $authUser?->email,
                'customer_phone' => $data['customer_phone'],
                'shipping_street' => $data['shipping_street'],
                'shipping_city' => $data['shipping_city'],
                'shipping_state' => $data['shipping_state'],
                'shipping_pincode' => $data['shipping_pincode'],
                'payment_method' => $data['payment_method'],
                'payment_status' => $data['payment_method'] === 'cod' ? 'pending' : 'paid',
                'order_status' => 'confirmed',
                'coupon_code' => $appliedCouponCode,
                'subtotal' => $subtotal,
                'discount' => $discount,
                'shipping' => $shipping,
                'total' => $total,
                'notes' => $data['notes'] ?? null,
            ]);

            foreach ($preparedItems as $item) {
                OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $item['product']->id,
                    'product_name' => $item['product']->name,
                    'product_image' => $item['product']->image,
                    'size' => $item['size'],
                    'color' => $item['color'],
                    'unit_price' => $item['unit_price'],
                    'quantity' => $item['qty'],
                    'line_total' => $item['line_total'],
                ]);

                if ($item['product']->stock >= $item['qty']) {
                    $item['product']->decrement('stock', $item['qty']);
                }
            }

            if ($authUser) {
                $authUser->cartItems()->delete();
            }

            return $order->load('items');
        });

        return response()->json([
            'message' => 'Order placed successfully!',
            'order' => $order,
        ], 201);
    }

    public function index(Request $request): JsonResponse
    {
        $orders = $request->user()
            ->orders()
            ->with('items')
            ->latest()
            ->get();

        return response()->json(['data' => $orders]);
    }

    public function track(string $orderNumber): JsonResponse
    {
        $order = Order::with('items')
            ->where('order_number', strtoupper($orderNumber))
            ->firstOrFail();

        return response()->json(['data' => $order]);
    }

    public function cancel(Request $request, string $orderNumber): JsonResponse
    {
        $order = Order::with('items')
            ->where('order_number', strtoupper($orderNumber))
            ->firstOrFail();

        abort_unless($order->user_id === $request->user()->id, 403, 'You can only cancel your own orders.');

        if ($order->order_status === 'cancelled') {
            return response()->json([
                'message' => 'This order is already cancelled.',
            ], 422);
        }

        if (in_array($order->order_status, ['shipped', 'delivered'], true)) {
            return response()->json([
                'message' => 'Shipped or delivered orders cannot be cancelled.',
            ], 422);
        }

        if ($order->created_at->copy()->addHours(24)->isPast()) {
            return response()->json([
                'message' => 'Orders can only be cancelled within 24 hours of placing.',
            ], 422);
        }

        DB::transaction(function () use ($order) {
            $order->update(['order_status' => 'cancelled']);

            foreach ($order->items as $item) {
                if ($item->product_id) {
                    Product::where('id', $item->product_id)->increment('stock', $item->quantity);
                }
            }
        });

        return response()->json([
            'message' => "Order {$order->order_number} has been cancelled.",
            'data' => $order->fresh('items'),
        ]);
    }
}
