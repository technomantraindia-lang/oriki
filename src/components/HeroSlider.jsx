import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, ArrowDown, Sparkles } from 'lucide-react';
import { HERO_SLIDES } from '../data/catalog';

const SLIDE_LABELS = ['Bridal Lehengas', 'Banarasi Sarees', 'Festive Anarkalis'];
const AUTO_SCROLL_MS = 4500;

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [autoPlay, setAutoPlay] = useState(true);
  const heroRef = useRef(null);

  // Silky scroll-linked parallax animations
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.09]);
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '-24%']);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);
  const bottomOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);

  // Continuous smooth auto-scroll (does NOT freeze just because mouse rests on hero)
  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, AUTO_SCROLL_MS);
    return () => clearInterval(timer);
  }, [autoPlay, current]);

  const goTo = (idx) => {
    setDirection(idx > current ? 1 : -1);
    setCurrent(idx);
  };

  const goPrev = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goNext = () => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const slide = HERO_SLIDES[current];
  const nextIndex = (current + 1) % HERO_SLIDES.length;
  const nextSlide = HERO_SLIDES[nextIndex];

  return (
    <section
      ref={heroRef}
      className="relative w-full h-[88vh] sm:h-[92vh] min-h-[600px] max-h-[860px] bg-[#1A0A08] overflow-hidden"
      aria-label="Featured Collections"
    >
      {/* Full-bleed Horizontal Auto-Scrolling Parallax Background */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 will-change-transform"
      >
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={slide.id}
            custom={direction}
            initial={{ x: direction > 0 ? '100%' : '-100%', opacity: 0.85 }}
            animate={{ x: '0%', opacity: 1 }}
            exit={{ x: direction > 0 ? '-100%' : '100%', opacity: 0.85 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <img
              src={slide.image}
              alt={slide.alt}
              className="w-full h-full object-cover object-[76%_18%] sm:object-[74%_18%]"
            />
          </motion.div>
        </AnimatePresence>

        {/* Subtle warm golden ambient glow on left-middle so darkness feels rich, never flat */}
        <div className="pointer-events-none absolute -left-32 top-1/3 w-[560px] h-[560px] rounded-full bg-[#C89B54]/12 blur-[120px]" />

        {/* Balanced top, left, and bottom scrims */}
        <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#140907]/78 via-[#140907]/30 to-transparent" />
        <div className="absolute inset-0 hero-vignette" />
        <div className="absolute inset-0 hero-bottom-fade" />
      </motion.div>

      {/* Subtle Couture Inner Corner Frame Lines (desktop editorial polish) */}
      <div className="pointer-events-none hidden lg:block absolute inset-x-8 top-24 bottom-24 border-x border-[#F5E7CE]/[0.08]" />

      {/* Main Editorial Foreground Content (scrolls smoothly upward with parallax fade) */}
      <motion.div
        style={{ y: copyY, opacity: copyOpacity }}
        className="relative z-10 max-w-[1800px] mx-auto h-full px-6 sm:px-10 lg:px-16 pt-20 pb-28 sm:py-0 flex items-end sm:items-center justify-between gap-10 will-change-transform"
      >
        {/* Left Column: Grand Typography + CTA + Editorial Details */}
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id + '-text'}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[590px]"
          >
            {/* Eyebrow badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#F5E7CE]/[0.09] border border-[#DFBD80]/30 backdrop-blur-xs mb-5 sm:mb-6">
              <Sparkles className="w-3 h-3 text-[#E5C175]" />
              <span className="text-[10.5px] font-medium tracking-[0.26em] uppercase text-[#F5E4BE]">
                {slide.eyebrow} · 2026
              </span>
            </div>

            {/* Grand Editorial Serif Headline */}
            <h1
              className={`font-serif font-normal text-[52px] sm:text-[72px] lg:text-[90px] leading-[0.95] tracking-[-0.02em] drop-shadow-[0_6px_28px_rgba(0,0,0,0.3)] ${
                slide.timelessStyle ? 'italic text-[#F2DFB4]' : 'text-[#FCF4E8]'
              }`}
            >
              {slide.titleLine1}
              <br />
              <span className="text-[#F1D8A8]">{slide.titleLine2}</span>
            </h1>

            {/* Subtitle with vertical antique gold bar */}
            <div className="mt-5 sm:mt-6 pl-4 border-l-2 border-[#C89B54]/75">
              <p className="text-[15px] sm:text-[17.5px] text-[#F1E4D2]/92 font-light max-w-[420px] leading-relaxed">
                {slide.subtitle}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 sm:mt-9 flex flex-wrap items-center gap-4 sm:gap-5">
              <a
                href={slide.ctaHref}
                className={`group inline-flex items-center gap-3 px-8 py-3.5 text-[#1A0E0B] transition-all duration-300 shadow-[0_14px_34px_rgba(0,0,0,0.34)] ${
                  slide.timelessStyle
                    ? 'rounded-[4px] bg-gradient-to-r from-[#E6CA8B] via-[#F4E1B2] to-[#DAB771] hover:brightness-105'
                    : 'rounded-full bg-[#F5E7CE] hover:bg-white'
                }`}
              >
                <span className="font-serif text-[19px] sm:text-[20px] font-medium tracking-[0.01em]">
                  {slide.cta}
                </span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href="#occasions"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#F5E7CE]/35 bg-[#1A0A08]/25 backdrop-blur-xs text-[11px] font-medium tracking-[0.18em] uppercase text-[#F5E7CE] hover:bg-[#F5E7CE]/15 hover:border-[#DFBD80] transition-all"
              >
                Shop Occasions
              </a>
            </div>

            {/* Subtle Craft & Service Micro-Strip */}
            <div className="hidden sm:flex items-center gap-5 mt-10 text-[11px] tracking-[0.12em] uppercase text-[#E4D3BC]/75">
              <span>Handcrafted Zari</span>
              <span className="w-1 h-1 rounded-full bg-[#C89B54]" />
              <span>Custom Tailoring</span>
              <span className="w-1 h-1 rounded-full bg-[#C89B54]" />
              <span>Global Shipping</span>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Right Bottom-Aligned Floating Next-Slide Preview Card (desktop luxury touch!) */}
        <button
          type="button"
          onClick={goNext}
          className="hidden xl:flex items-center gap-3.5 self-end mb-16 p-2 pr-4 rounded-xl bg-[#1A0B08]/58 backdrop-blur-md border border-[#DFBD80]/30 hover:border-[#F5E4BE]/70 hover:bg-[#1A0B08]/78 transition-all duration-300 group cursor-pointer text-left shadow-[0_18px_38px_rgba(0,0,0,0.36)] outline-none focus-visible:ring-2 focus-visible:ring-[#DFBD80]"
        >
          <div className="w-14 h-16 rounded-lg overflow-hidden shrink-0 border border-[#DFBD80]/35">
            <img
              src={nextSlide.image}
              alt={nextSlide.titleLine1}
              className="w-full h-full object-cover object-[76%_18%] group-hover:scale-110 transition-transform duration-500"
            />
          </div>
          <div>
            <p className="text-[9px] tracking-[0.22em] uppercase text-[#DFBD80]">Up Next</p>
            <p className="font-serif text-[18px] text-[#FCF4E8] leading-tight mt-0.5">
              {SLIDE_LABELS[nextIndex]}
            </p>
            <span className="inline-flex items-center gap-1 text-[10px] tracking-[0.1em] text-[#E6D5BE]/80 mt-0.5">
              View <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </span>
          </div>
        </button>
      </motion.div>

      {/* Bottom Controls: Slide Progress Tabs + Scroll Indicator + Arrows */}
      <motion.div
        style={{ opacity: bottomOpacity }}
        className="absolute bottom-0 inset-x-0 z-20"
      >
        <div className="max-w-[1800px] mx-auto px-6 sm:px-10 lg:px-16 pb-6 sm:pb-7 flex items-end justify-between gap-4">
          {/* Interactive Editorial Slide Tabs */}
          <div className="flex items-center gap-5 sm:gap-8">
            {HERO_SLIDES.map((s, idx) => {
              const active = idx === current;
              return (
                  <button
                  key={s.id}
                  type="button"
                  onClick={() => goTo(idx)}
                  className="group text-left outline-none focus-visible:ring-1 focus-visible:ring-[#DFBD80] rounded-sm cursor-pointer"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className={`text-[10.5px] tracking-[0.18em] font-medium transition-colors ${
                        active ? 'text-[#F5E7CE]' : 'text-[#F5E7CE]/50 group-hover:text-[#F5E7CE]/80'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className={`hidden sm:inline text-[11px] tracking-[0.14em] uppercase transition-colors ${
                        active ? 'text-[#F5E7CE]' : 'text-[#F5E7CE]/50 group-hover:text-[#F5E7CE]/80'
                      }`}
                    >
                      {SLIDE_LABELS[idx]}
                    </span>
                  </div>
                  <div className="w-12 sm:w-32 h-[2px] bg-[#F5E7CE]/25 rounded-full overflow-hidden">
                    {active && autoPlay ? (
                      <div
                        key={`prog-${current}`}
                        className="h-full bg-[#E5C175] hero-progress-fill"
                      />
                    ) : active ? (
                      <div className="h-full w-full bg-[#E5C175]" />
                    ) : null}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Animated Scroll Down Indicator (desktop center) */}
          <a
            href="#categories"
            aria-label="Scroll to explore"
            className="hidden lg:inline-flex flex-col items-center gap-1.5 text-[#F5E7CE]/75 hover:text-[#F5E7CE] transition-colors pb-0.5"
          >
            <span className="text-[9.5px] tracking-[0.28em] uppercase">Scroll</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="w-3.5 h-3.5 text-[#DFBD80]" />
            </motion.span>
          </a>

          {/* Play/Pause + Prev / Next Arrows */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setAutoPlay((v) => !v)}
              aria-label={autoPlay ? 'Pause auto-scroll' : 'Play auto-scroll'}
              className="px-3 h-9 rounded-full border border-[#F5E7CE]/35 bg-[#1C0C09]/40 backdrop-blur-xs text-[#F5E7CE] text-[10px] tracking-[0.14em] uppercase hover:bg-[#F5E7CE] hover:text-[#140B09] transition-all cursor-pointer hidden sm:inline-flex items-center"
            >
              {autoPlay ? 'Auto' : 'Paused'}
            </button>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="w-9 h-9 rounded-full border border-[#F5E7CE]/35 bg-[#1C0C09]/40 backdrop-blur-xs text-[#F5E7CE] flex items-center justify-center hover:bg-[#F5E7CE] hover:text-[#140B09] transition-all cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-[#DFBD80]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="w-9 h-9 rounded-full border border-[#F5E7CE]/35 bg-[#1C0C09]/40 backdrop-blur-xs text-[#F5E7CE] flex items-center justify-center hover:bg-[#F5E7CE] hover:text-[#140B09] transition-all cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-[#DFBD80]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
