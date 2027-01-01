import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Heart,
  ShoppingBag,
  Zap,
  Star,
  Ruler,
  Truck,
  RefreshCw,
  ShieldCheck,
  Headphones,
  Check,
  CheckCircle2,
  Share2,
  MapPin,
  X,
  Plus,
  Minus,
  MessageCircle,
  Lock,
} from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { JharokhaProductCard } from './TrendingProducts';
import { orikiApi } from '../lib/api';

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

const SIZE_CHART = [
  { size: 'XS', bust: '32"', waist: '26"', hip: '35"', length: '42"' },
  { size: 'S', bust: '34"', waist: '28"', hip: '37"', length: '42"' },
  { size: 'M', bust: '36"', waist: '30"', hip: '39"', length: '43"' },
  { size: 'L', bust: '38"', waist: '32"', hip: '41"', length: '43"' },
  { size: 'XL', bust: '40"', waist: '34"', hip: '43"', length: '44"' },
  { size: 'XXL', bust: '42"', waist: '36"', hip: '45"', length: '44"' },
];

const DETAIL_TABS = [
  { id: 'description', label: 'Description' },
  { id: 'size', label: 'Size & Fit' },
  { id: 'care', label: 'Material & Care' },
  { id: 'reviews', label: 'Reviews' },
];

const PRODUCT_REVIEWS = [
  {
    name: 'Ananya Deshmukh',
    city: 'Mumbai',
    text: 'The embroidery and fabric fall look even richer in person. Perfectly tailored and packed in a beautiful keepsake box.',
    rating: 5,
  },
  {
    name: 'Meera Krishnan',
    city: 'Bengaluru',
    text: 'Worth every rupee. Breathable lining, true-to-size fit, and delivery arrived two days earlier than promised.',
    rating: 5,
  },
  {
    name: 'Kavya Malhotra',
    city: 'New Delhi',
    text: 'Received endless compliments at our reception. The antique zari work shines effortlessly under evening lights.',
    rating: 5,
  },
];

const COLOR_NAMES = {
  '#58131A': 'Royal Maroon',
  '#5C1620': 'Velvet Crimson',
  '#243B2E': 'Forest Emerald',
  '#184031': 'Heritage Emerald',
  '#164430': 'Deep Mehendi',
  '#3F5D3A': 'Olive Sage',
  '#C89B54': 'Antique Gold',
  '#8A241E': 'Rust Crimson',
  '#6D1A2B': 'Wine Plum',
  '#EFE3CD': 'Champagne Ivory',
  '#D9B9A6': 'Dusty Rose',
  '#4A1219': 'Deep Burgundy',
  '#471626': 'Mulberry Wine',
  '#21191C': 'Obsidian Plum',
  '#B69560': 'Burnished Gold',
  '#747B63': 'Sage Olive',
  '#E8D6BC': 'Warm Sand',
  '#8B4F43': 'Terracotta',
  '#D69A2B': 'Marigold',
  '#E9C46A': 'Haldi Yellow',
  '#F3E4C9': 'Soft Cream',
  '#D7C3A1': 'Champagne',
  '#F4ECE1': 'Pearl Ivory',
  '#5D3338': 'Rosewood',
  '#4B1D36': 'Royal Plum',
  '#140B09': 'Espresso Noir',
};

