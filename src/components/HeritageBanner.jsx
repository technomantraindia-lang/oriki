import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck } from 'lucide-react';

function CornerOrnament({ className = '' }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <path d="M2 34V10C2 5.58 5.58 2 10 2H34" stroke="#E5C175" strokeWidth="1.1" strokeOpacity="0.65" />
      <path d="M7 26V13C7 9.69 9.69 7 13 7H26" stroke="#DFBD80" strokeWidth="0.7" strokeOpacity="0.45" />
      <path d="M2 16C9 16 16 9 16 2" stroke="#E5C175" strokeWidth="0.85" strokeOpacity="0.55" />
      <circle cx="11" cy="11" r="1.4" fill="#F0D493" fillOpacity="0.85" />
    </svg>
  );
}

const CRAFT_STATS = [
  { value: '140+', label: 'Hours Per Saree' },
  { value: '100%', label: 'Pure Katan Silk' },
  { value: 'Est. 1928', label: 'Banaras Looms' },
];

export default function HeritageBanner() {
  return (
    <section
      id="heritage"
      className="relative w-full min-h-[540px] sm:min-h-[600px] lg:min-h-[640px] bg-gradient-to-br from-[#1A0609] via-[#340A12] to-[#170507] overflow-hidden"
    >
      {/* Subtle Ambient Maroon & Gold Radial Glows */}
      <div className="pointer-events-none absolute -left-24 top-1/4 w-[420px] h-[420px] rounded-full bg-[#7A1D2B]/35 blur-3xl" />
      <div className="pointer-events-none absolute left-[28%] -bottom-24 w-[360px] h-[360px] rounded-full bg-[#C89B54]/14 blur-3xl" />

      {/* Animated Multi-Layer Royal Mandala Watermark on Left Canvas */}
      <motion.svg
        viewBox="0 0 280 280"
        fill="none"
        aria-hidden="true"
        initial={{ opacity: 0.14 }}
        animate={{ opacity: [0.11, 0.17, 0.11] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none hidden sm:block absolute -left-24 top-1/2 -translate-y-1/2 w-[470px] h-[470px]"
      >
        <defs>
          <radialGradient id="ori-mandala-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F0D493" stopOpacity="0.22" />
            <stop offset="60%" stopColor="#C89B54" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#1A0609" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft Breathing Center Glow */}
        <motion.circle
          cx="140"
          cy="140"
          r="132"
          fill="url(#ori-mandala-glow)"
          animate={{ scale: [0.93, 1.07, 0.93] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '140px 140px' }}
        />

        {/* Outer Dashed Ring — Clockwise Spin */}
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '140px 140px' }}
        >
          <circle cx="140" cy="140" r="128" stroke="#E8C98F" strokeWidth="1" strokeDasharray="3 6" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <circle
              key={`dot-${deg}`}
              cx="140"
              cy="12"
              r="2"
              fill="#F5E1A8"
              transform={`rotate(${deg} 140 140)`}
            />
          ))}
        </motion.g>

        {/* 12-Petal Royal Lotus Layer — Counter-Clockwise Spin */}
        <motion.g
          animate={{ rotate: -360 }}
          transition={{ duration: 72, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '140px 140px' }}
        >
          <circle cx="140" cy="140" r="96" stroke="#DFBD80" strokeWidth="0.95" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <path
              key={deg}
              d="M140 20C156 62 156 106 140 140C124 106 124 62 140 20Z"
              stroke="#F0D493"
              strokeWidth="0.95"
              transform={`rotate(${deg} 140 140)`}
            />
          ))}
        </motion.g>

        {/* Inner Star Core — Gentle Opposite Spin */}
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '140px 140px' }}
        >
          <circle cx="140" cy="140" r="24" stroke="#E8C98F" strokeWidth="1" />
          <circle cx="140" cy="140" r="38" stroke="#DFBD80" strokeWidth="0.7" strokeDasharray="2 4" />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <path
              key={`inner-${deg}`}
              d="M140 116L145 140L140 164L135 140Z"
              stroke="#F5E1A8"
              strokeWidth="0.7"
              strokeOpacity="0.8"
              transform={`rotate(${deg} 140 140)`}
            />
          ))}
        </motion.g>
      </motion.svg>

      {/* Right-Side Editorial Photograph with Feathered Soft Mask (no cropped crown!) */}
      <div
        className="absolute inset-y-0 right-0 w-full lg:w-[60%]"
        style={{
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.4) 18%, rgba(0,0,0,0.96) 38%, black 100%)',
          maskImage:
            'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.4) 18%, rgba(0,0,0,0.96) 38%, black 100%)',
        }}
      >
        <img
          src="/images/banner-heritage.jpg"
          alt="Indian woman draping crimson and antique gold Banarasi silk saree border in sunlit palace courtyard"
          className="w-full h-full object-cover object-[70%_10%] scale-[1.01]"
        />
        {/* Gentle cinematic vignette for text contrast on small viewports */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A0609]/85 via-[#1A0609]/35 to-transparent lg:from-[#1A0609]/30 lg:via-transparent lg:to-black/15" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#160507]/60 to-transparent" />
      </div>

      {/* Subtle Inset Royal Hairline Gold Couture Frame */}
      <div className="pointer-events-none hidden sm:block absolute inset-4 lg:inset-6 border border-[#DFBD80]/28 rounded-[4px] z-10">
        <CornerOrnament className="absolute -top-[1px] -left-[1px] w-9 h-9" />
        <CornerOrnament className="absolute -top-[1px] -right-[1px] w-9 h-9 -scale-x-100" />
        <CornerOrnament className="absolute -bottom-[1px] -left-[1px] w-9 h-9 -scale-y-100" />
        <CornerOrnament className="absolute -bottom-[1px] -right-[1px] w-9 h-9 -scale-x-100 -scale-y-100" />
      </div>

      {/* Editorial Content Container */}
      <div className="relative z-20 max-w-[1800px] mx-auto min-h-[540px] sm:min-h-[600px] lg:min-h-[640px] px-7 sm:px-14 lg:px-20 py-16 sm:py-20 flex items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[560px]"
        >
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-3 mb-5">
            <span className="w-1.5 h-1.5 rotate-45 bg-[#E6BC63]" />
            <p className="text-[11px] font-semibold tracking-[0.32em] uppercase text-[#F0DEC0]">
              Signature Edition · Banaras
            </p>
            <span className="w-10 h-[1px] bg-gradient-to-r from-[#DFBD80] to-transparent" />
          </div>

          {/* Display Headline with Italic Brushed-Gold Emphasis */}
          <h2 className="font-serif text-[46px] sm:text-[62px] lg:text-[70px] text-[#FCF4E8] leading-[0.98] font-normal tracking-[-0.015em]">
            Woven in{' '}
            <span className="italic bg-gradient-to-r from-[#F6E1A8] via-[#E5BE6C] to-[#C89B54] bg-clip-text text-transparent pr-1">
              Heritage,
            </span>
            <br />
            Worn Forever.
          </h2>

          {/* Copy */}
          <p className="mt-5 text-[15px] sm:text-[15.5px] text-[#E9DAC8]/88 leading-[1.68] max-w-[445px] font-light">
            Each pure Katan silk saree takes master weavers over 140 hours on traditional wooden
            handlooms — uniting antique gold zari with luminous crimson drapes.
          </p>

          {/* Editorial Craftsmanship Stats Strip */}
          <div className="mt-7 pt-5 pb-5 border-y border-[#DFBD80]/22 grid grid-cols-3 gap-4 sm:gap-6 max-w-[470px]">
            {CRAFT_STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={idx !== 0 ? 'pl-4 sm:pl-6 border-l border-[#DFBD80]/22' : ''}
              >
                <p className="font-serif text-[23px] sm:text-[26px] font-semibold text-[#F4DDA6] leading-none">
                  {stat.value}
                </p>
                <p className="text-[10.5px] tracking-[0.14em] uppercase text-[#E2D1BC]/75 mt-1.5">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Actions Row */}
          <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-5">
            <a
              href="#trending"
              className="group inline-flex items-center gap-3 px-7 sm:px-8 py-3.5 rounded-full bg-gradient-to-r from-[#E3B75A] via-[#F3D894] to-[#E3B75A] text-[#1E090B] hover:brightness-105 transition-all shadow-[0_12px_30px_rgba(227,183,90,0.28)]"
            >
              <span className="font-sans text-[12px] font-semibold tracking-[0.16em] uppercase">
                Explore Silk Archive
              </span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#DFBD80]/35 bg-[#1B0709]/55 backdrop-blur-sm text-[10.5px] font-medium tracking-[0.18em] uppercase text-[#F0DEC0]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#E5C175]" strokeWidth={1.75} />
              <span>Silk Mark Certified</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
