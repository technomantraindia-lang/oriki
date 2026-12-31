import { useId } from 'react';
import { motion } from 'framer-motion';

const OCCASION_CARDS = [
  {
    name: 'HALDI',
    subtitle: 'Sunlit Organza & Gota',
    filter: 'Sarees',
    image: '/images/occ-haldi.jpg',
  },
  {
    name: 'MEHENDI',
    subtitle: 'Emeralds & Floral Grace',
    filter: 'Lehengas',
    image: '/images/occ-mehendi.jpg',
  },
  {
    name: 'SANGEET',
    subtitle: 'Twilight Shimmer & Twirls',
    filter: 'Lehengas',
    image: '/images/occ-sangeet.jpg',
  },
  {
    name: 'COCKTAIL',
    subtitle: 'After-Hours Glamour',
    filter: 'Gowns',
    image: '/images/cat-gowns.jpg',
  },
  {
    name: 'WEDDING',
    subtitle: 'Royal Bridal Heirlooms',
    filter: 'Lehengas',
    image: '/images/cat-bridal.jpg',
  },
  {
    name: 'RECEPTION',
    subtitle: 'Sculpted Champagne Drapes',
    filter: 'Gowns',
    image: '/images/occ-reception.jpg',
  },
  {
    name: 'ENGAGEMENT',
    subtitle: 'Ivory Couture & Pearls',
    filter: 'Suits',
    image: '/images/cat-suits.jpg',
  },
  {
    name: 'FESTIVE',
    subtitle: 'Heritage Banarasi Silks',
    filter: 'Sarees',
    image: '/images/cat-sarees.jpg',
  },
];

// Multi-lobed cusped Rajasthani Mughal palace arch + straight vertical sides & flat bottom
const CUSPED_ARCH_CLIP =
  'M 4 128 ' +
  'C 4 106, 20 94, 42 94 ' +
  'C 48 68, 70 50, 102 48 ' +
  'C 118 32, 138 22, 160 12 ' +
  'C 182 22, 202 32, 218 48 ' +
  'C 250 50, 272 68, 278 94 ' +
  'C 300 94, 316 106, 316 128 ' +
  'L 316 392 L 4 392 Z';

const CUSPED_ARCH_STROKE =
  'M 4 392 L 4 128 ' +
  'C 4 106, 20 94, 42 94 ' +
  'C 48 68, 70 50, 102 48 ' +
  'C 118 32, 138 22, 160 12 ' +
  'C 182 22, 202 32, 218 48 ' +
  'C 250 50, 272 68, 278 94 ' +
  'C 300 94, 316 106, 316 128 ' +
  'L 316 392 Z';

// Ultra-refined Jaipur-jeweler metallic antique gold lotus finial resting atop the peak
function RoyalLotusFinial({ gradId }) {
  return (
    <g transform="translate(160 12)" fill="none" stroke={`url(#${gradId})`}>
      {/* Tiny base jewel */}
      <circle cx="0" cy="-2" r="2.2" fill={`url(#${gradId})`} stroke="none" />
      {/* Center teardrop flame / kalash */}
      <path d="M 0 -4 C -4 -9, -3 -16, 0 -20 C 3 -16, 4 -9, 0 -4 Z" fill={`url(#${gradId})`} stroke="none" />
      {/* Symmetrical delicate side filigree curls */}
      <path d="M -3 -5 C -10 -12, -16 -9, -18 -2 C -12 -4, -7 -2, -3 -3 Z" strokeWidth="1.2" fill={`url(#${gradId})`} fillOpacity="0.3" />
      <path d="M 3 -5 C 10 -12, 16 -9, 18 -2 C 12 -4, 7 -2, 3 -3 Z" strokeWidth="1.2" fill={`url(#${gradId})`} fillOpacity="0.3" />
      {/* Tiny flanking pearls */}
      <circle cx="-22" cy="1" r="1.6" fill={`url(#${gradId})`} stroke="none" />
      <circle cx="22" cy="1" r="1.6" fill={`url(#${gradId})`} stroke="none" />
    </g>
  );
}

