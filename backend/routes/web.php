<?php

use App\Http\Controllers\Admin\AdminPanelController;
use Illuminate\Support\Facades\Route;

Route::get('/', fn () => redirect()->route('admin.dashboard'));

// Admin Authentication
Route::prefix('admin')->name('admin.')->group(function () {
    Route::get('/login', [AdminPanelController::class, 'showLogin'])->name('login');
    Route::post('/login', [AdminPanelController::class, 'login'])->name('login.submit');

    // Protected Admin Panel
    Route::middleware('admin')->group(function () {
        Route::post('/logout', [AdminPanelController::class, 'logout'])->name('logout');
        Route::get('/', [AdminPanelController::class, 'dashboard'])->name('dashboard');

        // Products
        Route::get('/products', [AdminPanelController::class, 'products'])->name('products.index');
        Route::get('/products/create', [AdminPanelController::class, 'createProduct'])->name('products.create');
        Route::post('/products', [AdminPanelController::class, 'storeProduct'])->name('products.store');
        Route::get('/products/{product}/edit', [AdminPanelController::class, 'editProduct'])->name('products.edit');
        Route::put('/products/{product}', [AdminPanelController::class, 'updateProduct'])->name('products.update');
        Route::delete('/products/{product}', [AdminPanelController::class, 'deleteProduct'])->name('products.destroy');

        // Categories
        Route::get('/categories', [AdminPanelController::class, 'categories'])->name('categories.index');
        Route::post('/categories', [AdminPanelController::class, 'storeCategory'])->name('categories.store');
        Route::put('/categories/{category}', [AdminPanelController::class, 'updateCategory'])->name('categories.update');
        Route::delete('/categories/{category}', [AdminPanelController::class, 'deleteCategory'])->name('categories.destroy');

        // Orders
        Route::get('/orders', [AdminPanelController::class, 'orders'])->name('orders.index');
        Route::patch('/orders/{order}', [AdminPanelController::class, 'updateOrder'])->name('orders.update');

        // Revenue
        Route::get('/revenue', [AdminPanelController::class, 'revenue'])->name('revenue.index');

        // Coupons
        Route::get('/coupons', [AdminPanelController::class, 'coupons'])->name('coupons.index');
        Route::post('/coupons', [AdminPanelController::class, 'storeCoupon'])->name('coupons.store');
        Route::patch('/coupons/{coupon}/toggle', [AdminPanelController::class, 'toggleCoupon'])->name('coupons.toggle');
        Route::delete('/coupons/{coupon}', [AdminPanelController::class, 'deleteCoupon'])->name('coupons.destroy');

        // Appointments
        Route::get('/appointments', [AdminPanelController::class, 'appointments'])->name('appointments.index');
        Route::patch('/appointments/{appointment}', [AdminPanelController::class, 'updateAppointment'])->name('appointments.update');

        // Reviews
        Route::get('/reviews', [AdminPanelController::class, 'reviews'])->name('reviews.index');
        Route::patch('/reviews/{review}/toggle', [AdminPanelController::class, 'toggleReviewFeatured'])->name('reviews.toggle');
        Route::delete('/reviews/{review}', [AdminPanelController::class, 'deleteReview'])->name('reviews.destroy');

        // Customers
        Route::get('/customers', [AdminPanelController::class, 'customers'])->name('customers.index');
        Route::patch('/customers/{user}/toggle-suspend', [AdminPanelController::class, 'toggleCustomerSuspend'])->name('customers.toggle-suspend');

        // Settings & Maintenance Mode
        Route::get('/settings', [AdminPanelController::class, 'settings'])->name('settings.index');
        Route::put('/settings/password', [AdminPanelController::class, 'updateAdminPassword'])->name('settings.password');
        Route::put('/settings/maintenance', [AdminPanelController::class, 'updateMaintenance'])->name('settings.maintenance');
    });
});
