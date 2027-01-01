<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Appointment;
use App\Models\Category;
use App\Models\Coupon;
use App\Models\Occasion;
use App\Models\Order;
use App\Models\Product;
use App\Models\Review;
use App\Models\Setting;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Illuminate\View\View;

class AdminPanelController extends Controller
{
    // ---------- AUTH ----------

    public function showLogin(): View|RedirectResponse
    {
        if (Auth::check() && Auth::user()->isAdmin()) {
            return redirect()->route('admin.dashboard');
        }

        return view('admin.login');
    }

    public function login(Request $request): RedirectResponse
    {
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required', 'string'],
        ]);

        $credentials['email'] = strtolower($credentials['email']);

        if (! Auth::attempt($credentials, $request->boolean('remember'))) {
            return back()
                ->withInput($request->only('email'))
                ->with('error', 'Invalid email or password.');
        }

        if (! Auth::user()->isAdmin()) {
            Auth::logout();
            $request->session()->invalidate();
            $request->session()->regenerateToken();

            return back()
                ->withInput($request->only('email'))
                ->with('error', 'This account does not have admin privileges.');
        }

        $request->session()->regenerate();

        return redirect()->route('admin.dashboard')
            ->with('success', 'Welcome back, '.Auth::user()->name.'!');
    }

    public function logout(Request $request): RedirectResponse
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('admin.login')
            ->with('success', 'Signed out successfully.');
    }

    // ---------- DASHBOARD ----------

    public function dashboard(): View
    {
        $stats = [
            'revenue' => (int) Order::where('order_status', '!=', 'cancelled')->sum('total'),
            'orders' => Order::count(),
            'products' => Product::count(),
            'categories' => Category::count(),
            'customers' => User::where('role', 'customer')->count(),
            'pending_orders' => Order::where('order_status', 'confirmed')->count(),
            'reviews' => Review::count(),
            'avg_rating' => round((float) (Review::avg('rating') ?: 4.9), 1),
        ];

        $recentOrders = Order::with('items')->latest()->limit(5)->get();
        $lowStock = Product::with('category')->where('stock', '<=', 10)->orderBy('stock')->limit(5)->get();
        $categoryChart = Category::withCount('products')->orderBy('sort_order')->get();
        $topProducts = Product::with('category')->where('is_active', true)->orderByDesc('is_bestseller')->orderByDesc('rating')->limit(4)->get();

        return view('admin.dashboard', compact('stats', 'recentOrders', 'lowStock', 'categoryChart', 'topProducts'));
    }

    // ---------- PRODUCTS ----------

    public function products(Request $request): View
    {
        $query = Product::with(['category', 'occasion'])->latest('id');

        if ($search = trim((string) $request->query('q', ''))) {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('code', 'like', "%{$search}%")
                    ->orWhere('fabric', 'like', "%{$search}%");
            });
        }

        if ($catId = $request->query('category_id')) {
            $query->where('category_id', $catId);
        }

        $products = $query->paginate(10)->withQueryString();
        $categories = Category::orderBy('sort_order')->get();

        return view('admin.products.index', compact('products', 'categories'));
    }

    public function createProduct(): View
    {
        $categories = Category::orderBy('sort_order')->get();
        $occasions = Occasion::orderBy('sort_order')->get();

        return view('admin.products.form', [
            'product' => new Product(),
            'categories' => $categories,
            'occasions' => $occasions,
            'isEdit' => false,
        ]);
    }

    public function storeProduct(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'code' => ['required', 'string', 'max:20', 'unique:products,code'],
            'name' => ['required', 'string', 'max:200'],
            'category_id' => ['required', 'exists:categories,id'],
            'occasion_id' => ['nullable', 'exists:occasions,id'],
            'price' => ['required', 'integer', 'min:1'],
            'original_price' => ['nullable', 'integer', 'min:1'],
            'stock' => ['required', 'integer', 'min:0'],
            'badge' => ['nullable', 'string', 'max:50'],
            'fabric' => ['nullable', 'string', 'max:180'],
            'description' => ['nullable', 'string'],
            'care_instructions' => ['nullable', 'string'],
            'colors' => ['nullable', 'array'],
            'colors.*' => ['string', 'max:30'],
            'sizes' => ['nullable', 'array'],
            'sizes.*' => ['string', 'max:20'],
            'image_file' => ['nullable', 'image', 'max:4096'],
            'gallery_files' => ['nullable', 'array'],
            'gallery_files.*' => ['image', 'max:4096'],
        ]);

        $uploadedGallery = $this->uploadGalleryFiles($request);
        $mainImage = $this->resolveProductImage($request, null)
            ?? ($uploadedGallery[0] ?? '/images/cat-sarees.jpg');

        $gallery = array_values(array_unique(array_merge([$mainImage], $uploadedGallery)));
        $colors = array_values(array_unique(array_filter(array_map('trim', $data['colors'] ?? []))));
        $sizes = array_values(array_unique(array_filter(array_map('trim', $data['sizes'] ?? ['XS', 'S', 'M', 'L', 'XL', 'XXL']))));

        Product::create([
            'code' => trim($data['code']),
            'name' => $data['name'],
            'slug' => Str::slug($data['name']).'-'.Str::lower(Str::random(4)),
            'category_id' => $data['category_id'],
            'occasion_id' => $data['occasion_id'] ?? null,
            'price' => $data['price'],
            'original_price' => $data['original_price'] ?? $data['price'],
            'stock' => $data['stock'],
            'badge' => $data['badge'] ?? null,
            'fabric' => $data['fabric'] ?? null,
            'description' => $data['description'] ?? null,
            'care_instructions' => $data['care_instructions'] ?? 'Dry clean only.',
            'colors' => $colors ?: ['#58131A', '#C89B54'],
            'sizes' => $sizes ?: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
            'image' => $mainImage,
            'gallery' => $gallery,
            'is_new_arrival' => $request->boolean('is_new_arrival'),
            'is_bestseller' => $request->boolean('is_bestseller'),
            'is_active' => $request->boolean('is_active', true),
        ]);

        return redirect()->route('admin.products.index')
            ->with('success', 'Product added successfully with gallery, colors & sizes.');
    }

    public function editProduct(Product $product): View
    {
        $categories = Category::orderBy('sort_order')->get();
        $occasions = Occasion::orderBy('sort_order')->get();

        return view('admin.products.form', [
            'product' => $product,
            'categories' => $categories,
            'occasions' => $occasions,
            'isEdit' => true,
        ]);
    }

    public function updateProduct(Request $request, Product $product): RedirectResponse
    {
        $data = $request->validate([
            'code' => ['required', 'string', 'max:20', 'unique:products,code,'.$product->id],
            'name' => ['required', 'string', 'max:200'],
            'category_id' => ['required', 'exists:categories,id'],
            'occasion_id' => ['nullable', 'exists:occasions,id'],
            'price' => ['required', 'integer', 'min:1'],
            'original_price' => ['nullable', 'integer', 'min:1'],
            'stock' => ['required', 'integer', 'min:0'],
            'badge' => ['nullable', 'string', 'max:50'],
            'fabric' => ['nullable', 'string', 'max:180'],
            'description' => ['nullable', 'string'],
            'care_instructions' => ['nullable', 'string'],
            'colors' => ['nullable', 'array'],
            'colors.*' => ['string', 'max:30'],
            'sizes' => ['nullable', 'array'],
            'sizes.*' => ['string', 'max:20'],
            'existing_gallery' => ['nullable', 'array'],
            'existing_gallery.*' => ['string', 'max:500'],
            'image_file' => ['nullable', 'image', 'max:4096'],
            'gallery_files' => ['nullable', 'array'],
            'gallery_files.*' => ['image', 'max:4096'],
        ]);

        $newMain = $this->resolveProductImage($request, null);
        $mainImage = $newMain ?? $product->image;

        $keptGallery = array_values(array_filter($data['existing_gallery'] ?? []));
        $uploadedGallery = $this->uploadGalleryFiles($request);
        $gallery = array_values(array_unique(array_merge([$mainImage], $keptGallery, $uploadedGallery)));

        $colors = array_values(array_unique(array_filter(array_map('trim', $data['colors'] ?? []))));
        $sizes = array_values(array_unique(array_filter(array_map('trim', $data['sizes'] ?? []))));

        $product->update([
            'code' => trim($data['code']),
            'name' => $data['name'],
            'category_id' => $data['category_id'],
            'occasion_id' => $data['occasion_id'] ?? null,
            'price' => $data['price'],
            'original_price' => $data['original_price'] ?? $data['price'],
            'stock' => $data['stock'],
            'badge' => $data['badge'] ?? null,
            'fabric' => $data['fabric'] ?? null,
            'description' => $data['description'] ?? null,
            'care_instructions' => $data['care_instructions'] ?? 'Dry clean only.',
            'colors' => $colors ?: ($product->colors ?? ['#58131A', '#C89B54']),
            'sizes' => $sizes ?: ($product->sizes ?? ['XS', 'S', 'M', 'L', 'XL', 'XXL']),
            'image' => $mainImage,
            'gallery' => $gallery,
            'is_new_arrival' => $request->boolean('is_new_arrival'),
            'is_bestseller' => $request->boolean('is_bestseller'),
            'is_active' => $request->boolean('is_active'),
        ]);

        return redirect()->route('admin.products.index')
            ->with('success', 'Product updated successfully.');
    }

    private function uploadGalleryFiles(Request $request): array
    {
        $paths = [];
        if (! $request->hasFile('gallery_files')) {
            return $paths;
        }
        $dir = public_path('uploads/products');
        if (! is_dir($dir)) {
            mkdir($dir, 0755, true);
        }
        foreach ($request->file('gallery_files') as $idx => $file) {
            if (! $file || ! $file->isValid()) {
                continue;
            }
            $filename = time().'-'.$idx.'-'.Str::slug(pathinfo($file->getClientOriginalName(), PATHINFO_FILENAME)).'.'.$file->getClientOriginalExtension();
            $file->move($dir, $filename);
            $paths[] = '/uploads/products/'.$filename;
        }

        return $paths;
    }

    public function deleteProduct(Product $product): RedirectResponse
    {
        $product->delete();

        return redirect()->route('admin.products.index')
            ->with('success', 'Product deleted.');
    }

    // ---------- CATEGORIES ----------

    public function categories(): View
    {
        $categories = Category::withCount('products')->orderBy('sort_order')->orderBy('id')->paginate(10);

        return view('admin.categories', compact('categories'));
    }

    public function storeCategory(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'subtitle' => ['nullable', 'string', 'max:160'],
            'count_label' => ['nullable', 'string', 'max:60'],
            'image_url' => ['nullable', 'string', 'max:500'],
            'image_file' => ['nullable', 'image', 'max:4096'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
        ]);

        $slug = Str::slug($data['name']);
        if (Category::where('slug', $slug)->exists()) {
            $slug .= '-'.Str::lower(Str::random(3));
        }

        $imagePath = $this->resolveCategoryImage($request, $data['image_url'] ?? null) ?? '/images/cat-sarees.jpg';

        Category::create([
            'slug' => $slug,
            'name' => $data['name'],
            'subtitle' => $data['subtitle'] ?? null,
            'count_label' => $data['count_label'] ?? 'New Collection',
            'image' => $imagePath,
            'sort_order' => $data['sort_order'] ?? ((int) Category::max('sort_order') + 1),
            'is_active' => $request->boolean('is_active', true),
        ]);

        return back()->with('success', 'Category created successfully.');
    }

    public function updateCategory(Request $request, Category $category): RedirectResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'subtitle' => ['nullable', 'string', 'max:160'],
            'count_label' => ['nullable', 'string', 'max:60'],
            'image_url' => ['nullable', 'string', 'max:500'],
            'image_file' => ['nullable', 'image', 'max:4096'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
        ]);

        $newImage = $this->resolveCategoryImage($request, $data['image_url'] ?? null);

        $category->update([
            'name' => $data['name'],
            'subtitle' => $data['subtitle'] ?? null,
            'count_label' => $data['count_label'] ?? $category->count_label,
            'image' => $newImage ?? $category->image,
            'sort_order' => $data['sort_order'] ?? $category->sort_order,
            'is_active' => $request->boolean('is_active', true),
        ]);

        return back()->with('success', "Category '{$category->name}' updated.");
    }

    public function deleteCategory(Category $category): RedirectResponse
    {
        $category->delete();

        return back()->with('success', 'Category deleted.');
    }

    private function resolveCategoryImage(Request $request, ?string $imageUrl): ?string
    {
        if ($request->hasFile('image_file')) {
            $file = $request->file('image_file');
            $filename = time().'-'.Str::slug(pathinfo($file->getClientOriginalName(), PATHINFO_FILENAME)).'.'.$file->getClientOriginalExtension();
            $dir = public_path('uploads/categories');
            if (! is_dir($dir)) {
                mkdir($dir, 0755, true);
            }
            $file->move($dir, $filename);

            return '/uploads/categories/'.$filename;
        }

        return $imageUrl ? trim($imageUrl) : null;
    }

    // ---------- ORDERS ----------

    public function orders(Request $request): View
    {
        $query = Order::with('items')->latest();

        if ($status = $request->query('status')) {
            $query->where('order_status', $status);
        }
        if ($search = trim((string) $request->query('q', ''))) {
            $query->where(function ($q) use ($search) {
                $q->where('order_number', 'like', "%{$search}%")
                    ->orWhere('customer_name', 'like', "%{$search}%")
                    ->orWhere('customer_phone', 'like', "%{$search}%");
            });
        }

        $orders = $query->paginate(10)->withQueryString();

        return view('admin.orders', compact('orders'));
    }

    public function updateOrder(Request $request, Order $order): RedirectResponse
    {
        $data = $request->validate([
            'order_status' => ['sometimes', 'in:confirmed,packed,shipped,delivered,cancelled'],
            'payment_status' => ['sometimes', 'in:pending,paid,failed'],
        ]);

        if (in_array($order->order_status, ['cancelled', 'delivered'], true) && isset($data['order_status']) && $data['order_status'] !== $order->order_status) {
            return back()->with('error', ucfirst($order->order_status).' orders have a fixed status and cannot be changed.');
        }

        // Automatically mark pending COD payment as paid once delivered
        if (($data['order_status'] ?? null) === 'delivered' && $order->payment_status === 'pending') {
            $data['payment_status'] = 'paid';
        }

        $order->update($data);

        return back()->with('success', "Order {$order->order_number} updated.");
    }

    // ---------- COUPONS ----------

    public function coupons(): View
    {
        $coupons = Coupon::latest()->get();

        return view('admin.coupons', compact('coupons'));
    }

    public function storeCoupon(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'code' => ['required', 'string', 'max:40', 'unique:coupons,code'],
            'type' => ['required', 'in:percent,fixed'],
            'value' => ['required', 'integer', 'min:1'],
            'min_order' => ['nullable', 'integer', 'min:0'],
            'max_discount' => ['nullable', 'integer', 'min:1'],
            'description' => ['nullable', 'string', 'max:255'],
        ]);

        Coupon::create([
            'code' => strtoupper(trim($data['code'])),
            'type' => $data['type'],
            'value' => $data['value'],
            'min_order' => $data['min_order'] ?? 0,
            'max_discount' => $data['max_discount'] ?? null,
            'description' => $data['description'] ?? null,
            'is_active' => true,
        ]);

        return back()->with('success', 'Coupon created.');
    }

    public function toggleCoupon(Coupon $coupon): RedirectResponse
    {
        $coupon->update(['is_active' => ! $coupon->is_active]);

        return back()->with('success', "Coupon {$coupon->code} status updated.");
    }

    public function deleteCoupon(Coupon $coupon): RedirectResponse
    {
        $coupon->delete();

        return back()->with('success', 'Coupon deleted.');
    }

    // ---------- APPOINTMENTS ----------

    public function appointments(): View
    {
        $appointments = Appointment::with('store')->latest()->paginate(15);

        return view('admin.appointments', compact('appointments'));
    }

    public function updateAppointment(Request $request, Appointment $appointment): RedirectResponse
    {
        $data = $request->validate([
            'status' => ['required', 'in:pending,confirmed,completed,cancelled'],
        ]);

        $appointment->update($data);

        return back()->with('success', 'Appointment status updated.');
    }

    // ---------- REVENUE ----------

    public function revenue(Request $request): View
    {
        $range = $request->query('range', '30d');
        if (! in_array($range, ['7d', '30d', '90d', 'all'], true)) {
            $range = '30d';
        }

        $startDate = match ($range) {
            '7d' => now()->subDays(6)->startOfDay(),
            '30d' => now()->subDays(29)->startOfDay(),
            '90d' => now()->subDays(89)->startOfDay(),
            default => null,
        };

        $baseQuery = Order::query();
        if ($startDate) {
            $baseQuery->where('created_at', '>=', $startDate);
        }

        $validQuery = (clone $baseQuery)->where('order_status', '!=', 'cancelled');
        $cancelledQuery = (clone $baseQuery)->where('order_status', 'cancelled');

        $totalRevenue = (int) (clone $validQuery)->sum('total');
        $paidRevenue = (int) (clone $validQuery)->where('payment_status', 'paid')->sum('total');
        $pendingCod = (int) (clone $validQuery)->where('payment_status', 'pending')->sum('total');
        $totalOrders = (clone $validQuery)->count();
        $totalDiscount = (int) (clone $validQuery)->sum('discount');
        $avgOrderValue = $totalOrders > 0 ? (int) round($totalRevenue / $totalOrders) : 0;
        $cancelledCount = (clone $cancelledQuery)->count();
        $cancelledValue = (int) (clone $cancelledQuery)->sum('total');

        // Revenue trend series
        $trendLabels = [];
        $trendValues = [];

        if ($range === '7d' || $range === '30d') {
            $days = $range === '7d' ? 7 : 30;
            $grouped = (clone $validQuery)
                ->selectRaw('DATE(created_at) as d, SUM(total) as sum_total')
                ->groupBy('d')
                ->pluck('sum_total', 'd');

            for ($i = $days - 1; $i >= 0; $i--) {
                $day = now()->subDays($i);
                $key = $day->format('Y-m-d');
                $trendLabels[] = $days === 7 ? $day->format('D, d M') : $day->format('d M');
                $trendValues[] = (int) ($grouped[$key] ?? 0);
            }
        } else {
            $months = $range === '90d' ? 3 : 6;
            $grouped = (clone $validQuery)
                ->selectRaw("DATE_FORMAT(created_at, '%Y-%m') as m, SUM(total) as sum_total")
                ->groupBy('m')
                ->pluck('sum_total', 'm');

            for ($i = $months - 1; $i >= 0; $i--) {
                $month = now()->subMonths($i)->startOfMonth();
                $key = $month->format('Y-m');
                $trendLabels[] = $month->format('M Y');
                $trendValues[] = (int) ($grouped[$key] ?? 0);
            }
        }

        // Payment method breakdown (non-cancelled)
        $paymentRows = (clone $validQuery)
            ->selectRaw('payment_method, COUNT(*) as cnt, SUM(total) as sum_total')
            ->groupBy('payment_method')
            ->get()
            ->keyBy('payment_method');

        $methodMap = [
            'upi' => 'UPI',
            'card' => 'Card',
            'netbanking' => 'Netbanking',
            'cod' => 'Cash on Delivery',
        ];
        $paymentBreakdown = [];
        foreach ($methodMap as $key => $label) {
            $row = $paymentRows->get($key);
            $amount = (int) ($row->sum_total ?? 0);
            $paymentBreakdown[] = [
                'key' => $key,
                'label' => $label,
                'count' => (int) ($row->cnt ?? 0),
                'amount' => $amount,
                'share' => $totalRevenue > 0 ? round(($amount / $totalRevenue) * 100) : 0,
            ];
        }

        // Paginated transactions ledger (10 per page)
        $transactions = (clone $baseQuery)
            ->withCount('items')
            ->latest()
            ->paginate(10)
            ->withQueryString();

        $summary = [
            'total_revenue' => $totalRevenue,
            'paid_revenue' => $paidRevenue,
            'pending_cod' => $pendingCod,
            'avg_order_value' => $avgOrderValue,
            'total_orders' => $totalOrders,
            'total_discount' => $totalDiscount,
            'cancelled_count' => $cancelledCount,
            'cancelled_value' => $cancelledValue,
        ];

        return view('admin.revenue', compact(
            'range',
            'summary',
            'trendLabels',
            'trendValues',
            'paymentBreakdown',
            'transactions'
        ));
    }

    // ---------- REVIEWS ----------

    public function reviews(): View
    {
        $reviews = Review::with('product')->latest()->paginate(10);

        return view('admin.reviews', compact('reviews'));
    }

    public function toggleReviewFeatured(Review $review): RedirectResponse
    {
        $review->update(['is_featured' => ! $review->is_featured]);

        return back()->with('success', 'Review visibility updated.');
    }

    public function deleteReview(Review $review): RedirectResponse
    {
        $review->delete();

        return back()->with('success', 'Review deleted.');
    }

    // ---------- CUSTOMERS ----------

    public function customers(): View
    {
        $base = User::where('role', 'customer');

        $customerStats = [
            'total' => (clone $base)->count(),
            'active' => (clone $base)->where('is_suspended', false)->count(),
            'suspended' => (clone $base)->where('is_suspended', true)->count(),
        ];

        $customers = (clone $base)
            ->withCount('orders')
            ->withSum('orders', 'total')
            ->latest()
            ->paginate(10);

        return view('admin.customers', compact('customers', 'customerStats'));
    }

    public function toggleCustomerSuspend(User $user): RedirectResponse
    {
        if ($user->role !== 'customer') {
            return back()->with('error', 'Admin accounts cannot be suspended here.');
        }

        $suspending = ! $user->is_suspended;
        $user->update([
            'is_suspended' => $suspending,
            'suspended_at' => $suspending ? now() : null,
        ]);

        if ($suspending) {
            // Immediately log out active customer sessions
            $user->tokens()->delete();
        }

        return back()->with(
            'success',
            $suspending
                ? "{$user->name}'s account has been suspended. They can no longer sign in."
                : "{$user->name}'s account has been reactivated."
        );
    }

    // ---------- SETTINGS & MAINTENANCE MODE ----------

    public function settings(): View
    {
        $maintenanceMode = Setting::isMaintenanceMode();
        $maintenanceMessage = Setting::maintenanceMessage();

        return view('admin.settings', compact('maintenanceMode', 'maintenanceMessage'));
    }

    public function updateAdminPassword(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'current_password' => ['required', 'string'],
            'password' => ['required', 'string', 'min:8', 'confirmed'],
        ]);

        $admin = $request->user();
        if (! Hash::check($data['current_password'], $admin->password)) {
            return back()->with('error', 'Current password is incorrect.');
        }

        $admin->update([
            'password' => Hash::make($data['password']),
        ]);

        return back()->with('success', 'Admin password updated successfully.');
    }

    public function updateMaintenance(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'maintenance_mode' => ['nullable', 'boolean'],
            'maintenance_message' => ['required', 'string', 'max:500'],
        ]);

        $enabled = $request->boolean('maintenance_mode');
        Setting::setValue('maintenance_mode', $enabled ? '1' : '0');
        Setting::setValue('maintenance_message', trim($data['maintenance_message']));

        return back()->with(
            'success',
            $enabled
                ? 'Maintenance Mode turned ON. Ordering is now paused for all customers.'
                : 'Maintenance Mode turned OFF. Customers can place orders normally.'
        );
    }

    // ---------- HELPERS ----------

    private function resolveProductImage(Request $request, ?string $imageUrl): ?string
    {
        if ($request->hasFile('image_file')) {
            $file = $request->file('image_file');
            $filename = time().'-'.Str::slug(pathinfo($file->getClientOriginalName(), PATHINFO_FILENAME)).'.'.$file->getClientOriginalExtension();
            $dir = public_path('uploads/products');
            if (! is_dir($dir)) {
                mkdir($dir, 0755, true);
            }
            $file->move($dir, $filename);

            return url('/uploads/products/'.$filename);
        }

        return $imageUrl ? trim($imageUrl) : null;
    }

    private function parseColors(string $csv): array
    {
        $parts = array_filter(array_map('trim', explode(',', $csv)));

        return array_values($parts ?: ['#4E0F1B', '#C89B54']);
    }
}