function OccasionArchCard({ occ, index, onSelect }) {
  const rawId = useId().replace(/:/g, '');
  const clipId = `occ-cusp-clip-${rawId}`;
  const gradId = `occ-cusp-gold-${rawId}`;

  return (
    <motion.a
      href="#trending"
      onClick={() => onSelect?.(occ.filter)}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      whileHover={{ y: -8 }}
      className="group relative block w-full pt-3 sm:pt-4"
    >
      {/* Cusped Rajasthani Arch Gold Frame */}
      <div className="relative w-full aspect-[320/396] drop-shadow-[0_14px_28px_rgba(68,42,16,0.12)] group-hover:drop-shadow-[0_24px_40px_rgba(92,22,32,0.22)] transition-all duration-400">
        <svg
          viewBox="0 -14 320 410"
          className="w-full h-full block overflow-visible"
          role="img"
          aria-label={occ.name}
        >
          <defs>
            <clipPath id={clipId}>
              <path d={CUSPED_ARCH_CLIP} />
            </clipPath>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B8892E" />
              <stop offset="30%" stopColor="#F1D684" />
              <stop offset="55%" stopColor="#C79A3A" />
              <stop offset="82%" stopColor="#F7E39F" />
              <stop offset="100%" stopColor="#9E7222" />
            </linearGradient>
            <linearGradient id={`${clipId}-scrim`} x1="0%" y1="48%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#140906" stopOpacity="0" />
              <stop offset="58%" stopColor="#140906" stopOpacity="0.46" />
              <stop offset="100%" stopColor="#140906" stopOpacity="0.88" />
            </linearGradient>
          </defs>

          {/* Clipped Full Portrait Photo */}
          <g clipPath={`url(#${clipId})`}>
            <rect x="0" y="0" width="320" height="396" fill="#EFE6D8" />
            <image
              href={occ.image}
              x="0"
              y="0"
              width="320"
              height="396"
              preserveAspectRatio="xMidYMin slice"
              className="transition-transform duration-700 ease-out origin-center group-hover:scale-[1.06]"
            />
            {/* Rich smooth bottom vignette for ultra-crisp text contrast */}
            <rect x="0" y="190" width="320" height="206" fill={`url(#${clipId}-scrim)`} />
          </g>

          {/* Crisp Metallic Gold Cusped Arch Border */}
          <path
            d={CUSPED_ARCH_STROKE}
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="4.2"
            strokeLinejoin="round"
          />

          {/* Fine Inner Champagne Double Hairline */}
          <path
            d={CUSPED_ARCH_STROKE}
            fill="none"
            stroke="rgba(255,244,210,0.42)"
            strokeWidth="1"
            transform="translate(160 202) scale(0.956) translate(-160 -202)"
          />

          {/* Forged Antique-Gold Lotus Finial Crest on Peak */}
          <RoyalLotusFinial gradId={gradId} />
        </svg>

        {/* Centered Luxury Serif/Tracked Label + Subtitle */}
        <div className="pointer-events-none absolute inset-x-0 bottom-4 sm:bottom-5 text-center px-3 flex flex-col items-center">
          <div className="w-7 h-[1px] bg-[#E5C175]/80 mb-2 transition-all duration-300 group-hover:w-12" />
          <span className="font-serif text-[21px] sm:text-[25px] xl:text-[28px] font-medium tracking-[0.14em] uppercase text-[#FCF4E8] leading-none drop-shadow-[0_4px_14px_rgba(0,0,0,0.45)]">
            {occ.name}
          </span>
          <span className="mt-1 text-[9px] sm:text-[10px] font-normal tracking-[0.16em] uppercase text-[#F0D59C]/90">
            {occ.subtitle}
          </span>
        </div>
      </div>
    </motion.a>
  );
}

export default function OccasionSection({ onSelectOccasion }) {
  return (
    <section id="occasions" className="py-14 sm:py-22 bg-white border-b border-[#EFE6DA]">
      <div className="max-w-[1800px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Clean Centered Header */}
        <div className="text-center max-w-[600px] mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-3 mb-2">
            <span className="w-7 h-[1px] bg-[#C89B54]" />
            <p className="text-[10.5px] font-medium tracking-[0.32em] uppercase text-[#9A7440]">
              Every Celebration Styled
            </p>
            <span className="w-7 h-[1px] bg-[#C89B54]" />
          </div>
          <h2 className="font-serif text-[40px] sm:text-[54px] text-[#1C0E0B] leading-[1.03]">
            Shop by <span className="italic text-[#5C1620]">Occasion</span>
          </h2>
        </div>

        {/* 4 × 2 Compact Royal Wedding Occasion Arch Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-6 xl:gap-x-7 gap-y-8 sm:gap-y-10">
          {OCCASION_CARDS.map((occ, idx) => (
            <OccasionArchCard
              key={occ.name}
              occ={occ}
              index={idx}
              onSelect={onSelectOccasion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
