import { useId } from 'react';
import { motion } from 'framer-motion';

export const SCALLOP_PATH =
  'M 110 6 ' +
  'C 122 22, 136 28, 154 28 ' +
  'C 179 28, 192 42, 192 68 ' +
  'C 192 93, 197 114, 212 132 ' +
  'C 197 150, 192 171, 192 196 ' +
  'C 192 222, 179 236, 154 236 ' +
  'C 136 236, 122 242, 110 258 ' +
  'C 98 242, 84 236, 66 236 ' +
  'C 41 236, 28 222, 28 196 ' +
  'C 28 171, 23 150, 8 132 ' +
  'C 23 114, 28 93, 28 68 ' +
  'C 28 42, 41 28, 66 28 ' +
  'C 84 28, 98 22, 110 6 Z';

export default function ScallopFrameCard({
  image,
  label,
  href = '#trending',
  onClick,
  index = 0,
  sublabel,
  badge,
  inMarquee = false,
}) {
  const rawId = useId().replace(/:/g, '');
  const clipId = `scallop-clip-${rawId}`;
  const gradId = `scallop-gold-${rawId}`;

  return (
    <motion.a
      href={href}
      onClick={onClick}
      initial={inMarquee ? false : { opacity: 0, y: 18 }}
      whileInView={inMarquee ? undefined : { opacity: 1, y: 0 }}
      viewport={inMarquee ? undefined : { once: true, amount: 0.15 }}
      transition={inMarquee ? undefined : { duration: 0.5, delay: index * 0.055 }}
      className={`group flex flex-col items-center text-center shrink-0 ${
        inMarquee
          ? 'w-[175px] sm:w-[210px] lg:w-[232px]'
          : 'w-[175px] sm:w-[215px] lg:w-full'
      }`}
    >
      {/* Ornate Scalloped Gold Mirror Frame */}
      <div className="relative w-full aspect-[220/264] transition-transform duration-500 ease-out group-hover:-translate-y-1.5 drop-shadow-[0_10px_22px_rgba(68,42,16,0.12)] group-hover:drop-shadow-[0_16px_28px_rgba(160,118,52,0.28)]">
        <svg
          viewBox="0 0 220 264"
          className="w-full h-full overflow-visible"
          role="img"
          aria-label={label}
        >
          <defs>
            <clipPath id={clipId}>
              <path d={SCALLOP_PATH} />
            </clipPath>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88B44" />
              <stop offset="28%" stopColor="#EED69C" />
              <stop offset="52%" stopColor="#C4964B" />
              <stop offset="76%" stopColor="#F5E3B3" />
              <stop offset="100%" stopColor="#9C7130" />
            </linearGradient>
          </defs>

          {/* Clipped Editorial Portrait Image */}
          <g clipPath={`url(#${clipId})`}>
            <rect x="0" y="0" width="220" height="264" fill="#F2E9DD" />
            <image
              href={image}
              x="0"
              y="0"
              width="220"
              height="264"
              preserveAspectRatio="xMidYMin slice"
              className="transition-transform duration-700 ease-out origin-center group-hover:scale-[1.07]"
            />
            {/* Subtle warm vignette along bottom for elegance */}
            <rect
              x="0"
              y="190"
              width="220"
              height="74"
              fill="rgba(20,10,8,0.10)"
            />
          </g>

          {/* Crisp Metallic Gold Outer Border */}
          <path
            d={SCALLOP_PATH}
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="4.8"
            strokeLinejoin="round"
          />

          {/* Subtle Inner Hairline Accent */}
          <path
            d={SCALLOP_PATH}
            fill="none"
            stroke="rgba(255,248,228,0.45)"
            strokeWidth="1"
            transform="translate(110 132) scale(0.968) translate(-110 -132)"
          />
        </svg>

        {badge && (
          <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-[#4A1219] text-[#F5E7CE] text-[8.5px] font-semibold tracking-[0.14em] uppercase whitespace-nowrap border border-[#DFBD80]/60 shadow-sm">
            {badge}
          </span>
        )}
      </div>

      {/* Minimal Tracked Uppercase Label (Matches Uploaded Reference!) */}
      <span className="mt-4 text-[12px] sm:text-[12.5px] font-semibold tracking-[0.13em] uppercase text-[#4B3F3B] group-hover:text-[#4A1219] transition-colors">
        {label}
      </span>
      {sublabel && (
        <span className="mt-0.5 text-[11px] text-[#8E7C73] font-normal">
          {sublabel}
        </span>
      )}
    </motion.a>
  );
}
