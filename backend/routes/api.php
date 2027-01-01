<?php

use App\Http\Controllers\Api\AdminController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CartController;
use App\Http\Controllers\Api\CatalogController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\WishlistController;
use Illuminate\Support\Facades\Route;

// Health check
Route::get('/health', fn () => response()->json([
    'status' => 'ok',
    'service' => 'ORIKI Laravel API',
    'version' => '1.0.0',
]));

// Public Storefront Catalog & Content
Route::get('/bootstrap', [CatalogController::class, 'bootstrap']);
Route::get('/categories', [CatalogController::class, 'categories']);
Route::get('/occasions', [CatalogController::class, 'occasions']);
Route::get('/products', [CatalogController::class, 'products']);
Route::get('/products/{identifier}', [CatalogController::class, 'showProduct']);
Route::get('/stores', [CatalogController::class, 'stores']);
Route::get('/reviews', [CatalogController::class, 'reviews']);
Route::get('/settings', [CatalogController::class, 'settings']);
Route::post('/appointments', [CatalogController::class, 'bookAppointment']);
Route::get('/pincode/{pincode}', [CatalogController::class, 'checkPincode']);

// Coupons & Orders (supports guest + authenticated checkout)
Route::post('/coupons/validate', [OrderController::class, 'validateCoupon']);
Route::post('/orders', [OrderController::class, 'store']);
Route::get('/orders/track/{orderNumber}', [OrderController::class, 'track']);

// Auth
Route::prefix('auth')->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);

    Route::middleware('auth:sanctum')->group(function () {
        Route::get('/me', [AuthController::class, 'me']);
        Route::put('/profile', [AuthController::class, 'updateProfile']);
        Route::post('/logout', [AuthController::class, 'logout']);
    });
});

// Authenticated Customer Routes
Route::middleware('auth:sanctum')->group(function () {
    // Cart
    Route::get('/cart', [CartController::class, 'index']);
    Route::post('/cart', [CartController::class, 'store']);
    Route::put('/cart/{cartItem}', [CartController::class, 'update']);
    Route::delete('/cart/{cartItem}', [CartController::class, 'destroy']);
    Route::delete('/cart', [CartController::class, 'clear']);

    // Wishlist
    Route::get('/wishlist', [WishlistController::class, 'index']);
    Route::post('/wishlist/toggle', [WishlistController::class, 'toggle']);

    // Reviews (logged-in customers only)
    Route::post('/reviews', [CatalogController::class, 'storeReview']);

    // My Orders
    Route::get('/orders', [OrderController::class, 'index']);
    Route::post('/orders/{orderNumber}/cancel', [OrderController::class, 'cancel']);

    // Admin Management API
    Route::prefix('admin')->group(function () {
        Route::get('/dashboard', [AdminController::class, 'dashboard']);
        Route::get('/categories', [AdminController::class, 'categories']);
        Route::post('/products', [AdminController::class, 'storeProduct']);
        Route::put('/products/{product}', [AdminController::class, 'updateProduct']);
        Route::delete('/products/{product}', [AdminController::class, 'deleteProduct']);
        Route::get('/orders', [AdminController::class, 'orders']);
        Route::patch('/orders/{order}/status', [AdminController::class, 'updateOrderStatus']);
        Route::get('/appointments', [AdminController::class, 'appointments']);
        Route::patch('/appointments/{appointment}', [AdminController::class, 'updateAppointment']);
        Route::get('/coupons', [AdminController::class, 'coupons']);
        Route::post('/coupons', [AdminController::class, 'storeCoupon']);
    });
});
