import { useId, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Heart, ShoppingBag, Star, Check, ArrowRight, Eye } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';

const TABS = ['All', 'Sarees', 'Lehengas', 'Suits', 'Gowns'];

// Exact Mughal ogee arch TOP ONLY + clean straight vertical sides & flat bottom!
// Zero pinched side spikes, zero bottom triangle cutting off the outfit.
const ARCH_TOP_CLIP =
  'M 0 58 ' +
  'C 0 38, 16 28, 44 26 ' +
  'C 76 24, 100 18, 120 3 ' +
  'C 140 18, 164 24, 196 26 ' +
  'C 224 28, 240 38, 240 58 ' +
  'L 240 300 L 0 300 Z';

// Matching metallic gold arch stroke (left edge -> peak -> right edge)
const ARCH_TOP_STROKE =
  'M 1.6 300 L 1.6 58 ' +
  'C 1.6 39, 17 30, 44 28 ' +
  'C 76 26, 100 19, 120 5 ' +
  'C 140 19, 164 26, 196 28 ' +
  'C 223 30, 238.4 39, 238.4 58 ' +
  'L 238.4 300';

function shortTitle(name) {
  const words = name.split(' ');
  return words.length > 4
    ? `${words[0]} ${words[1]} ${words[words.length - 2]} ${words[words.length - 1]}`
    : name;
}