export default function ProductDetailPage({
  product,
  user,
  wishlistIds,
  maintenance,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
  onSelectProduct,
  onBack,
  onOpenStores,
  onOpenAccount,
}) {
  const gallery = [
    { src: product.image, pos: product.imagePosition || '50% 18%', label: 'Full Look' },
    { src: product.image, pos: '50% 14%', label: 'Close-Up', zoom: true },
    { src: '/images/banner-heritage.jpg', pos: '76% 24%', label: 'Zari Craft' },
    { src: '/images/cat-bridal.jpg', pos: '50% 18%', label: 'Styling View' },
  ];

  const [activeImg, setActiveImg] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState('M');
  const [qty, setQty] = useState(1);
  const [pinInput, setPinInput] = useState('');
  const [pinResult, setPinResult] = useState(null);
  const [activeTab, setActiveTab] = useState('description');
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [addedId, setAddedId] = useState(null);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 30 });
  const [isZooming, setIsZooming] = useState(false);

  // Live product reviews + login-gated review form state
  const [reviewsList, setReviewsList] = useState(PRODUCT_REVIEWS);
  const [revRating, setRevRating] = useState(5);
  const [revCity, setRevCity] = useState('');
  const [revText, setRevText] = useState('');
  const [revSubmitting, setRevSubmitting] = useState(false);
  const [revMsg, setRevMsg] = useState(null);

  useEffect(() => {
    setActiveImg(0);
    setSelectedColor(product.colors[0]);
    setSelectedSize('M');
    setQty(1);
    setPinResult(null);
    setActiveTab('description');
    setRevMsg(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Load real MySQL reviews for this product
    orikiApi
      .getReviews({ product_id: product.id })
      .then((res) => {
        const dbReviews = (res?.data || []).map((r) => ({
          name: r.author_name,
          city: r.location || 'Verified Buyer',
          text: r.quote,
          rating: r.rating,
        }));
        setReviewsList([...dbReviews, ...PRODUCT_REVIEWS]);
      })
      .catch(() => setReviewsList(PRODUCT_REVIEWS));
  }, [product]);

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!user || revText.trim().length < 10) {
      setRevMsg({ ok: false, text: 'Please write at least 10 characters for your review.' });
      return;
    }
    setRevSubmitting(true);
    setRevMsg(null);
    try {
      await orikiApi.submitReview({
        product_id: product.id,
        author_name: user.name,
        location: revCity.trim() || 'India',
        rating: revRating,
        quote: revText.trim(),
      });
      setReviewsList((prev) => [
        {
          name: user.name,
          city: revCity.trim() || 'India',
          text: revText.trim(),
          rating: revRating,
        },
        ...prev,
      ]);
      setRevText('');
      setRevCity('');
      setRevRating(5);
      setRevMsg({ ok: true, text: 'Thank you! Your review has been published.' });
    } catch (err) {
      setRevMsg({ ok: false, text: err.message || 'Could not submit review. Please sign in again.' });
    } finally {
      setRevSubmitting(false);
    }
  };

  const unitPrice = product.price;
  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );
  const wishlisted = wishlistIds.includes(product.id);
  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 5);

  const handleCheckPin = (e) => {
    e.preventDefault();
    if (pinInput.trim().length !== 6) {
      setPinResult({ ok: false, msg: 'Please enter a valid 6-digit pincode.' });
      return;
    }
    setPinResult({
      ok: true,
      msg: `Delivering to ${pinInput} · Dispatch in 48 hrs · Free insured shipping & COD available.`,
    });
  };

  const handleAddMain = () => {
    const imgEl = document.getElementById('pdp-main-image');
    const imageRect = imgEl ? imgEl.getBoundingClientRect() : null;
    onAddToCart({ ...product, price: unitPrice, size: selectedSize, qty }, imageRect);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1600);
  };

  const handleBuyMain = () => {
    onBuyNow({ ...product, price: unitPrice, size: selectedSize, qty });
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleMouseZoom = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  };

  const activePhoto = gallery[activeImg];

  return (
    <div className="bg-[#FAF7F2] min-h-screen pt-[78px] sm:pt-[90px]">
      {/* Solid dark strip behind fixed transparent header */}
      <div className="fixed top-0 inset-x-0 h-[78px] sm:h-[88px] bg-[#190A08] border-b border-[#C89B54]/25 z-30 pointer-events-none" />

      {/* Clean Minimal Breadcrumb Bar (Share moved below buttons!) */}
      <div className="bg-white border-b border-[#ECE4DA]">
        <div className="max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 h-11 flex items-center text-[12px]">
          <div className="flex items-center gap-2 text-[#7A665E] min-w-0">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-[#4E0F1B] font-semibold hover:text-[#7A1D2E] cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
            <span className="text-[#D4C5B2]">/</span>
            <button
              type="button"
              onClick={onBack}
              className="hover:text-[#4E0F1B] cursor-pointer hidden sm:inline"
            >
              Home
            </button>
            <span className="text-[#D4C5B2] hidden sm:inline">/</span>
            <span className="hidden sm:inline">{product.category}</span>
            <span className="text-[#D4C5B2] hidden sm:inline">/</span>
            <span className="text-[#1E1311] font-medium truncate">{product.name}</span>
          </div>
        </div>
      </div>

      {/* Main Product Showcase Card */}
      <section className="max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 pt-8 sm:pt-10 pb-8">
        <div className="bg-white rounded-2xl border border-[#ECE4DA] shadow-[0_10px_34px_rgba(32,16,12,0.04)] p-5 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 xl:gap-14 items-start">
            {/* LEFT: Clean Gallery (6 cols) */}
            <div className="lg:col-span-6 flex flex-col-reverse sm:flex-row gap-4">
              {/* Vertical Thumbnails (hover switches main image!) */}
              <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-visible no-scrollbar sm:w-[88px] shrink-0">
                {gallery.map((g, idx) => (
                  <button
                    key={g.label}
                    type="button"
                    onMouseEnter={() => setActiveImg(idx)}
                    onClick={() => setActiveImg(idx)}
                    className={`relative w-[72px] sm:w-full aspect-[3/4] rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                      activeImg === idx
                        ? 'border-[#C89B54] shadow-[0_6px_14px_rgba(200,155,84,0.28)]'
                        : 'border-[#ECE2D4] opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={g.src}
                      alt={g.label}
                      style={{ objectPosition: g.pos }}
                      className={`w-full h-full object-cover ${g.zoom ? 'scale-150' : ''}`}
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#160A08]/80 to-transparent py-1 text-[8px] font-medium tracking-[0.1em] uppercase text-[#F5E7CE] text-center">
                      {g.label}
                    </span>
                  </button>
                ))}
              </div>

              {/* Main Portrait Image with Cursor Hover Zoom */}
              <div
                onMouseEnter={() => setIsZooming(true)}
                onMouseLeave={() => setIsZooming(false)}
                onMouseMove={handleMouseZoom}
                className="relative flex-1 aspect-[3/4] max-h-[650px] rounded-2xl overflow-hidden bg-[#F2EAE0] cursor-zoom-in"
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    id="pdp-main-image"
                    key={`${product.id}-${activeImg}`}
                    src={activePhoto.src}
                    alt={product.name}
                    initial={{ opacity: 0.45 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0.45 }}
                    transition={{ duration: 0.22 }}
                    style={{
                      objectPosition: activePhoto.pos,
                      transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                      transform: isZooming
                        ? 'scale(1.65)'
                        : activePhoto.zoom
                          ? 'scale(1.42)'
                          : 'scale(1)',
                    }}
                    className="w-full h-full object-cover transition-transform duration-200 ease-out"
                  />
                </AnimatePresence>

                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#4E0F1B] text-[#FAF2E6] text-[10px] font-semibold tracking-[0.12em] uppercase">
                  {product.badge} · -{discount}%
                </span>

                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                  className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-all cursor-pointer ${
                    wishlisted
                      ? 'bg-[#4E0F1B] text-[#F5E7CE]'
                      : 'bg-white/95 text-[#4E0F1B] hover:bg-[#4E0F1B] hover:text-[#F5E7CE]'
                  }`}
                >
                  <Heart className={`w-4.5 h-4.5 ${wishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>

            {/* RIGHT: Refined Flagship Couture Purchase Column */}
            <div className="lg:col-span-6 space-y-6 pt-1">
              {/* Eyebrow + Rating Pill (always clean single line!) */}
              <div className="flex items-center justify-between gap-2 min-w-0">
                <div className="inline-flex items-center gap-2 min-w-0">
                  <span className="w-4 sm:w-5 h-[1px] bg-[#C89B54] shrink-0" />
                  <span className="text-[9.5px] sm:text-[10.5px] font-semibold tracking-[0.16em] sm:tracking-[0.24em] uppercase text-[#9A7440] truncate">
                    {product.category} · {product.fabric.split('·')[0].trim()}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('reviews');
                    document.getElementById('pdp-tabs')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FAF6F0] border border-[#EAE0D2] text-[11.5px] sm:text-[12px] text-[#4B3934] hover:border-[#C89B54] transition-colors cursor-pointer shrink-0"
                >
                  <Star className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-[#C89B54] text-[#C89B54]" />
                  <span className="font-semibold text-[#1C0E0B]">{product.rating.toFixed(1)}</span>
                  <span className="text-[#8E7A71]">({product.reviews})</span>
                </button>
              </div>

              {/* Title + Subtitle */}
              <div>
                <h1 className="font-serif text-[30px] sm:text-[44px] xl:text-[48px] font-medium text-[#1C0E0B] leading-[1.08] tracking-[-0.01em]">
                  {product.name}
                </h1>
                <p className="text-[13.5px] sm:text-[14px] text-[#7A665E] mt-1.5">{product.fabric}</p>
              </div>

              {/* Crisp Aligned Lining Price Block (clean straight numerals!) */}
              <div className="pb-5 border-b border-[#EFE6DA]">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-sans text-[30px] sm:text-[32px] font-bold tracking-[-0.02em] text-[#4E0F1B] leading-none tabular-nums">
                    ₹{unitPrice.toLocaleString('en-IN')}
                  </span>
                  <span className="font-sans text-[16px] text-[#9A877E] line-through tabular-nums">
                    ₹{product.originalPrice.toLocaleString('en-IN')}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[#4E0F1B] text-[#FAF1E4] text-[10px] font-semibold tracking-[0.08em] uppercase">
                    {discount}% Off
                  </span>
                </div>
                <p className="text-[12px] text-[#8E7A71] mt-2">
                  Inclusive of all taxes · Complimentary breathable muslin storage bag
                </p>
              </div>

              {/* Color Swatches */}
              <div>
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#5C4942] mb-2.5">
                  Color —{' '}
                  <span className="text-[#1C0E0B] font-medium normal-case tracking-normal">
                    {COLOR_NAMES[selectedColor] || 'Signature Shade'}
                  </span>
                </p>
                <div className="flex items-center gap-3">
                  {product.colors.map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      onClick={() => setSelectedColor(hex)}
                      aria-label={COLOR_NAMES[hex] || hex}
                      className={`w-7 h-7 rounded-full transition-all cursor-pointer ${
                        selectedColor === hex
                          ? 'ring-2 ring-[#C89B54] ring-offset-2 ring-offset-white scale-110'
                          : 'border border-[#D1C2B0] hover:scale-105'
                      }`}
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </div>

              {/* Rounded Luxury Size Pills */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#5C4942]">
                    Select Size — <span className="text-[#4E0F1B]">{selectedSize}</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => setSizeGuideOpen(true)}
                    className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[#4E0F1B] border-b border-[#C89B54] pb-0.5 cursor-pointer hover:text-[#7A1D2E]"
                  >
                    <Ruler className="w-3.5 h-3.5 text-[#C89B54]" />
                    <span>Size Guide</span>
                  </button>
                </div>
                <div className="grid grid-cols-3 sm:flex sm:flex-wrap gap-2">
                  {SIZES.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className={`sm:min-w-[54px] px-4 py-2.5 sm:py-2 rounded-full text-[12px] font-semibold tracking-[0.06em] transition-all cursor-pointer border ${
                        selectedSize === sz
                          ? 'bg-[#4E0F1B] border-[#4E0F1B] text-[#FAF1E4] shadow-sm'
                          : 'bg-white border-[#E0D2C0] text-[#2C1D19] hover:border-[#C89B54]'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity + Dual Action Buttons (replaced by Under Maintenance when active) */}
              {maintenance?.enabled ? (
                <div className="pt-1 space-y-3">
                  <div className="w-full h-[52px] rounded-full bg-[#F5ECDE] border border-[#D8B880] text-[#4E0F1B] text-[12px] font-bold tracking-[0.14em] uppercase flex items-center justify-center gap-2 select-none">
                    <Lock className="w-4 h-4 text-[#9A7440]" />
                    <span>Under Maintenance · Ordering Paused</span>
                  </div>
                  <div className="rounded-xl bg-[#FDF6EB] border border-[#E6CFA5] px-4 py-3 text-[12.5px] text-[#5C4942] leading-relaxed">
                    {maintenance.message || 'Website is under maintenance. You can still browse and save items to your wishlist.'}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-[112px_1fr] sm:flex sm:flex-row gap-3 pt-1">
                  <div className="inline-flex items-center justify-between border border-[#DFD2C0] bg-[#FAF7F2] rounded-full px-1.5 h-[50px] sm:w-[116px] shrink-0">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="p-2 hover:text-[#4E0F1B] cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-sm font-semibold text-[#1C0E0B] tabular-nums">{qty}</span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 1)}
                      aria-label="Increase quantity"
                      className="p-2 hover:text-[#4E0F1B] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddMain}
                    className={`h-[50px] sm:flex-1 rounded-full text-[11.5px] font-semibold tracking-[0.14em] sm:tracking-[0.16em] uppercase flex items-center justify-center gap-2 transition-all cursor-pointer shadow-[0_8px_20px_rgba(78,15,27,0.2)] whitespace-nowrap ${
                      addedId === product.id
                        ? 'bg-[#1D4A34] text-white'
                        : 'bg-[#4E0F1B] text-[#FAF1E4] hover:bg-[#661626]'
                    }`}
                  >
                    {addedId === product.id ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Added to Bag</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4 text-[#E8C98F]" />
                        <span>Add to Bag</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleBuyMain}
                    className="col-span-2 h-[50px] sm:flex-1 rounded-full bg-gradient-to-r from-[#E4B85B] via-[#F3D792] to-[#E0B152] text-[#1D090B] text-[11.5px] font-bold tracking-[0.16em] uppercase flex items-center justify-center gap-2 hover:brightness-105 transition-all cursor-pointer shadow-[0_8px_20px_rgba(200,155,84,0.28)] whitespace-nowrap"
                  >
                    <Zap className="w-4 h-4 fill-current" />
                    <span>Buy Now</span>
                  </button>
                </div>
              )}

              {/* Clean Full-Width Pincode Delivery Bar */}
              <div>
                <form
                  onSubmit={handleCheckPin}
                  className="flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full bg-[#FAF7F2] border border-[#E5DACB] w-full"
                >
                  <MapPin className="w-4 h-4 text-[#C89B54] shrink-0" />
                  <input
                    type="text"
                    maxLength={6}
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value.replace(/\D/g, ''))}
                    placeholder="Enter 6-digit pincode"
                    className="flex-1 min-w-0 bg-transparent text-[13px] text-[#1C0E0B] placeholder:text-[#9A877E] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-full bg-[#1C0E0B] text-[#F5E7CE] text-[10.5px] font-semibold tracking-[0.12em] uppercase hover:bg-[#4E0F1B] transition-colors cursor-pointer shrink-0"
                  >
                    Check
                  </button>
                </form>
                {pinResult && (
                  <p
                    className={`mt-2 text-[12px] pl-3 ${
                      pinResult.ok ? 'text-[#1D5A3B]' : 'text-[#8B1D2C]'
                    }`}
                  >
                    {pinResult.msg}
                  </p>
                )}
              </div>

              {/* Secondary Utility Row BELOW Buttons: Wishlist · Share · Ask Stylist */}
              <div className="pt-4 border-t border-[#EFE6DA] flex flex-wrap items-center gap-6 text-[12px] font-medium text-[#5C4942]">
                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  className="inline-flex items-center gap-2 hover:text-[#4E0F1B] transition-colors cursor-pointer"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      wishlisted ? 'fill-[#4E0F1B] text-[#4E0F1B]' : 'text-[#9A7440]'
                    }`}
                  />
                  <span>{wishlisted ? 'Saved to Wishlist' : 'Save to Wishlist'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-2 hover:text-[#4E0F1B] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-[#1D4A34]" />
                  ) : (
                    <Share2 className="w-4 h-4 text-[#9A7440]" />
                  )}
                  <span>{copied ? 'Link Copied!' : 'Share Product'}</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenStores}
                  className="inline-flex items-center gap-2 hover:text-[#4E0F1B] transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-[#9A7440]" />
                  <span>Ask a Stylist</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* FULL-WIDTH TRUST STRIP CARD — Symmetrical Centered 2×2 on Mobile, 4-Col Bar on Desktop */}
        <div className="mt-6 rounded-2xl bg-gradient-to-b from-[#FAF4EB] to-[#F3EADF] border border-[#E2D0B6] px-2 sm:px-8 lg:px-10 py-2 sm:py-6">
          <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-0 lg:divide-x lg:divide-[#DDD0BC]">
            {/* Mobile Center Gold Diamond Accent */}
            <span
              aria-hidden="true"
              className="lg:hidden pointer-events-none w-2 h-2 rotate-45 bg-[#F6EEE2] border border-[#C89B54]/75 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
            />
            {[
              { Icon: Truck, title: 'Free shipping', desc: 'On orders above ₹4,999' },
              { Icon: RefreshCw, title: 'Easy returns', desc: '7-day exchange policy' },
              { Icon: ShieldCheck, title: 'Secure payment', desc: '100% encrypted checkout' },
              { Icon: Headphones, title: 'Bridal concierge', desc: 'Private video styling help', action: onOpenStores },
            ].map(({ Icon, title, desc, action }, i) => (
              <button
                key={title}
                type="button"
                onClick={action}
                className={`flex flex-col items-center text-center lg:items-start lg:text-left px-3 py-4 sm:py-3 lg:py-0 ${
                  i % 2 === 1 ? 'border-l border-[#DFCEB5] lg:border-l-0' : ''
                } ${i >= 2 ? 'border-t border-[#DFCEB5] lg:border-t-0' : ''} ${
                  i > 0 ? 'lg:pl-8' : ''
                } lg:pr-6 ${action ? 'cursor-pointer group' : 'cursor-default'}`}
              >
                <Icon className="w-5 h-5 text-[#4E0F1B] mb-2" strokeWidth={1.65} />
                <p className="text-[13px] sm:text-[14px] font-semibold text-[#1E1311] group-hover:text-[#4E0F1B] transition-colors leading-tight">
                  {title}
                </p>
                <p className="text-[11px] sm:text-[12.5px] text-[#76625A] mt-0.5 leading-snug">{desc}</p>
              </button>
            ))}
          </div>
        </div>

        {/* FULL-WIDTH CLEAN TABBED DETAILS CARD (Exact Match to Reference 3!) */}
        <div
          id="pdp-tabs"
          className="mt-6 bg-white rounded-2xl border border-[#ECE4DA] shadow-[0_8px_28px_rgba(32,16,12,0.04)] overflow-hidden"
        >
          {/* Tab Header Strip — All 4 Tabs Visible on Mobile, Spacious on Desktop */}
          <div className="px-2 sm:px-10 border-b border-[#ECE4DA] grid grid-cols-4 sm:flex sm:items-center sm:gap-10">
            {DETAIL_TABS.map((tab) => {
              const active = activeTab === tab.id;
              const shortLabel =
                tab.id === 'description'
                  ? 'Details'
                  : tab.id === 'size'
                    ? 'Size & Fit'
                    : tab.id === 'care'
                      ? 'Care'
                      : 'Reviews';
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative py-4 sm:py-5 text-center sm:text-left text-[10.5px] sm:text-[12px] font-semibold tracking-[0.08em] sm:tracking-[0.16em] uppercase whitespace-nowrap transition-colors cursor-pointer outline-none focus:outline-none ${
                    active ? 'text-[#4E0F1B]' : 'text-[#8C7A71] hover:text-[#1C0E0B]'
                  }`}
                >
                  <span className="sm:hidden">{shortLabel}</span>
                  <span className="hidden sm:inline">{tab.label}</span>
                  {active && (
                    <motion.span
                      layoutId="pdp-detail-tab-bar"
                      className="absolute left-2 right-2 sm:left-0 sm:right-0 bottom-0 h-[2.5px] bg-[#4E0F1B]"
                      transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Tab Body: 2-Column Content + Right Guarantee Card */}
          <div className="p-5 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-start">
            {/* Left Content Area */}
            <div className="lg:col-span-7 xl:col-span-8">
              <AnimatePresence mode="wait">
                {activeTab === 'description' && (
                  <motion.div
                    key="desc"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-5"
                  >
                    <p className="text-[15px] text-[#4C3A34] leading-[1.78]">
                      <strong>{product.name}</strong> — crafted in {product.fabric}. Designed for
                      unforgettable Indian wedding ceremonies and festive evenings, this heirloom
                      silhouette combines rich traditional handwork with graceful modern drape and
                      effortless comfort throughout every celebration.
                    </p>
                    <ul className="space-y-2.5 text-[14.5px] text-[#5B4740]">
                      <li className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C89B54] mt-2 shrink-0" />
                        <span>Designed for all-day comfort with breathable pure silk lining</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C89B54] mt-2 shrink-0" />
                        <span>Hand-finished antique zari detailing with coordinated dupatta</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C89B54] mt-2 shrink-0" />
                        <span>Model wears size M; see Size Guide for exact body measurements</span>
                      </li>
                    </ul>
                  </motion.div>
                )}

                {activeTab === 'size' && (
                  <motion.div
                    key="size"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                    className="overflow-x-auto"
                  >
                    <table className="w-full text-sm border-collapse">
                      <thead>
                        <tr className="border-b border-[#DFD2C0] text-[#4E0F1B] text-[11px] uppercase tracking-[0.14em]">
                          <th className="py-3 text-left">Size</th>
                          <th className="py-3 text-left">Bust</th>
                          <th className="py-3 text-left">Waist</th>
                          <th className="py-3 text-left">Hip</th>
                          <th className="py-3 text-left">Length</th>
                        </tr>
                      </thead>
                      <tbody>
                        {SIZE_CHART.map((row) => (
                          <tr key={row.size} className="border-b border-[#EFE6DA] text-[#3B2A25]">
                            <td className="py-3 font-semibold">{row.size}</td>
                            <td className="py-3">{row.bust}</td>
                            <td className="py-3">{row.waist}</td>
                            <td className="py-3">{row.hip}</td>
                            <td className="py-3">{row.length}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </motion.div>
                )}

                {activeTab === 'care' && (
                  <motion.div
                    key="care"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-4 text-[14.5px] text-[#5B4740] leading-relaxed"
                  >
                    <p>
                      <strong className="text-[#1C0E0B]">Fabric Composition:</strong>{' '}
                      {product.fabric}
                    </p>
                    <ul className="space-y-2.5">
                      <li className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C89B54] mt-2 shrink-0" />
                        <span>Professional dry clean only to protect handwork and zari weave.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C89B54] mt-2 shrink-0" />
                        <span>Store folded inside the complimentary breathable muslin bag.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C89B54] mt-2 shrink-0" />
                        <span>Avoid direct perfume spray and prolonged harsh sunlight.</span>
                      </li>
                    </ul>
                  </motion.div>
                )}

                {activeTab === 'reviews' && (
                  <motion.div
                    key="reviews"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-6"
                  >
                    {/* Login-Gated Write a Review Box */}
                    {user ? (
                      <form
                        onSubmit={handleSubmitReview}
                        className="rounded-2xl bg-[#FCF9F4] border border-[#E4D3BA] p-5 space-y-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <h3 className="font-serif text-[22px] font-semibold text-[#4E0F1B] leading-none">
                              Write a Review
                            </h3>
                            <p className="text-[12px] text-[#7A665E] mt-1">
                              Posting as <strong className="text-[#4E0F1B]">{user.name}</strong>
                            </p>
                          </div>

                          {/* Interactive Star Selector */}
                          <div className="flex items-center gap-1" role="group" aria-label="Select rating">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button
                                key={star}
                                type="button"
                                onClick={() => setRevRating(star)}
                                aria-label={`Rate ${star} stars`}
                                className="p-0.5 cursor-pointer transition-transform hover:scale-110"
                              >
                                <Star
                                  className={`w-5 h-5 ${
                                    star <= revRating
                                      ? 'fill-[#C89B54] text-[#C89B54]'
                                      : 'text-[#D6C5AF]'
                                  }`}
                                />
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <input
                            type="text"
                            value={revCity}
                            onChange={(e) => setRevCity(e.target.value)}
                            placeholder="Your city (e.g. Jaipur)"
                            className="h-10 px-3.5 rounded-xl bg-white border border-[#DFCEB5] text-[13px] focus:outline-none focus:border-[#4E0F1B]"
                          />
                          <input
                            type="text"
                            required
                            minLength={10}
                            value={revText}
                            onChange={(e) => setRevText(e.target.value)}
                            placeholder="Share your experience with fabric, fit & look..."
                            className="sm:col-span-2 h-10 px-3.5 rounded-xl bg-white border border-[#DFCEB5] text-[13px] focus:outline-none focus:border-[#4E0F1B]"
                          />
                        </div>

                        {revMsg && (
                          <p className={`text-[12.5px] font-medium ${revMsg.ok ? 'text-[#065F46]' : 'text-[#991B1B]'}`}>
                            {revMsg.text}
                          </p>
                        )}

                        <button
                          type="submit"
                          disabled={revSubmitting}
                          className="px-6 py-2.5 rounded-full bg-[#4E0F1B] text-[#FAF1E4] text-[11px] font-semibold tracking-[0.14em] uppercase hover:bg-[#661626] disabled:opacity-60 transition-colors cursor-pointer"
                        >
                          {revSubmitting ? 'Publishing...' : 'Submit Review'}
                        </button>
                      </form>
                    ) : (
                      <div className="rounded-2xl bg-[#FCF9F4] border border-dashed border-[#D9BE95] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-start gap-3">
                          <span className="w-9 h-9 rounded-full bg-[#FAF1DF] border border-[#DFC493] flex items-center justify-center shrink-0">
                            <Lock className="w-4 h-4 text-[#4E0F1B]" />
                          </span>
                          <div>
                            <p className="font-serif text-[20px] font-semibold text-[#4E0F1B] leading-tight">
                              Sign in to write a review
                            </p>
                            <p className="text-[12.5px] text-[#7A665E]">
                              Only logged-in Oriki members can share verified product reviews.
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={onOpenAccount}
                          className="shrink-0 px-6 py-2.5 rounded-full bg-[#4E0F1B] text-[#FAF1E4] text-[11px] font-semibold tracking-[0.14em] uppercase hover:bg-[#661626] transition-colors cursor-pointer"
                        >
                          Sign In to Review
                        </button>
                      </div>
                    )}

                    {/* Published Reviews List */}
                    <div className="space-y-4">
                      {reviewsList.map((r, idx) => (
                        <div key={`${r.name}-${idx}`} className="pb-4 border-b border-[#EFE6DA] last:border-0">
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <div className="flex items-center gap-2">
                              <span className="font-serif text-[19px] font-semibold text-[#4E0F1B]">
                                {r.name}
                              </span>
                              <span className="text-[11.5px] text-[#8E7A71]">· {r.city}</span>
                            </div>
                            <div className="flex items-center gap-0.5">
                              {Array.from({ length: r.rating }).map((_, i) => (
                                <Star key={i} className="w-3.5 h-3.5 fill-[#C89B54] text-[#C89B54]" />
                              ))}
                            </div>
                          </div>
                          <p className="text-[13.5px] text-[#5B4740] leading-relaxed">{r.text}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right Floating Guarantee Card (Matches Uploaded Reference 3!) */}
            <div className="lg:col-span-5 xl:col-span-4 rounded-2xl bg-[#FCF9F4] border border-[#E7DCCB] p-6 sm:p-7 space-y-5 shadow-[0_8px_22px_rgba(62,32,16,0.04)]">
              {[
                {
                  title: '100% Original Products',
                  desc: 'Authentic handcrafted weaves from verified karigars.',
                },
                {
                  title: '7 Days Easy Returns',
                  desc: 'Hassle-free exchange on eligible items.',
                },
                {
                  title: 'Secure Payments',
                  desc: 'Encrypted checkout with UPI, Cards & COD.',
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-3.5">
                  <CheckCircle2
                    className="w-5 h-5 text-[#4E0F1B] shrink-0 mt-0.5"
                    strokeWidth={1.7}
                  />
                  <div>
                    <p className="text-[14px] font-semibold text-[#1E1311]">{item.title}</p>
                    <p className="text-[12.5px] text-[#7A665E] mt-0.5 leading-snug">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Products — You May Also Love */}
      <section className="py-14 sm:py-20 bg-white border-t border-[#ECE2D4] mt-6">
        <div className="max-w-[1800px] mx-auto px-5 sm:px-8 lg:px-14">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 mb-2">
              <span className="w-7 h-[1px] bg-[#C89B54]" />
              <p className="text-[10.5px] font-medium tracking-[0.32em] uppercase text-[#9A7440]">
                Complete Your Trousseau
              </p>
              <span className="w-7 h-[1px] bg-[#C89B54]" />
            </div>
            <h2 className="font-serif text-[38px] sm:text-[50px] font-normal text-[#1C0E0B] leading-none">
              You May Also <span className="italic text-[#4E0F1B]">Love</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-8 sm:gap-y-10 sm:gap-x-6 xl:gap-x-7 justify-items-center max-w-[1320px] mx-auto">
            {related.map((item, idx) => (
              <JharokhaProductCard
                key={`rel-${item.id}`}
                product={item}
                index={idx}
                wishlisted={wishlistIds.includes(item.id)}
                justAdded={addedId === item.id}
                onToggleWishlist={onToggleWishlist}
                onAdd={(p, e) => {
                  const card = e?.currentTarget?.closest('article');
                  const svgEl = card?.querySelector('svg');
                  onAddToCart(p, svgEl ? svgEl.getBoundingClientRect() : null);
                  setAddedId(p.id);
                  setTimeout(() => setAddedId(null), 1600);
                }}
                onBuyNow={onBuyNow}
                onViewProduct={onSelectProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Size Guide Modal */}
      <AnimatePresence>
        {sizeGuideOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSizeGuideOpen(false)}
              className="fixed inset-0 z-50 bg-[#140907]/65 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-[92%] max-w-[520px] rounded-2xl bg-[#FCF9F4] border border-[#DFBD80]/60 p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between mb-5">
                <div>
                  <p className="text-[10px] tracking-[0.24em] uppercase text-[#9A7440]">
                    Oriki Measurements
                  </p>
                  <h3 className="font-serif text-3xl text-[#1C0E0B] mt-0.5">
                    Size Guide (Inches)
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(false)}
                  className="p-1.5 cursor-pointer"
                  aria-label="Close size guide"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-[#D8CBB8] text-[#4E0F1B] text-[11px] uppercase tracking-[0.14em]">
                      <th className="py-2.5 text-left">Size</th>
                      <th className="py-2.5 text-left">Bust</th>
                      <th className="py-2.5 text-left">Waist</th>
                      <th className="py-2.5 text-left">Hip</th>
                      <th className="py-2.5 text-left">Length</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SIZE_CHART.map((row) => (
                      <tr key={row.size} className="border-b border-[#EAE0D2] text-[#2C1D19]">
                        <td className="py-2.5 font-semibold">{row.size}</td>
                        <td className="py-2.5">{row.bust}</td>
                        <td className="py-2.5">{row.waist}</td>
                        <td className="py-2.5">{row.hip}</td>
                        <td className="py-2.5">{row.length}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-[12px] text-[#6B5852]">
                Between two sizes? We recommend sizing up for a comfortable festive drape.
              </p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
