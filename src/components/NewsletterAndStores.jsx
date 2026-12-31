import { motion } from 'framer-motion';
import { ArrowRight, Phone, Sparkles } from 'lucide-react';

function FiligreeSphere({ className = '' }) {
  return (
    <motion.svg
      viewBox="0 0 280 280"
      fill="none"
      className={className}
      aria-hidden="true"
      animate={{ rotate: 360 }}
      transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
    >
      <defs>
        <radialGradient id="ori-sphere-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E6BC63" stopOpacity="0.34" />
          <stop offset="65%" stopColor="#8F2837" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#1A080A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ori-gold-wire" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5E1A8" stopOpacity="0.72" />
          <stop offset="50%" stopColor="#C89B54" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#F0D493" stopOpacity="0.58" />
        </linearGradient>
      </defs>

      {/* Breathing Core Ambient Glow */}
      <motion.circle
        cx="140"
        cy="140"
        r="134"
        fill="url(#ori-sphere-glow)"
        animate={{ scale: [0.94, 1.06, 0.94], opacity: [0.75, 1, 0.75] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '140px 140px' }}
      />

      {/* Outer Globe Horizon Ring */}
      <circle cx="140" cy="140" r="108" stroke="url(#ori-gold-wire)" strokeWidth="1.2" />

      {/* Counter-rotating Dashed Orbital Ring */}
      <motion.circle
        cx="140"
        cy="140"
        r="86"
        stroke="url(#ori-gold-wire)"
        strokeWidth="1"
        strokeDasharray="4 6"
        animate={{ rotate: -360 }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: '140px 140px' }}
      />

      {/* Latitude Equator Ring */}
      <ellipse cx="140" cy="140" rx="108" ry="38" stroke="url(#ori-gold-wire)" strokeWidth="0.9" />
      <ellipse cx="140" cy="140" rx="108" ry="74" transform="rotate(26 140 140)" stroke="url(#ori-gold-wire)" strokeWidth="0.75" opacity="0.8" />
      <ellipse cx="140" cy="140" rx="108" ry="74" transform="rotate(-26 140 140)" stroke="url(#ori-gold-wire)" strokeWidth="0.75" opacity="0.8" />

      {/* Animated 3D Spinning Meridian Rings */}
      {[0, 0.33, 0.66].map((phase, idx) => (
        <motion.ellipse
          key={idx}
          cx="140"
          cy="140"
          rx="108"
          ry="108"
          stroke="url(#ori-gold-wire)"
          strokeWidth="0.95"
          animate={{ scaleX: [1, 0.45, 0.04, 0.45, 1] }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: 'linear',
            delay: phase * -9,
          }}
          style={{ transformOrigin: '140px 140px' }}
        />
      ))}

      {/* Twinkling Golden City-Light / Zardozi Star Nodes */}
      {[
        [140, 32], [202, 58], [238, 114], [220, 198], [160, 238],
        [86, 226], [44, 162], [68, 86], [140, 96], [184, 140], [140, 184], [96, 140],
      ].map(([cx, cy], idx) => (
        <motion.circle
          key={idx}
          cx={cx}
          cy={cy}
          r={idx % 3 === 0 ? 2.6 : 1.7}
          fill="#F5E1A8"
          animate={{ opacity: [0.3, 1, 0.3], scale: [0.75, 1.3, 0.75] }}
          transition={{
            duration: 2.2 + (idx % 4) * 0.55,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: idx * 0.25,
          }}
          style={{ transformOrigin: `${cx}px ${cy}px` }}
        />
      ))}
    </motion.svg>
  );
}

