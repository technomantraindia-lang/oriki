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
  { value: '1928', label: 'Banaras Looms' },
];

export default function HeritageBanner() {
  return (
    <section
      id="heritage"
      className="relative w-full bg-gradient-to-br from-[#1A0609] via-[#340A12] to-[#170507] overflow-hidden lg:min-h-[640px]"
    >
      {/* Subtle Ambient Maroon & Gold Radial Glows */}
      <div className="pointer-events-none absolute -left-24 top-1/4 w-[420px] h-[420px] rounded-full bg-[#7A1D2B]/35 blur-3xl" />
      <div className="pointer-events-none absolute left-[28%] -bottom-24 w-[360px] h-[360px] rounded-full bg-[#C89B54]/14 blur-3xl" />

      {/* Mobile Inset Royal Hairline Gold Couture Frame wrapping the entire banner */}
      <div className="pointer-events-none lg:hidden absolute inset-3 sm:inset-4 border border-[#DFBD80]/30 rounded-[6px] z-10">
        <CornerOrnament className="absolute -top-[1px] -left-[1px] w-7 h-7" />
        <CornerOrnament className="absolute -top-[1px] -right-[1px] w-7 h-7 -scale-x-100" />
        <CornerOrnament className="absolute -bottom-[1px] -left-[1px] w-7 h-7 -scale-y-100" />
        <CornerOrnament className="absolute -bottom-[1px] -right-[1px] w-7 h-7 -scale-x-100 -scale-y-100" />
      </div>

      {/* Mobile Top Centered Royal Arched Portrait Card (balanced Banarasi silk portrait, zero lopsided dark gap!) */}
      <div className="relative z-20 lg:hidden px-8 sm:px-12 pt-9 sm:pt-11 pb-5 flex justify-center">
        <div className="relative w-full max-w-[270px] sm:max-w-[310px]">
          {/* Soft golden halo behind arch */}
          <div className="pointer-events-none absolute -inset-3 rounded-t-[160px] rounded-b-2xl bg-[#C89B54]/14 blur-2xl" />

          {/* Outer hairline gold arch mat */}
          <div className="relative p-[6px] rounded-t-[150px] rounded-b-[14px] border border-[#E5C175]/55 bg-gradient-to-b from-[#E5C175]/18 via-[#26080C]/40 to-[#26080C]/60 shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
            <div className="relative aspect-[3/3.65] w-full overflow-hidden rounded-t-[144px] rounded-b-[10px] border border-[#DFBD80]/35">
              <img
                src="/images/cat-sarees.jpg"
                alt="Indian woman wearing handcrafted crimson and antique gold Banarasi silk saree in sunlit sandstone palace courtyard"
                className="w-full h-full object-cover object-[50%_15%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E060A]/55 via-transparent to-transparent" />
            </div>
          </div>

          {/* Subtle crown diamond finial atop the arch */}
          <span
            aria-hidden="true"
            className="absolute -top-[5px] left-1/2 -translate-x-1/2 w-2.5 h-2.5 rotate-45 bg-[#E5C175] ring-2 ring-[#25070B]"
          />
        </div>
      </div>

      {/* Animated Multi-Layer Royal Mandala Watermark */}
      <motion.svg
        viewBox="0 0 280 280"
        fill="none"
        aria-hidden="true"
        initial={{ opacity: 0.14 }}
        animate={{ opacity: [0.11, 0.17, 0.11] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -right-20 -bottom-20 lg:right-auto lg:bottom-auto lg:-left-24 lg:top-1/2 lg:-translate-y-1/2 w-[300px] h-[300px] lg:w-[470px] lg:h-[470px]"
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

      {/* Desktop Right-Side Editorial Photograph with Feathered Soft Mask */}
      <div
        className="hidden lg:block absolute inset-y-0 right-0 w-[60%]"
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
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A0609]/30 via-transparent to-black/15" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#160507]/60 to-transparent" />
      </div>

      {/* Desktop Inset Royal Hairline Gold Couture Frame */}
      <div className="pointer-events-none hidden lg:block absolute inset-6 border border-[#DFBD80]/28 rounded-[4px] z-10">
        <CornerOrnament className="absolute -top-[1px] -left-[1px] w-9 h-9" />
        <CornerOrnament className="absolute -top-[1px] -right-[1px] w-9 h-9 -scale-x-100" />
        <CornerOrnament className="absolute -bottom-[1px] -left-[1px] w-9 h-9 -scale-y-100" />
        <CornerOrnament className="absolute -bottom-[1px] -right-[1px] w-9 h-9 -scale-x-100 -scale-y-100" />
      </div>

      {/* Editorial Content Container */}
      <div className="relative z-20 max-w-[1800px] mx-auto lg:min-h-[640px] px-7 sm:px-10 lg:px-20 pt-2 pb-14 sm:pb-16 lg:py-20 flex items-center justify-center lg:justify-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-[560px] text-center lg:text-left"
        >
          {/* Single-Line Eyebrow */}
          <div className="inline-flex items-center justify-center lg:justify-start gap-2.5 sm:gap-3 mb-4">
            <span className="w-6 lg:hidden h-[1px] bg-gradient-to-l from-[#DFBD80] to-transparent" />
            <span className="w-1.5 h-1.5 rotate-45 bg-[#E6BC63] shrink-0" />
            <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.24em] sm:tracking-[0.32em] uppercase text-[#F0DEC0] whitespace-nowrap">
              Signature Edition · Banaras
            </p>
            <span className="w-6 sm:w-10 h-[1px] bg-gradient-to-r from-[#DFBD80] to-transparent" />
          </div>

          {/* Display Headline with Italic Brushed-Gold Emphasis */}
          <h2 className="font-serif text-[38px] sm:text-[54px] lg:text-[70px] text-[#FCF4E8] leading-[1.0] font-normal tracking-[-0.015em]">
            Woven in{' '}
            <span className="italic bg-gradient-to-r from-[#F6E1A8] via-[#E5BE6C] to-[#C89B54] bg-clip-text text-transparent pr-1">
              Heritage,
            </span>
            <br />
            Worn Forever.
          </h2>

          {/* Copy */}
          <p className="mt-4 sm:mt-5 mx-auto lg:mx-0 text-[13.5px] sm:text-[15px] text-[#E9DAC8]/88 leading-[1.65] max-w-[440px] font-light">
            Each pure Katan silk saree takes master weavers over 140 hours on traditional wooden
            handlooms — uniting antique gold zari with luminous crimson drapes.
          </p>

          {/* Editorial Craftsmanship Stats Strip — Clean Single-Line on Mobile */}
          <div className="mt-6 sm:mt-7 pt-4 sm:pt-5 pb-4 sm:pb-5 border-y border-[#DFBD80]/25 grid grid-cols-3 gap-2 sm:gap-6 max-w-[470px] mx-auto lg:mx-0">
            {CRAFT_STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={idx !== 0 ? 'pl-2 sm:pl-6 border-l border-[#DFBD80]/25' : ''}
              >
                <p className="font-serif text-[22px] sm:text-[26px] font-semibold text-[#F4DDA6] leading-none whitespace-nowrap">
                  {stat.value}
                </p>
                <p className="text-[9px] sm:text-[10.5px] tracking-[0.1em] sm:tracking-[0.14em] uppercase text-[#E2D1BC]/78 mt-1.5 leading-tight">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Actions Row */}
          <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4">
            <a
              href="#trending"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 sm:px-8 py-3.5 rounded-full bg-gradient-to-r from-[#E3B75A] via-[#F3D894] to-[#E3B75A] text-[#1E090B] hover:brightness-105 transition-all shadow-[0_12px_30px_rgba(227,183,90,0.28)]"
            >
              <span className="font-sans text-[11.5px] sm:text-[12px] font-semibold tracking-[0.16em] uppercase whitespace-nowrap">
                Explore Silk Archive
              </span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#DFBD80]/35 bg-[#1B0709]/60 text-[10px] sm:text-[10.5px] font-medium tracking-[0.18em] uppercase text-[#F0DEC0] whitespace-nowrap">
              <ShieldCheck className="w-3.5 h-3.5 text-[#E5C175] shrink-0" strokeWidth={1.75} />
              <span>Silk Mark Certified</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
