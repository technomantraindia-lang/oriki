import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import AnnouncementBar from './components/AnnouncementBar';
import Header from './components/Header';
import HeroSlider from './components/HeroSlider';
import CategorySection from './components/CategorySection';
import NewArrivalsSection from './components/NewArrivalsSection';
import SplitPromoBanners from './components/SplitPromoBanners';
import OccasionSection from './components/OccasionSection';
import HeritageBanner from './components/HeritageBanner';
import TrendingProducts from './components/TrendingProducts';
import TrustStrip from './components/TrustStrip';
import TestimonialsSection from './components/TestimonialsSection';
import NewsletterAndStores from './components/NewsletterAndStores';
import ProductDetailPage from './components/ProductDetailPage';
import CartPage from './components/CartPage';
import AuthPage from './components/AuthPage';
import AccountDashboard from './components/AccountDashboard';
import { orikiApi } from './lib/api';
import Footer from './components/Footer';
import FlyToBagLayer, { AddedToBagToast } from './components/FlyToBagLayer';
import {
  SearchModal,
  CartDrawer,
  WishlistDrawer,
  StoreModal,
  AccountModal,
} from './components/Overlays';
import { PRODUCTS } from './data/catalog';

export default function App() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [cartPageOpen, setCartPageOpen] = useState(() => window.location.hash === '#cart');
  const [authPageOpen, setAuthPageOpen] = useState(() => window.location.hash === '#account');
  const [selectedProduct, setSelectedProduct] = useState(() => {
    const hash = window.location.hash;
    if (hash.startsWith('#product/')) {
      const id = hash.replace('#product/', '');
      return PRODUCTS.find((p) => p.id === id) || null;
    }
    return null;
  });
  const [wishlistIds, setWishlistIds] = useState(() => {
    try {
      const saved = localStorage.getItem('oriki-wishlist');
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [cart, setCart] = useState([]);
  const [pincode, setPincode] = useState('');

  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [storeOpen, setStoreOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [maintenance, setMaintenance] = useState({ enabled: false, message: '' });
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('oriki-user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const handleAuthSuccess = useCallback((nextUser) => {
    setUser(nextUser);
    try {
      localStorage.setItem('oriki-user', JSON.stringify(nextUser));
    } catch {}
  }, []);

  const handleLogout = useCallback(() => {
    orikiApi.logout().catch(() => {});
    setUser(null);
    try {
      localStorage.removeItem('oriki-user');
    } catch {}
  }, []);

  const [flyAnimations, setFlyAnimations] = useState([]);
  const [bagPulseKey, setBagPulseKey] = useState(0);
  const [toastItem, setToastItem] = useState(null);
  const toastTimerRef = useRef(null);
  const cartButtonRef = useRef(null);

  // Load live storefront settings (Maintenance Mode status & message)
  useEffect(() => {
    orikiApi
      .getPublicSettings()
      .then((res) => {
        setMaintenance({
          enabled: Boolean(res?.maintenance_mode),
          message: res?.maintenance_message || 'Website is under maintenance. Ordering is temporarily paused.',
        });
      })
      .catch(() => {});
  }, []);

  // Smooth global antique-gold scroll progress line across top of viewport
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  // Sync browser Back/Forward with #product/<id>, #cart & #account
  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#account') {
        setAuthPageOpen(true);
        setCartPageOpen(false);
        setSelectedProduct(null);
      } else if (hash === '#cart') {
        setCartPageOpen(true);
        setAuthPageOpen(false);
        setSelectedProduct(null);
      } else if (hash.startsWith('#product/')) {
        const id = hash.replace('#product/', '');
        setSelectedProduct(PRODUCTS.find((p) => p.id === id) || null);
        setCartPageOpen(false);
        setAuthPageOpen(false);
      } else {
        setSelectedProduct(null);
        setCartPageOpen(false);
        setAuthPageOpen(false);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openAuthPage = useCallback(() => {
    setCartOpen(false);
    setWishlistOpen(false);
    setSelectedProduct(null);
    setCartPageOpen(false);
    setAuthPageOpen(true);
    window.location.hash = 'account';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openCartPage = useCallback(() => {
    setCartOpen(false);
    setSelectedProduct(null);
    setAuthPageOpen(false);
    setCartPageOpen(true);
    window.location.hash = 'cart';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openProductDetail = useCallback((product) => {
    setCartPageOpen(false);
    setAuthPageOpen(false);
    setSelectedProduct(product);
    window.location.hash = `product/${product.id}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const closeToHome = useCallback(() => {
    setSelectedProduct(null);
    setCartPageOpen(false);
    setAuthPageOpen(false);
    if (
      window.location.hash.startsWith('#product/') ||
      window.location.hash === '#cart' ||
      window.location.hash === '#account'
    ) {
      window.history.pushState(null, '', window.location.pathname);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const closeProductDetail = closeToHome;

  const commitToCart = useCallback(
    (product) => {
      if (maintenance.enabled) {
        alert(maintenance.message || 'Website is under maintenance. Ordering is temporarily paused.');
        return;
      }
      const addQty = product.qty || 1;
      setCart((prev) => {
        const existing = prev.find((item) => item.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.id === product.id ? { ...item, qty: item.qty + addQty } : item
          );
        }
        return [...prev, { ...product, qty: addQty }];
      });
      setBagPulseKey((k) => k + 1);

      // Show sleek boutique toast confirmation
      setToastItem({ ...product, toastId: Date.now() });
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      toastTimerRef.current = setTimeout(() => setToastItem(null), 2800);
    },
    [maintenance]
  );

  const addToCart = useCallback(
    (product, imageRect = null) => {
      if (maintenance.enabled) {
        alert(maintenance.message || 'Website is under maintenance. Ordering is temporarily paused.');
        return;
      }
      const targetRect = cartButtonRef.current?.getBoundingClientRect();

      // Trigger the cinematic Pack-into-Box & Fly-to-Bag animation when clicking a card
      if (imageRect && targetRect) {
        const animId = `${product.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
        setFlyAnimations((prev) => [
          ...prev,
          {
            id: animId,
            product,
            image: product.image,
            imagePosition: product.imagePosition,
            startRect: {
              left: imageRect.left,
              top: imageRect.top,
              width: imageRect.width,
              height: imageRect.height,
            },
            targetRect: {
              left: targetRect.left,
              top: targetRect.top,
              width: targetRect.width,
              height: targetRect.height,
            },
          },
        ]);
        return;
      }

      // Fallback for Search/Wishlist modal adds
      commitToCart(product);
    },
    [commitToCart, maintenance]
  );

  const completedAnimIdsRef = useRef(new Set());

  const handleFlyComplete = useCallback(
    (animId, product) => {
      if (completedAnimIdsRef.current.has(animId)) return;
      completedAnimIdsRef.current.add(animId);
      setFlyAnimations((prev) => prev.filter((a) => a.id !== animId));
      commitToCart(product);
    },
    [commitToCart, maintenance]
  );

  const buyNow = useCallback(
    (product) => {
      if (maintenance.enabled) {
        alert(maintenance.message || 'Website is under maintenance. Ordering is temporarily paused.');
        return;
      }
      commitToCart(product);
      openCartPage();
    },
    [commitToCart, openCartPage, maintenance]
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = (id) => {
    setWishlistIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem('oriki-wishlist', JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCategoryPick = (name) => {
    if (name.includes('Saree')) setActiveFilter('Sarees');
    else if (name.includes('Lehenga') || name.includes('Bridal')) setActiveFilter('Lehengas');
    else if (name.includes('Suit') || name.includes('Kurta') || name.includes('Anarkali'))
      setActiveFilter('Suits');
    else if (name.includes('Gown')) setActiveFilter('Gowns');
    else setActiveFilter('All');
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  if (authPageOpen) {
    return (
      <MotionConfig reducedMotion="user">
        {user ? (
          <AccountDashboard
            user={user}
            cartCount={cartCount}
            wishlistIds={wishlistIds}
            onUpdateUser={handleAuthSuccess}
            onToggleWishlist={toggleWishlist}
            onAddToCart={(p) => commitToCart(p)}
            onViewProduct={openProductDetail}
            onOpenCart={openCartPage}
            onBack={closeToHome}
            onLogout={handleLogout}
          />
        ) : (
          <AuthPage
            user={user}
            onAuthSuccess={(nextUser) => {
              handleAuthSuccess(nextUser);
              closeToHome();
            }}
            onLogout={handleLogout}
            onBack={closeToHome}
            onOpenWishlist={() => {
              closeToHome();
              setWishlistOpen(true);
            }}
            onOpenCart={openCartPage}
          />
        )}
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#231714]">
        {/* Global Antique-Gold Scroll Progress Line */}
        <motion.div
          style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
          className="fixed top-0 inset-x-0 h-[2.5px] z-[60] bg-gradient-to-r from-[#8E6528] via-[#F2DCA4] to-[#C89B54] pointer-events-none"
        />

        {!selectedProduct && !cartPageOpen && <AnnouncementBar onOpenStores={() => setStoreOpen(true)} />}

        <Header
          cartCount={cartCount}
          wishlistCount={wishlistIds.length}
          pincode={pincode}
          cartButtonRef={cartButtonRef}
          bagPulseKey={bagPulseKey}
          forceSolid={Boolean(selectedProduct) || cartPageOpen}
          onLogoClick={closeToHome}
          onSelectCategory={(filter) => {
            handleCategoryPick(filter);
            if (selectedProduct || cartPageOpen) closeToHome();
          }}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenCart={() => setCartOpen(true)}
          onOpenWishlist={() => setWishlistOpen(true)}
          onOpenStores={() => setStoreOpen(true)}
          onOpenAccount={openAuthPage}
          isSignedIn={Boolean(user)}
        />

        <main className="flex-1">
          {cartPageOpen ? (
            <CartPage
              cart={cart}
              user={user}
              wishlistIds={wishlistIds}
              maintenance={maintenance}
              onUpdateQty={updateQty}
              onRemove={removeFromCart}
              onToggleWishlist={toggleWishlist}
              onClearCart={clearCart}
              onBack={closeToHome}
              onContinueShopping={closeToHome}
            />
          ) : selectedProduct ? (
            <ProductDetailPage
              product={selectedProduct}
              user={user}
              wishlistIds={wishlistIds}
              maintenance={maintenance}
              onToggleWishlist={toggleWishlist}
              onAddToCart={addToCart}
              onBuyNow={buyNow}
              onSelectProduct={openProductDetail}
              onBack={closeProductDetail}
              onOpenStores={() => setStoreOpen(true)}
              onOpenAccount={openAuthPage}
            />
          ) : (
            <>
              <HeroSlider />
              <CategorySection onSelectCategory={handleCategoryPick} />
              <NewArrivalsSection
                wishlistIds={wishlistIds}
                onToggleWishlist={toggleWishlist}
                onAddToCart={addToCart}
                onBuyNow={buyNow}
                onViewProduct={openProductDetail}
              />
              <SplitPromoBanners />
              <OccasionSection onSelectOccasion={(filter) => setActiveFilter(filter || 'All')} />
              <TrendingProducts
                activeFilter={activeFilter}
                onFilterChange={setActiveFilter}
                wishlistIds={wishlistIds}
                onToggleWishlist={toggleWishlist}
                onAddToCart={addToCart}
                onBuyNow={buyNow}
                onViewProduct={openProductDetail}
              />
              <HeritageBanner />
              <TrustStrip />
              <TestimonialsSection />
              <NewsletterAndStores onOpenStores={() => setStoreOpen(true)} />
            </>
          )}
        </main>

        <Footer />

        {/* Pack-into-Box & Fly-to-Bag Overlay + Boutique Toast */}
        <FlyToBagLayer animations={flyAnimations} onComplete={handleFlyComplete} />
        <AddedToBagToast
          item={toastItem}
          onClose={() => setToastItem(null)}
          onViewBag={() => {
            setToastItem(null);
            setCartOpen(true);
          }}
        />

        <SearchModal
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          onAddToCart={(p) => {
            commitToCart(p);
            setCartOpen(true);
          }}
        />
        <CartDrawer
          open={cartOpen}
          onClose={() => setCartOpen(false)}
          cart={cart}
          maintenance={maintenance}
          onUpdateQty={updateQty}
          onRemove={removeFromCart}
          onCheckout={openCartPage}
        />
        <WishlistDrawer
          open={wishlistOpen}
          onClose={() => setWishlistOpen(false)}
          wishlistIds={wishlistIds}
          onToggleWishlist={toggleWishlist}
          onAddToCart={(p) => {
            commitToCart(p);
            setWishlistOpen(false);
            setCartOpen(true);
          }}
        />
        <StoreModal
          open={storeOpen}
          onClose={() => setStoreOpen(false)}
          pincode={pincode}
          onSavePincode={setPincode}
        />
        <AccountModal
          open={accountOpen}
          onClose={() => setAccountOpen(false)}
          user={user}
          onAuthSuccess={handleAuthSuccess}
          onLogout={handleLogout}
          onOpenWishlist={() => setWishlistOpen(true)}
          onOpenCart={openCartPage}
        />
      </div>
    </MotionConfig>
  );
}