export default function NewsletterAndStores({ onOpenStores }) {
  return (
    <section id="stores" className="pt-6 pb-12 sm:pt-10 sm:pb-24 bg-[#FAF6F0]">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-8 lg:px-14">
        {/* Luxury Outer Banner — Exact Reference Architecture in Oriki Maroon & Gold Theme */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[22px] sm:rounded-[28px] bg-gradient-to-br from-[#190709] via-[#3A0D14] to-[#160608] border border-[#C89B54]/28 px-3.5 sm:px-7 lg:px-10 py-5 sm:py-11 shadow-[0_24px_60px_rgba(26,7,9,0.28)]"
        >
          {/* Ambient radial maroon-gold glows */}
          <div className="pointer-events-none absolute -left-24 -top-24 w-96 h-96 rounded-full bg-[#7A1D2B]/30 blur-3xl" />
          <div className="pointer-events-none absolute right-20 -bottom-24 w-80 h-80 rounded-full bg-[#C89B54]/14 blur-3xl" />

          {/* Diagonal Sweeping Antique Gold Light Lines (matches reference!) */}
          <div className="pointer-events-none absolute -left-10 top-10 w-[34%] h-[1px] -rotate-[12deg] bg-gradient-to-r from-transparent via-[#EED69C]/45 to-transparent" />
          <div className="pointer-events-none absolute -right-10 bottom-8 w-[82%] h-[1px] -rotate-[2.5deg] bg-gradient-to-r from-transparent via-[#E6BC63]/55 to-[#F5E1A8]/80" />

          {/* Right Peeking Heritage Gold Filigree Sphere (subtle on mobile too!) */}
          <FiligreeSphere className="pointer-events-none absolute -right-14 -top-12 w-[190px] h-[190px] opacity-45 md:top-1/2 md:bottom-auto md:-translate-y-1/2 md:w-[260px] lg:w-[300px] md:h-[260px] lg:h-[300px] md:opacity-95" />

          {/* Centered Frosted Inner Capsule Box — Wider Balanced Fit */}
          <div className="relative z-10 w-full max-w-[1520px] mx-auto rounded-[20px] sm:rounded-[30px] bg-[#1F080B]/78 backdrop-blur-md border border-[#DFBD80]/22 px-5 sm:px-10 lg:px-14 py-7 sm:py-9 shadow-[0_18px_40px_rgba(0,0,0,0.34)]">
            {/* Top-Right Glowing Gold Edge Streak */}
            <div className="pointer-events-none absolute -top-[1px] left-[28%] sm:left-[44%] w-[44%] sm:w-[26%] h-[2px] bg-gradient-to-r from-transparent via-[#F5E1A8] to-transparent shadow-[0_0_16px_2px_rgba(230,188,99,0.75)]" />
            {/* Bottom-Left Glowing Gold Edge Streak */}
            <div className="pointer-events-none absolute -bottom-[1px] left-[28%] sm:left-[12%] w-[44%] sm:w-[28%] h-[2px] bg-gradient-to-r from-transparent via-[#F5E1A8] to-transparent shadow-[0_0_16px_2px_rgba(230,188,99,0.75)]" />

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-10">
              {/* Left: Icon Box + Eyebrow + Headline + Subtitle */}
              <div className="flex flex-col sm:flex-row items-center sm:items-center gap-4 sm:gap-6 flex-1 min-w-0 text-center sm:text-left">
                {/* Gold-Bordered Rounded Square Icon Emblem */}
                <div className="flex w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#180608] border border-[#DFBD80]/30 items-center justify-center shrink-0 shadow-inner">
                  <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-[#E6BC63]" strokeWidth={1.6} />
                </div>

                <div className="min-w-0 w-full">
                  <div className="inline-flex items-center justify-center sm:justify-start gap-2 sm:gap-2.5 mb-2">
                    <span className="w-5 sm:w-6 h-[1px] bg-[#DFBD80]/60 shrink-0" />
                    <span className="text-[9.5px] sm:text-[10.5px] font-semibold tracking-[0.2em] sm:tracking-[0.26em] uppercase text-[#E6C47E] whitespace-nowrap">
                      Partner With Oriki Atelier
                    </span>
                    <span className="w-5 sm:w-6 h-[1px] bg-[#DFBD80]/60 shrink-0" />
                  </div>

                  <h3 className="font-serif text-[31px] sm:text-[42px] lg:text-[46px] font-semibold text-[#FCF4E8] leading-[1.06] tracking-[-0.01em]">
                    Let’s Style Your Dream{' '}
                    <span className="text-[#E6BC63]">Together</span>
                  </h3>

                  <p className="text-[13px] sm:text-[14.5px] text-[#E4D3C0]/82 mt-2.5 sm:mt-2 mx-auto sm:mx-0 max-w-[660px] leading-relaxed font-light">
                    Speak with our bridal stylists for custom zardozi sizing, saree drapes, and
                    complimentary private video appointments.
                  </p>
                </div>
              </div>

              {/* Subtle Vertical Divider (desktop) */}
              <div className="hidden lg:block w-[1px] h-16 bg-[#DFBD80]/20 shrink-0" />

              {/* Right: Dual Pill Action Buttons — Equal Full-Width on Mobile */}
              <div className="flex flex-col sm:flex-row sm:flex-nowrap items-stretch sm:items-center gap-3 sm:gap-3.5 shrink-0 w-full lg:w-auto">
                <button
                  type="button"
                  onClick={onOpenStores}
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#E3B75A] via-[#F2D58E] to-[#E3B75A] text-[#1D090B] text-[13px] sm:text-[13.5px] font-semibold tracking-[0.02em] hover:brightness-105 transition-all shadow-[0_10px_28px_rgba(230,188,99,0.28)] cursor-pointer whitespace-nowrap"
                >
                  <span>Book Styling Call</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>

                <a
                  href="tel:+919876543210"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-[#F5E7CE]/28 bg-[#180608]/50 text-[#F7ECE0] text-[13px] sm:text-[13.5px] font-medium hover:border-[#E6BC63] hover:text-[#F5E1A8] transition-colors whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5 text-[#E6BC63]" />
                  <span>+91 98765 43210</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
