<?php

namespace Database\Seeders;

use App\Models\Banner;
use App\Models\Category;
use App\Models\Coupon;
use App\Models\Occasion;
use App\Models\Product;
use App\Models\Review;
use App\Models\Store;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Admin & Demo Customer accounts
        User::updateOrCreate(
            ['email' => 'admin@oriki.in'],
            [
                'name' => 'Oriki Admin',
                'phone' => '+91 98765 43210',
                'password' => Hash::make('Admin@12345'),
                'role' => 'admin',
            ]
        );

        User::updateOrCreate(
            ['email' => 'priya@oriki.in'],
            [
                'name' => 'Priya Sharma',
                'phone' => '+91 98111 22334',
                'password' => Hash::make('Oriki@12345'),
                'role' => 'customer',
            ]
        );

        // Categories (matches storefront CategorySection order & images)
        $categories = [
            ['slug' => 'sarees', 'name' => 'Sarees', 'subtitle' => 'Banarasi, Silk & Organza', 'count_label' => '420+ Styles', 'image' => '/images/cat-sarees.jpg', 'sort_order' => 1],
            ['slug' => 'kurtas', 'name' => 'Kurta Sets', 'subtitle' => 'Chanderi & Silk Sets', 'count_label' => '280+ Styles', 'image' => '/images/cat-kurtas.jpg', 'sort_order' => 2],
            ['slug' => 'suits', 'name' => 'Anarkali Suits', 'subtitle' => 'Shararas & Floor-Length Anarkalis', 'count_label' => '310+ Styles', 'image' => '/images/cat-suits.jpg', 'sort_order' => 3],
            ['slug' => 'lehengas', 'name' => 'Lehengas', 'subtitle' => 'Bridal, Velvet & Festive', 'count_label' => '260+ Styles', 'image' => '/images/cat-lehengas.jpg', 'sort_order' => 4],
            ['slug' => 'pure-silk-sarees', 'name' => 'Pure Silk Sarees', 'subtitle' => 'Handwoven Haldi & Festive Silks', 'count_label' => '180+ Styles', 'image' => '/images/occ-haldi.jpg', 'sort_order' => 5],
            ['slug' => 'bridal', 'name' => 'Bridal Edit', 'subtitle' => 'Trousseau & Custom Couture', 'count_label' => '115+ Styles', 'image' => '/images/cat-bridal.jpg', 'sort_order' => 6],
            ['slug' => 'gowns', 'name' => 'Gowns', 'subtitle' => 'Draped & Cocktail Wear', 'count_label' => '140+ Styles', 'image' => '/images/cat-gowns.jpg', 'sort_order' => 7],
        ];
        $categoryMap = [];
        foreach ($categories as $cat) {
            $categoryMap[$cat['slug']] = Category::updateOrCreate(['slug' => $cat['slug']], $cat);
        }

        // Occasions
        $occasions = [
            ['slug' => 'haldi', 'name' => 'Haldi', 'tagline' => 'Sunlit Marigolds & Organza', 'palette' => 'Mustard · Ivory · Gold', 'image' => '/images/occ-haldi.jpg', 'sort_order' => 1],
            ['slug' => 'mehendi', 'name' => 'Mehendi', 'tagline' => 'Emeralds & Floral Grace', 'palette' => 'Emerald · Olive · Mint', 'image' => '/images/occ-mehendi.jpg', 'sort_order' => 2],
            ['slug' => 'sangeet', 'name' => 'Sangeet', 'tagline' => 'Twilight Shimmer & Twirls', 'palette' => 'Plum · Wine · Antique Gold', 'image' => '/images/occ-sangeet.jpg', 'sort_order' => 3],
            ['slug' => 'reception', 'name' => 'Reception', 'tagline' => 'Sculpted Champagne Glamour', 'palette' => 'Champagne · Pearl · Rose', 'image' => '/images/occ-reception.jpg', 'sort_order' => 4],
            ['slug' => 'wedding', 'name' => 'Wedding', 'tagline' => 'Royal Bridal Heirlooms', 'palette' => 'Crimson · Maroon · Zari', 'image' => '/images/cat-bridal.jpg', 'sort_order' => 5],
        ];
        $occasionMap = [];
        foreach ($occasions as $occ) {
            $occasionMap[$occ['slug']] = Occasion::updateOrCreate(['slug' => $occ['slug']], $occ);
        }

        // Products (mirrors frontend catalog.js p1-p12)
        $products = [
            [
                'code' => 'p1', 'category' => 'lehengas', 'occasion' => 'wedding',
                'name' => 'Mehraab Maroon Velvet Bridal Lehenga',
                'price' => 28990, 'original_price' => 36500, 'rating' => 4.9, 'reviews_count' => 142,
                'badge' => 'Bestseller', 'fabric' => 'Pure Micro Velvet · Zardozi',
                'colors' => ['#58131A', '#243B2E', '#C89B54'],
                'image' => '/images/cat-lehengas.jpg', 'is_new_arrival' => false, 'is_bestseller' => true,
            ],
            [
                'code' => 'p2', 'category' => 'sarees', 'occasion' => 'wedding',
                'name' => 'Zaria Rust Crimson Banarasi Silk Saree',
                'price' => 12490, 'original_price' => 15990, 'rating' => 4.8, 'reviews_count' => 98,
                'badge' => 'New', 'fabric' => 'Handloom Katan Silk',
                'colors' => ['#8A241E', '#184031', '#6D1A2B'],
                'image' => '/images/cat-sarees.jpg', 'is_new_arrival' => true, 'is_bestseller' => true,
            ],
            [
                'code' => 'p3', 'category' => 'suits', 'occasion' => 'reception',
                'name' => 'Noor Ivory Champagne Anarkali Ensemble',
                'price' => 14990, 'original_price' => 18500, 'rating' => 4.9, 'reviews_count' => 76,
                'badge' => 'Trending', 'fabric' => 'Chanderi Silk · Organza',
                'colors' => ['#EFE3CD', '#D9B9A6', '#4A1219'],
                'image' => '/images/cat-suits.jpg', 'is_new_arrival' => false, 'is_bestseller' => true,
            ],
            [
                'code' => 'p4', 'category' => 'gowns', 'occasion' => 'sangeet',
                'name' => 'Ruhani Wine Sequined Draped Saree Gown',
                'price' => 16490, 'original_price' => 21000, 'rating' => 4.7, 'reviews_count' => 64,
                'badge' => '21% Off', 'fabric' => 'Georgette · Hand Sequins',
                'colors' => ['#471626', '#21191C', '#B69560'],
                'image' => '/images/cat-gowns.jpg', 'is_new_arrival' => false, 'is_bestseller' => true,
            ],
            [
                'code' => 'p5', 'category' => 'suits', 'occasion' => 'mehendi',
                'name' => 'Aarohi Sage Zari Chanderi Kurta Set',
                'price' => 6890, 'original_price' => 8990, 'rating' => 4.8, 'reviews_count' => 118,
                'badge' => 'Ready to Ship', 'fabric' => 'Pure Chanderi · Scallop Dupatta',
                'colors' => ['#747B63', '#E8D6BC', '#8B4F43'],
                'image' => '/images/cat-kurtas.jpg', 'is_new_arrival' => false, 'is_bestseller' => true,
            ],
            [
                'code' => 'p6', 'category' => 'sarees', 'occasion' => 'haldi',
                'name' => 'Kesar Marigold Organza Haldi Saree',
                'price' => 8990, 'original_price' => 11500, 'rating' => 4.9, 'reviews_count' => 83,
                'badge' => 'Festive Pick', 'fabric' => 'Pure Organza · Gota Patti',
                'colors' => ['#D69A2B', '#E9C46A', '#F3E4C9'],
                'image' => '/images/occ-haldi.jpg', 'is_new_arrival' => false, 'is_bestseller' => true,
            ],
            [
                'code' => 'p7', 'category' => 'lehengas', 'occasion' => 'mehendi',
                'name' => 'Vana Emerald Heritage Mehendi Lehenga',
                'price' => 19990, 'original_price' => 24990, 'rating' => 4.8, 'reviews_count' => 57,
                'badge' => 'Limited', 'fabric' => 'Raw Silk · Resham Embroidery',
                'colors' => ['#164430', '#3F5D3A', '#B5893C'],
                'image' => '/images/occ-mehendi.jpg', 'is_new_arrival' => false, 'is_bestseller' => true,
            ],
            [
                'code' => 'p8', 'category' => 'gowns', 'occasion' => 'reception',
                'name' => 'Celeste Champagne Reception Couture Gown',
                'price' => 22490, 'original_price' => 27990, 'rating' => 5.0, 'reviews_count' => 49,
                'badge' => 'Bestseller', 'fabric' => 'Tissue Silk · Pearl Handwork',
                'colors' => ['#D7C3A1', '#F4ECE1', '#5D3338'],
                'image' => '/images/occ-reception.jpg', 'is_new_arrival' => false, 'is_bestseller' => true,
            ],
            [
                'code' => 'p9', 'category' => 'sarees', 'occasion' => 'wedding',
                'name' => 'Nizam Emerald Gold Banarasi Silk Saree',
                'price' => 15990, 'original_price' => 19990, 'rating' => 4.9, 'reviews_count' => 112,
                'badge' => 'New', 'fabric' => 'Pure Katan Silk · Antique Zari',
                'colors' => ['#184031', '#6D1A2B', '#C89B54'],
                'image' => '/images/hero-saree.jpg', 'image_position' => '76% 18%',
                'is_new_arrival' => true, 'is_bestseller' => true,
            ],
            [
                'code' => 'p10', 'category' => 'lehengas', 'occasion' => 'wedding',
                'name' => 'Rajwada Crimson Bridal Zardozi Lehenga',
                'price' => 34990, 'original_price' => 42500, 'rating' => 5.0, 'reviews_count' => 68,
                'badge' => 'Bridal Edit', 'fabric' => 'Royal Velvet · Double Dupatta',
                'colors' => ['#5C1620', '#8A241E', '#C89B54'],
                'image' => '/images/cat-bridal.jpg', 'is_new_arrival' => true, 'is_bestseller' => true,
            ],
            [
                'code' => 'p11', 'category' => 'lehengas', 'occasion' => 'sangeet',
                'name' => 'Inaya Plum Shimmer Sangeet Lehenga',
                'price' => 24490, 'original_price' => 29990, 'rating' => 4.8, 'reviews_count' => 74,
                'badge' => 'Trending', 'fabric' => 'Georgette · Mirror & Sequins',
                'colors' => ['#4B1D36', '#140B09', '#C89B54'],
                'image' => '/images/occ-sangeet.jpg', 'is_new_arrival' => true, 'is_bestseller' => false,
            ],
            [
                'code' => 'p12', 'category' => 'suits', 'occasion' => 'reception',
                'name' => 'Saira Ivory Gold Festive Anarkali Set',
                'price' => 13490, 'original_price' => 16990, 'rating' => 4.9, 'reviews_count' => 91,
                'badge' => 'Ready to Ship', 'fabric' => 'Chanderi Silk · Zari Dupatta',
                'colors' => ['#EFE3CD', '#C89B54', '#747B63'],
                'image' => '/images/hero-anarkali.jpg', 'image_position' => '74% 18%',
                'is_new_arrival' => true, 'is_bestseller' => false,
            ],
        ];

        foreach ($products as $p) {
            Product::updateOrCreate(
                ['code' => $p['code']],
                [
                    'category_id' => $categoryMap[$p['category']]->id,
                    'occasion_id' => $occasionMap[$p['occasion']]->id ?? null,
                    'name' => $p['name'],
                    'slug' => Str::slug($p['name']),
                    'price' => $p['price'],
                    'original_price' => $p['original_price'],
                    'rating' => $p['rating'],
                    'reviews_count' => $p['reviews_count'],
                    'badge' => $p['badge'],
                    'fabric' => $p['fabric'],
                    'description' => "Crafted in {$p['fabric']}. Designed for unforgettable Indian wedding ceremonies and festive evenings, this heirloom silhouette combines rich traditional handwork with graceful modern drape.",
                    'care_instructions' => 'Dry clean only. Store folded inside the complimentary breathable muslin bag away from direct sunlight and perfume sprays.',
                    'colors' => $p['colors'],
                    'sizes' => ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
                    'image' => $p['image'],
                    'image_position' => $p['image_position'] ?? null,
                    'gallery' => [$p['image']],
                    'stock' => 20,
                    'is_new_arrival' => $p['is_new_arrival'],
                    'is_bestseller' => $p['is_bestseller'],
                    'is_active' => true,
                ]
            );
        }

        // Coupons
        Coupon::updateOrCreate(
            ['code' => 'ORIKI15'],
            [
                'type' => 'percent',
                'value' => 15,
                'min_order' => 0,
                'description' => '15% extra savings on your entire order',
                'is_active' => true,
            ]
        );
        Coupon::updateOrCreate(
            ['code' => 'ORIKI1500'],
            [
                'type' => 'fixed',
                'value' => 1500,
                'min_order' => 5000,
                'description' => '₹1,500 instant off on orders above ₹5,000',
                'is_active' => true,
            ]
        );

        // Featured Bride Reviews
        $reviews = [
            ['author_name' => 'Ananya Deshmukh', 'location' => 'Mumbai', 'event' => 'Wedding Ceremony', 'rating' => 5, 'quote' => 'My maroon velvet bridal lehenga felt like an heirloom passed down for generations. Every zardozi motif caught the evening sunlight beautifully.', 'image' => '/images/cat-bridal.jpg', 'is_featured' => true],
            ['author_name' => 'Meera Krishnan', 'location' => 'Bengaluru', 'event' => 'Mehendi & Sangeet', 'rating' => 5, 'quote' => 'The private video styling session saved me weeks of store hopping. My emerald Mehendi lehenga arrived tailored to the exact inch.', 'image' => '/images/occ-mehendi.jpg', 'is_featured' => true],
            ['author_name' => 'Kavya Malhotra', 'location' => 'New Delhi', 'event' => 'Reception', 'rating' => 5, 'quote' => 'Ordered the rust Banarasi saree for my sister’s reception. The drape, zari lustre, and packaging felt straight out of a couture atelier.', 'image' => '/images/cat-sarees.jpg', 'is_featured' => true],
            ['author_name' => 'Rhea Kapoor', 'location' => 'Hyderabad', 'event' => 'Reception', 'rating' => 5, 'quote' => 'My champagne draped gown stole the show at our reception night. Lightweight, breathable, and finished with breathtaking hand embroidery.', 'image' => '/images/occ-reception.jpg', 'is_featured' => true],
            ['author_name' => 'Sneha Joshi', 'location' => 'Jaipur', 'event' => 'Haldi', 'rating' => 5, 'quote' => 'I wore the marigold organza saree for my Haldi ceremony and received endless compliments. Delivered right on schedule with perfect blouse fit.', 'image' => '/images/occ-haldi.jpg', 'is_featured' => true],
        ];
        if (Review::count() === 0) {
            foreach ($reviews as $rev) {
                Review::create($rev);
            }
        }

        // Flagship Stores
        $stores = [
            ['city' => 'New Delhi', 'area' => 'Mehrauli Couture Flagship', 'address' => 'One Style Mile, Kalka Das Marg, Mehrauli, New Delhi 110030', 'phone' => '+91 98765 43210', 'hours' => '11 AM – 8 PM', 'highlight' => 'Private Bridal Suite · Heritage Couture Salon'],
            ['city' => 'Mumbai', 'area' => 'Kala Ghoda Heritage Salon', 'address' => '14 Rampart Row, Kala Ghoda, Fort, Mumbai 400001', 'phone' => '+91 98765 43211', 'hours' => '11 AM – 8:30 PM', 'highlight' => 'VIP Trousseau Lounge · Master Draping Desk'],
            ['city' => 'Bengaluru', 'area' => 'Indiranagar 100 Ft Road', 'address' => '742, 100 Feet Road, Indiranagar, Bengaluru 560038', 'phone' => '+91 98765 43212', 'hours' => '10:30 AM – 8:30 PM', 'highlight' => 'Ready-to-Ship Gallery · Silk Archive Room'],
            ['city' => 'Hyderabad', 'area' => 'Banjara Hills Road No. 12', 'address' => 'Plot 218, Road No. 12, Banjara Hills, Hyderabad 500034', 'phone' => '+91 98765 43213', 'hours' => '11 AM – 8 PM', 'highlight' => 'Bridal Consultation Suite · Zari Showcase'],
            ['city' => 'Jaipur', 'area' => 'C-Scheme Atelier', 'address' => 'Prithviraj Road, C-Scheme, Jaipur 302001', 'phone' => '+91 98765 43214', 'hours' => '11 AM – 8 PM', 'highlight' => 'Flagship Karigar Atelier · Royal Styling Desk'],
        ];
        if (Store::count() === 0) {
            foreach ($stores as $store) {
                Store::create($store);
            }
        }

        // Banners (Announcements + Hero Slides)
        if (Banner::count() === 0) {
            $announcements = [
                'Complimentary Worldwide Shipping on orders above ₹4,999',
                'The Festive Edit: Buy 2 Get 15% Off · Use Code ORIKI15',
                'Book a Private Bridal Video Styling Consultation — Free',
                '7-Day Easy Exchanges & Insured Delivery Across India',
            ];
            foreach ($announcements as $i => $msg) {
                Banner::create([
                    'slot' => 'announcement',
                    'eyebrow' => $msg,
                    'sort_order' => $i + 1,
                    'is_active' => true,
                ]);
            }

            Banner::create([
                'slot' => 'hero',
                'eyebrow' => 'ORIKI',
                'title_line1' => 'Timeless',
                'title_line2' => 'Elegance',
                'subtitle' => 'Premium Indian ethnicwear for every iconic occasion.',
                'cta_label' => 'Shop Collection',
                'cta_href' => '#trending',
                'image' => '/images/hero-lehenga.jpg',
                'alt_text' => 'Indian bride in royal maroon velvet lehenga with antique gold zardozi embroidery on sunlit palace steps',
                'timeless_style' => true,
                'sort_order' => 1,
                'is_active' => true,
            ]);
            Banner::create([
                'slot' => 'hero',
                'eyebrow' => 'THE HERITAGE WEAVE',
                'title_line1' => 'Woven in',
                'title_line2' => 'Timeless Gold',
                'subtitle' => 'Handcrafted Banarasi silk sarees for sacred celebrations.',
                'cta_label' => 'Shop Silk Sarees',
                'cta_href' => '#categories',
                'image' => '/images/hero-saree.jpg',
                'alt_text' => 'Woman in emerald green and antique gold Banarasi silk saree beside carved sandstone haveli pillar',
                'timeless_style' => false,
                'sort_order' => 2,
                'is_active' => true,
            ]);
            Banner::create([
                'slot' => 'hero',
                'eyebrow' => 'FESTIVE COUTURE',
                'title_line1' => 'Grace in',
                'title_line2' => 'Every Fold',
                'subtitle' => 'Ivory champagne Anarkalis finished with delicate handwork.',
                'cta_label' => 'View Festive Edit',
                'cta_href' => '#occasions',
                'image' => '/images/hero-anarkali.jpg',
                'alt_text' => 'Woman in ivory champagne gold-embroidered Anarkali gown in sunlit Rajasthan palace corridor',
                'timeless_style' => false,
                'sort_order' => 3,
                'is_active' => true,
            ]);
        }
    }
}
