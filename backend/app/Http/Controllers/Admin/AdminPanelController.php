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
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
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
            'customers' => User::where('role', 'customer')->count(),
            'pending_orders' => Order::where('order_status', 'confirmed')->count(),
            'pending_appointments' => Appointment::where('status', 'pending')->count(),
            'active_coupons' => Coupon::where('is_active', true)->count(),
            'reviews' => Review::count(),
        ];

        $recentOrders = Order::with('items')->latest()->limit(6)->get();
        $lowStock = Product::with('category')->where('stock', '<=', 10)->orderBy('stock')->limit(5)->get();
        $recentAppointments = Appointment::with('store')->latest()->limit(5)->get();

        return view('admin.dashboard', compact('stats', 'recentOrders', 'lowStock', 'recentAppointments'));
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

        $products = $query->paginate(12)->withQueryString();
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
            'colors_csv' => ['nullable', 'string'],
            'image_url' => ['nullable', 'string', 'max:500'],
            'image_file' => ['nullable', 'image', 'max:4096'],
        ]);

        $imagePath = $this->resolveProductImage($request, $data['image_url'] ?? null) ?? '/images/cat-sarees.jpg';
        $colors = $this->parseColors($data['colors_csv'] ?? '#4E0F1B, #C89B54');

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
            'colors' => $colors,
            'sizes' => ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
            'image' => $imagePath,
            'gallery' => [$imagePath],
            'is_new_arrival' => $request->boolean('is_new_arrival'),
            'is_bestseller' => $request->boolean('is_bestseller'),
            'is_active' => $request->boolean('is_active', true),
        ]);

        return redirect()->route('admin.products.index')
            ->with('success', 'Product added successfully.');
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
            'colors_csv' => ['nullable', 'string'],
            'image_url' => ['nullable', 'string', 'max:500'],
            'image_file' => ['nullable', 'image', 'max:4096'],
        ]);

        $newImage = $this->resolveProductImage($request, $data['image_url'] ?? null);
        $colors = $this->parseColors($data['colors_csv'] ?? implode(',', $product->colors ?? []));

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
            'colors' => $colors,
            'image' => $newImage ?? $product->image,
            'gallery' => $newImage ? [$newImage] : ($product->gallery ?? [$product->image]),
            'is_new_arrival' => $request->boolean('is_new_arrival'),
            'is_bestseller' => $request->boolean('is_bestseller'),
            'is_active' => $request->boolean('is_active'),
        ]);

        return redirect()->route('admin.products.index')
            ->with('success', 'Product updated successfully.');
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
        $categories = Category::withCount('products')->orderBy('sort_order')->get();

        return view('admin.categories', compact('categories'));
    }

    public function storeCategory(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'subtitle' => ['nullable', 'string', 'max:160'],
            'count_label' => ['nullable', 'string', 'max:60'],
            'image' => ['nullable', 'string', 'max:500'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
        ]);

        $slug = Str::slug($data['name']);
        if (Category::where('slug', $slug)->exists()) {
            $slug .= '-'.Str::lower(Str::random(3));
        }

        Category::create([
            'slug' => $slug,
            'name' => $data['name'],
            'subtitle' => $data['subtitle'] ?? null,
            'count_label' => $data['count_label'] ?? 'New Collection',
            'image' => $data['image'] ?: '/images/cat-sarees.jpg',
            'sort_order' => $data['sort_order'] ?? (Category::max('sort_order') + 1),
            'is_active' => true,
        ]);

        return back()->with('success', 'Category created.');
    }

    public function deleteCategory(Category $category): RedirectResponse
    {
        $category->delete();

        return back()->with('success', 'Category deleted.');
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

        $orders = $query->paginate(15)->withQueryString();

        return view('admin.orders', compact('orders'));
    }

    public function updateOrder(Request $request, Order $order): RedirectResponse
    {
        $data = $request->validate([
            'order_status' => ['required', 'in:confirmed,packed,shipped,delivered,cancelled'],
            'payment_status' => ['required', 'in:pending,paid,failed'],
        ]);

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

    // ---------- REVIEWS ----------

    public function reviews(): View
    {
        $reviews = Review::with('product')->latest()->paginate(15);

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
        $customers = User::withCount('orders')
            ->withSum('orders', 'total')
            ->latest()
            ->paginate(20);

        return view('admin.customers', compact('customers'));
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