export function JharokhaProductCard({
  product,
  index,
  wishlisted,
  justAdded,
  onToggleWishlist,
  onAdd,
  onBuyNow,
  onViewProduct,
}) {
  const rawId = useId().replace(/:/g, '');
  const clipId = `jharokha-clip-${rawId}`;
  const gradId = `jharokha-gold-${rawId}`;
  const cardRef = useRef(null);

  // Crisp hover state + subtle parallax inside photo (zero blurry 3D text rasterization!)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { stiffness: 280, damping: 24, mass: 0.5 };
  const imgShiftX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4, 4]), springConfig);
  const imgShiftY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-4, 4]), springConfig);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.4, delay: index * 0.03 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ y: -8 }}
      className="group relative flex flex-col w-full max-w-[310px] sm:max-w-[304px] mx-auto transition-shadow duration-300"
    >
      {/* TOP: Mughal Ogee Arch Window — Pure Straight Sides & Metallic Gold Arch */}
      <div
        onClick={() => onViewProduct?.(product)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') onViewProduct?.(product);
        }}
        className="relative w-full aspect-[240/300] -mb-[1px] overflow-visible cursor-pointer outline-none"
      >
        <svg
          viewBox="0 0 240 300"
          className="w-full h-full block overflow-visible"
          role="img"
          aria-label={product.name}
        >
          <defs>
            <clipPath id={clipId}>
              <path d={ARCH_TOP_CLIP} />
            </clipPath>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88B44" />
              <stop offset="28%" stopColor="#F0D9A0" />
              <stop offset="52%" stopColor="#C4964B" />
              <stop offset="78%" stopColor="#F6E5B8" />
              <stop offset="100%" stopColor="#9B702F" />
            </linearGradient>
          </defs>

          {/* Clipped Full-Width Editorial Portrait — crisp high-res hover zoom & micro-parallax */}
          <g clipPath={`url(#${clipId})`}>
            <rect x="0" y="0" width="240" height="300" fill="#F2EAE0" />
            <motion.image
              href={product.image}
              x="-5"
              y="-5"
              width="250"
              height="310"
              preserveAspectRatio={product.imagePosition ? 'xMaxYMin slice' : 'xMidYMin slice'}
              style={{ x: imgShiftX, y: imgShiftY }}
              animate={{ scale: isHovered ? 1.05 : 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="origin-center"
            />
          </g>

          {/* Crisp Metallic Gold Mughal Arch Stroke */}
          <path
            d={ARCH_TOP_STROKE}
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="3.2"
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          {/* Fine Inner Champagne Highlight */}
          <path
            d={ARCH_TOP_STROKE}
            fill="none"
            stroke="rgba(255,248,228,0.45)"
            strokeWidth="1"
            transform="translate(120 150) scale(0.968) translate(-120 -150)"
          />
        </svg>

        {/* Subtle Bottom-Left Discount Chip (cleanly inside straight edge, arch top stays 100% pure!) */}
        <span className="absolute bottom-2.5 left-3.5 px-2.5 py-[2px] rounded-full bg-[#4E0F1B] text-[#FAF2E6] text-[10px] font-semibold tracking-[0.04em] shadow-sm">
          -{discount}%
        </span>

        {/* Grounded Bottom-Right Wishlist Heart (inside photo corner, never floating in white space!) */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`absolute bottom-2.5 right-3.5 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-xs transition-all duration-200 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#C89B54] shadow-sm ${
            wishlisted
              ? 'bg-[#4E0F1B] text-[#F7E9CF]'
              : 'bg-[#FCF9F4]/92 text-[#4E0F1B] hover:bg-[#4E0F1B] hover:text-[#F7E9CF]'
          }`}
        >
          <Heart className={`w-3.5 h-3.5 ${wishlisted ? 'fill-current' : ''}`} strokeWidth={1.9} />
        </button>
      </div>

      {/* BOTTOM: Seamlessly Attached Gold-Framed Card Details Panel */}
      <div className="relative z-10 bg-gradient-to-b from-white to-[#FAF2E7] border-x-[2px] border-b-[2px] border-t border-t-[#E7D4B1] border-x-[#CAA058]/80 border-b-[#B98D46]/85 rounded-b-2xl px-3.5 sm:px-4 pt-3 sm:pt-3.5 pb-3.5 sm:pb-4 flex flex-col items-center text-center flex-1 shadow-[0_12px_26px_rgba(62,32,16,0.08)] group-hover:shadow-[0_22px_38px_rgba(78,15,27,0.16)] transition-shadow duration-300">
        {/* Rating + Subtle Fabric Label */}
        <div className="w-full min-w-0 flex items-center justify-center gap-1.5 text-[10px]">
          <span className="uppercase tracking-[0.09em] text-[#9A7440] font-medium truncate">
            {product.fabric.split('·')[0].trim()}
          </span>
          <span className="text-[#D4BE9B] shrink-0">·</span>
          <span className="inline-flex items-center gap-0.5 text-[#5D463D] font-medium shrink-0">
            <Star className="w-3 h-3 fill-[#C89B54] text-[#C89B54]" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        {/* Clean Serif Product Title */}
        <h3
          onClick={() => onViewProduct?.(product)}
          className="font-serif text-[17.5px] sm:text-[20px] font-medium text-[#1C0E0B] leading-[1.2] mt-1 sm:mt-1.5 line-clamp-1 group-hover:text-[#4E0F1B] transition-colors cursor-pointer"
        >
          {shortTitle(product.name)}
        </h3>

        {/* Price Row */}
        <div className="mt-1 sm:mt-1.5 flex items-baseline justify-center gap-2">
          <span className="text-[11.5px] sm:text-[12px] text-[#9A877E] line-through">
            ₹{product.originalPrice.toLocaleString('en-IN')}
          </span>
          <span className="text-[15px] sm:text-[16px] font-bold text-[#4E0F1B]">
            ₹{product.price.toLocaleString('en-IN')}
          </span>
        </div>

        {/* Side-by-Side ADD TO BAG + BUY NOW Action Row */}
        <div className="mt-3 sm:mt-3.5 w-full grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={(e) => onAdd(product, e)}
            className={`py-2 sm:py-2.5 px-2 rounded-full text-[9.5px] sm:text-[10px] font-semibold tracking-[0.09em] uppercase flex items-center justify-center gap-1 transition-all duration-250 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#C89B54] shadow-[0_4px_12px_rgba(78,15,27,0.16)] whitespace-nowrap ${
              justAdded
                ? 'bg-[#1D4A34] text-[#FAF3EB]'
                : 'bg-[#4E0F1B] text-[#FAF1E4] hover:bg-[#661626]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3 h-3 shrink-0" />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3 h-3 text-[#E8C98F] shrink-0" strokeWidth={1.85} />
                <span>Add</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onViewProduct?.(product)}
            className="py-2 sm:py-2.5 px-2 rounded-full bg-gradient-to-r from-[#E4B85B] via-[#F3D792] to-[#E0B152] text-[#1D090B] text-[9.5px] sm:text-[10px] font-bold tracking-[0.09em] uppercase flex items-center justify-center gap-1 hover:brightness-105 transition-all duration-250 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#4E0F1B] shadow-[0_4px_12px_rgba(200,155,84,0.28)] whitespace-nowrap"
          >
            <Eye className="w-3 h-3 shrink-0" strokeWidth={2.2} />
            <span>View</span>
          </button>
        </div>
      </div>

      {/* True Subtle Inverted Mirror Reflection Beneath Card (no glass glare!) */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{
          opacity: isHovered ? 0.34 : 0.14,
          scaleY: isHovered ? -1.04 : -0.92,
          y: isHovered ? 12 : 4,
        }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute -bottom-7 inset-x-3 h-7 rounded-t-2xl overflow-hidden -z-10"
        style={{
          maskImage: 'linear-gradient(to top, rgba(0,0,0,0.65), transparent)',
          WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.65), transparent)',
        }}
      >
        <div className="w-full h-full bg-gradient-to-t from-[#C89B54]/45 via-[#FAF2E7] to-transparent border-x border-t border-[#C89B54]/50 rounded-t-2xl" />
      </motion.div>
    </motion.article>
  );
}

export default function TrendingProducts({
  activeFilter,
  onFilterChange,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
  onViewProduct,
}) {
  const [addedId, setAddedId] = useState(null);

  const filtered =
    activeFilter === 'All'
      ? PRODUCTS.slice(0, 10)
      : PRODUCTS.filter((p) => p.category.toLowerCase() === activeFilter.toLowerCase());

  const handleAdd = (product, event) => {
    const card = event?.currentTarget?.closest('article');
    const svgEl = card?.querySelector('svg');
    const imageRect = svgEl ? svgEl.getBoundingClientRect() : null;
    onAddToCart(product, imageRect);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1600);
  };

  return (
    <section id="trending" className="py-16 sm:py-24 bg-[#FCF9F4] border-y border-[#ECE0D1]">
      <div className="max-w-[1800px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Centered Royal Header */}
        <div className="flex flex-col items-center text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-3 mb-2">
            <span className="w-7 h-[1px] bg-[#C89B54]" />
            <p className="text-[10.5px] font-medium tracking-[0.32em] uppercase text-[#9A7440]">
              Oriki Signature Edit
            </p>
            <span className="w-7 h-[1px] bg-[#C89B54]" />
          </div>

          <h2 className="font-serif text-[40px] sm:text-[54px] font-normal text-[#1C0E0B] leading-[1.02]">
            Our <span className="italic text-[#4E0F1B]">Bestsellers</span>
          </h2>

          {/* Refined Category Tabs */}
          <div className="mt-6 flex items-center gap-2 overflow-x-auto no-scrollbar max-w-full pb-1">
            {TABS.map((tab) => {
              const isActive = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => onFilterChange(tab)}
                  className={`px-5 py-1.5 rounded-full text-[11px] font-semibold tracking-[0.14em] uppercase transition-all shrink-0 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#C89B54] ${
                    isActive
                      ? 'bg-[#4E0F1B] text-[#FAF1E4] shadow-sm'
                      : 'bg-white text-[#5D463D] border border-[#E6D7C5] hover:border-[#C89B54] hover:text-[#4E0F1B]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Seamless Jharokha Top-Arch Product Cards Grid (strictly 1 card/row on mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-x-5 gap-y-8 sm:gap-y-10 sm:gap-x-6 xl:gap-x-7 justify-items-center">
          {filtered.map((product, idx) => (
            <JharokhaProductCard
              key={product.id}
              product={product}
              index={idx}
              wishlisted={wishlistIds.includes(product.id)}
              justAdded={addedId === product.id}
              onToggleWishlist={onToggleWishlist}
              onAdd={handleAdd}
              onBuyNow={onBuyNow}
              onViewProduct={onViewProduct}
            />
          ))}
        </div>

        {/* View All CTA */}
        <div className="mt-14 text-center">
          <button
            type="button"
            onClick={() => onFilterChange('All')}
            className="inline-flex items-center gap-2.5 px-8 py-3 rounded-full border border-[#4E0F1B] text-[#4E0F1B] text-[11px] font-semibold tracking-[0.18em] uppercase hover:bg-[#4E0F1B] hover:text-[#FAF1E4] transition-colors cursor-pointer"
          >
            <span>Explore Full Collection</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
