import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  MapPin,
  Menu,
  X,
} from 'lucide-react';
import { orikiApi } from '../lib/api';

const FALLBACK_MENU_CATEGORIES = [
  { id: 'sarees', name: 'Sarees', image: '/images/cat-sarees.jpg' },
  { id: 'kurtas', name: 'Kurta Sets', image: '/images/cat-kurtas.jpg' },
  { id: 'suits', name: 'Anarkali Suits', image: '/images/cat-suits.jpg' },
  { id: 'lehengas', name: 'Lehengas', image: '/images/cat-lehengas.jpg' },
  { id: 'pure-silk-sarees', name: 'Pure Silk Sarees', image: '/images/occ-haldi.jpg' },
  { id: 'bridal', name: 'Bridal Edit', image: '/images/cat-bridal.jpg' },
  { id: 'gowns', name: 'Gowns', image: '/images/cat-gowns.jpg' },
];

const FALLBACK_MENU_OCCASIONS = [
  { id: 'haldi', name: 'Haldi', image: '/images/occ-haldi.jpg' },
  { id: 'mehendi', name: 'Mehendi', image: '/images/occ-mehendi.jpg' },
  { id: 'sangeet', name: 'Sangeet', image: '/images/occ-sangeet.jpg' },
  { id: 'reception', name: 'Reception', image: '/images/occ-reception.jpg' },
];

