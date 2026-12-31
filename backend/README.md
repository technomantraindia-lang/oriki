# ORIKI — Laravel PHP & MySQL Backend API

REST API backend for the **ORIKI (`oriki.in`)** women's ethnic & bridal couture e-commerce storefront.

- **Framework:** Laravel 13 (`v13.50.0`) + Sanctum (`v4.5.0`)
- **PHP:** 8.5
- **Database:** MySQL / MariaDB (`oriki_db`)
- **Default API Base URL:** `http://127.0.0.1:8000/api`

## Quick Start

```powershell
cd backend
# Run migrations & seed (already executed on local oriki_db)
php artisan migrate --seed

# Start dev server
php artisan serve --host=127.0.0.1 --port=8000
```

## Demo Accounts (Seeded)

| Role     | Email             | Password      |
|----------|-------------------|---------------|
| Admin    | `admin@oriki.in`  | `Admin@12345` |
| Customer | `priya@oriki.in`  | `Oriki@12345` |

## Seeded Coupons

- `ORIKI15` — 15% off entire order
- `ORIKI1500` — ₹1,500 off on orders above ₹5,000

## Database Tables (`oriki_db`)

- `users` (with `phone`, `role`, `provider`)
- `categories`, `occasions`, `products`
- `coupons`, `cart_items`, `wishlists`
- `orders`, `order_items`
- `reviews`, `stores`, `appointments`, `banners`
- `personal_access_tokens` (Laravel Sanctum)

## API Endpoints

### Public Storefront
- `GET  /api/health` — API health check
- `GET  /api/bootstrap` — Complete homepage data (announcements, hero slides, categories, occasions, products, featured reviews, stores)
- `GET  /api/categories` — All categories with product counts
- `GET  /api/occasions` — All occasions with product counts
- `GET  /api/products` — Filterable products (`?category=`, `?occasion=`, `?q=`, `?min_price=`, `?max_price=`, `?new_arrivals=1`, `?bestsellers=1`, `?sort=price_asc|price_desc|rating|newest`)
- `GET  /api/products/{id_or_slug}` — Product details, reviews & related products
- `GET  /api/stores` — Flagship boutiques
- `GET  /api/reviews` — Reviews (`?featured=1`, `?product_id=p1`)
- `POST /api/reviews` — Submit review
- `POST /api/appointments` — Book private video or in-store styling appointment
- `GET  /api/pincode/{pincode}` — Serviceability & delivery estimate

### Checkout & Coupons (Guest + Logged-in)
- `POST /api/coupons/validate` — Validate coupon code against subtotal
- `POST /api/orders` — Place order (`ORK-YYYY-XXXXX`) inside DB transaction with server-side totals & stock decrement
- `GET  /api/orders/track/{orderNumber}` — Track order status

### Authentication (Sanctum Bearer Token)
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET  /api/auth/me` *(auth)*
- `PUT  /api/auth/profile` *(auth)*
- `POST /api/auth/logout` *(auth)*

### Authenticated Customer
- `GET/POST/DELETE /api/cart`
- `PUT/DELETE /api/cart/{cartItem}`
- `GET /api/wishlist`
- `POST /api/wishlist/toggle`
- `GET /api/orders`

### Admin Management (`role = admin`)
- `GET  /api/admin/dashboard`
- `GET  /api/admin/categories`
- `POST /api/admin/products` | `PUT/DELETE /api/admin/products/{id}`
- `GET  /api/admin/orders` | `PATCH /api/admin/orders/{id}/status`
- `GET  /api/admin/appointments` | `PATCH /api/admin/appointments/{id}`
- `GET/POST /api/admin/coupons`

## Frontend Integration

A ready-to-use React client helper is located at `src/lib/api.js`. Set `VITE_API_URL` in your frontend `.env` if your API runs on a different host.