const API_ORIGIN = (import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api').replace(/\/api\/?$/, '');

function resolveCategoryImage(src) {
  if (!src) return '/images/cat-sarees.jpg';
  if (src.startsWith('http://') || src.startsWith('https://')) return src;
  if (src.startsWith('/uploads/')) return `${API_ORIGIN}${src}`;
  return src;
}

// Ornate symmetrical floral/lotus crest emblem matching the reference header balance
function OrikiMandalaCrest({ className = 'w-9 h-9' }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
        {/* 4 outer lotus petals */}
        <path d="M24 4 C29 10, 31 15, 24 21 C17 15, 19 10, 24 4 Z" />
        <path d="M24 44 C29 38, 31 33, 24 27 C17 33, 19 38, 24 44 Z" />
        <path d="M4 24 C10 19, 15 17, 21 24 C15 31, 10 29, 4 24 Z" />
        <path d="M44 24 C38 19, 33 17, 27 24 C33 31, 38 29, 44 24 Z" />
        {/* 4 diagonal floral petals */}
        <path d="M10 10 C17 11, 20 14, 21 21 C14 20, 11 17, 10 10 Z" />
        <path d="M38 10 C31 11, 28 14, 27 21 C34 20, 37 17, 38 10 Z" />
        <path d="M10 38 C17 37, 20 34, 21 27 C14 28, 11 31, 10 38 Z" />
        <path d="M38 38 C31 37, 28 34, 27 27 C34 28, 37 31, 38 38 Z" />
        {/* Center diamond jewel */}
        <circle cx="24" cy="24" r="3" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}

export default function Header({
  cartCount,
  wishlistCount,
  pincode,
  cartButtonRef,
  bagPulseKey,
  forceSolid = false,
  onLogoClick,
  onSelectCategory,
  onOpenSearch,
  onOpenCart,
  onOpenWishlist,
  onOpenStores,
  onOpenAccount,
  isSignedIn = false,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuCategories, setMenuCategories] = useState(FALLBACK_MENU_CATEGORIES);
  const [menuOccasions, setMenuOccasions] = useState(FALLBACK_MENU_OCCASIONS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 56);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    orikiApi
      .getCategories()
      .then((res) => {
        const rows = Array.isArray(res?.data) ? res.data : [];
        if (rows.length === 0) return;
        setMenuCategories(
          rows.map((c, idx) => ({
            id: c.id ?? c.slug ?? idx,
            name: c.name,
            image: resolveCategoryImage(c.image),
          }))
        );
      })
      .catch(() => {});

    orikiApi
      .getOccasions()
      .then((res) => {
        const rows = Array.isArray(res?.data) ? res.data : [];
        if (rows.length === 0) return;
        setMenuOccasions(
          rows.map((o, idx) => ({
            id: o.id ?? o.slug ?? idx,
            name: o.name,
            image: resolveCategoryImage(o.image),
          }))
        );
      })
      .catch(() => {});
  }, []);

  return (
    <>
      {/* Sleek Single-Row Transparent Floating Header (transitions to dark glass on scroll) */}
      <header
        className={`inset-x-0 z-40 transition-all duration-350 ${
          scrolled || forceSolid
            ? 'fixed top-0 bg-[#170A08]/95 backdrop-blur-md border-b border-[#C89B54]/25 shadow-[0_8px_32px_rgba(0,0,0,0.28)]'
            : 'absolute top-8 sm:top-9 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-[1800px] mx-auto px-3.5 sm:px-8 lg:px-14 h-[60px] sm:h-[78px] grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          {/* LEFT: MENU & SEARCH */}
          <div className="flex items-center gap-3.5 sm:gap-7">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="inline-flex items-center gap-2.5 p-1 -ml-1 text-white hover:text-[#F3DFB4] transition-colors cursor-pointer outline-none focus-visible:text-[#F3DFB4]"
            >
              <Menu className="w-[19px] h-[19px] sm:w-[21px] sm:h-[21px]" strokeWidth={1.85} />
              <span className="hidden sm:inline text-[12px] font-semibold tracking-[0.14em] uppercase">
                Menu
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search collections"
              className="inline-flex items-center gap-2.5 p-1 text-white hover:text-[#F3DFB4] transition-colors cursor-pointer outline-none focus-visible:text-[#F3DFB4]"
            >
              <Search className="w-[18px] h-[18px] sm:w-[19px] sm:h-[19px]" strokeWidth={1.85} />
              <span className="hidden sm:inline text-[12px] font-semibold tracking-[0.14em] uppercase">
                Search
              </span>
            </button>
          </div>

          {/* CENTER: Ornate Floral Crest + Wordmark Logo */}
          <div className="flex justify-center shrink-0">
            <a
              href="#"
              onClick={(e) => {
                if (onLogoClick) {
                  e.preventDefault();
                  onLogoClick();
                }
              }}
              className="group inline-flex items-center gap-1.5 sm:gap-3 text-white hover:text-[#F5E4BE] transition-colors whitespace-nowrap"
              aria-label="Oriki Home"
            >
              <OrikiMandalaCrest className="w-6 h-6 sm:w-10 sm:h-10 transition-transform duration-700 group-hover:rotate-45 shrink-0" />
              <span className="font-serif text-[25px] sm:text-[40px] font-semibold tracking-[0.05em] sm:tracking-[0.06em] leading-none">
                oriki
              </span>
            </a>
          </div>

          {/* RIGHT: Wishlist · Bag · Account */}
          <div className="flex items-center justify-end gap-2 sm:gap-6">
            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label="Wishlist"
              className="relative p-1 text-white hover:text-[#F3DFB4] transition-colors cursor-pointer outline-none focus-visible:text-[#F3DFB4]"
            >
              <Heart className="w-[18px] h-[18px] sm:w-[21px] sm:h-[21px]" strokeWidth={1.7} />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-1 min-w-[14px] h-[14px] sm:min-w-[16px] sm:h-4 px-0.5 sm:px-1 rounded-full bg-[#C89B54] text-[#140B09] text-[8.5px] sm:text-[9.5px] font-bold flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            <motion.button
              ref={cartButtonRef}
              key={`bag-${bagPulseKey}`}
              initial={bagPulseKey > 0 ? { scale: 1 } : false}
              animate={bagPulseKey > 0 ? { scale: [1, 1.32, 0.92, 1.1, 1] } : { scale: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              type="button"
              onClick={onOpenCart}
              aria-label="Shopping bag"
              className="relative p-1 text-white hover:text-[#F3DFB4] transition-colors cursor-pointer outline-none focus-visible:text-[#F3DFB4]"
            >
              {bagPulseKey > 0 && (
                <motion.span
                  key={`ring-${bagPulseKey}`}
                  initial={{ opacity: 0.9, scale: 0.7 }}
                  animate={{ opacity: 0, scale: 2.1 }}
                  transition={{ duration: 0.55, ease: 'easeOut' }}
                  className="absolute inset-[-4px] rounded-full border-2 border-[#EED69C] pointer-events-none"
                />
              )}
              <ShoppingBag className="w-[18px] h-[18px] sm:w-[21px] sm:h-[21px]" strokeWidth={1.7} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-1 min-w-[14px] h-[14px] sm:min-w-[16px] sm:h-4 px-0.5 sm:px-1 rounded-full bg-[#F5E4BE] text-[#1A0D0A] text-[8.5px] sm:text-[9.5px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </motion.button>

            <button
              type="button"
              onClick={onOpenAccount || onOpenStores}
              aria-label="Account"
              className="relative p-1 -mr-1 text-white hover:text-[#F3DFB4] transition-colors cursor-pointer outline-none focus-visible:text-[#F3DFB4]"
            >
              <User className="w-[18px] h-[18px] sm:w-[21px] sm:h-[21px]" strokeWidth={1.7} />
              {isSignedIn && (
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#E5C175] ring-2 ring-[#170A08]" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Koskii-Style Clean White Visual Photo Grid MENU Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-50 bg-[#140907]/60 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="fixed left-0 top-0 bottom-0 z-50 w-[94%] max-w-[540px] bg-white flex flex-col shadow-2xl"
            >
              {/* Minimal Top Close Bar */}
              <div className="flex items-center justify-end px-5 pt-4 pb-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="p-2 text-[#5E524E] hover:text-[#1C0E0B] transition-colors cursor-pointer"
                >
                  <X className="w-6 h-6" strokeWidth={1.6} />
                </button>
              </div>

              {/* Live Categories + Shop by Occasion Grids */}
              <div className="flex-1 overflow-y-auto px-5 sm:px-6 pb-8 space-y-8">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-[14px] font-bold tracking-[0.14em] uppercase text-[#4B3D39]">
                      Categories
                    </h3>
                    <span className="text-[11px] font-semibold text-[#9A7440]">
                      {menuCategories.length} collections
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-3.5 gap-y-5">
                    {menuCategories.map((cat) => (
                      <a
                        key={cat.id}
                        href="#trending"
                        onClick={() => {
                          onSelectCategory?.(cat.name);
                          setMenuOpen(false);
                        }}
                        className="group flex flex-col items-center text-center"
                      >
                        <div className="w-full aspect-[3/3.65] rounded-[10px] overflow-hidden bg-[#F3ECE3] border border-[#EDE2D4]">
                          <img
                            src={cat.image}
                            alt={cat.name}
                            className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-106"
                          />
                        </div>
                        <span className="mt-2.5 text-[12px] font-semibold text-[#3D312E] leading-[1.3] group-hover:text-[#4E0F1B] transition-colors">
                          {cat.name}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Shop by Occasion */}
                <div className="pt-6 border-t border-[#EFE6DA]">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-[14px] font-bold tracking-[0.14em] uppercase text-[#4B3D39]">
                      Shop by Occasion
                    </h3>
                    <span className="text-[11px] font-semibold text-[#9A7440]">
                      {menuOccasions.length} edits
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-3 gap-y-5">
                    {menuOccasions.map((occ) => (
                      <a
                        key={occ.id}
                        href="#occasions"
                        onClick={() => setMenuOpen(false)}
                        className="group flex flex-col items-center text-center"
                      >
                        <div className="w-full aspect-[3/3.65] rounded-[10px] overflow-hidden bg-[#F3ECE3] border border-[#EDE2D4]">
                          <img
                            src={occ.image}
                            alt={occ.name}
                            className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-106"
                          />
                        </div>
                        <span className="mt-2 text-[12px] font-semibold text-[#3D312E] leading-[1.3] group-hover:text-[#4E0F1B] transition-colors">
                          {occ.name}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Subtle Sticky Bottom Utility */}
              <div className="px-5 py-3.5 bg-[#FAF6F0] border-t border-[#ECE2D4] shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenStores();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-full bg-[#4E0F1B] text-[#F5E7CE] text-[11px] font-semibold tracking-[0.14em] uppercase hover:bg-[#661626] transition-colors cursor-pointer"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#DFBD80]" />
                  <span>{pincode ? `Delivering to ${pincode}` : 'Boutique Locator & Pincode'}</span>
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
