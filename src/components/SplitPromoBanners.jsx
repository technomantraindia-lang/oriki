import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

const BANNERS = [
  {
    eyebrow: 'THE FESTIVE EDIT',
    badge: '420+ Styles',
    titleLines: ['Festive', 'Elegance'],
    subtitle: 'Handwoven emerald silks & sunlit organza silhouettes for joyful gatherings.',
    cta: 'Shop Festive',
    href: '#trending',
    image: '/images/hero-saree.jpg',
    mobileImage: '/images/occ-mehendi.jpg',
    mobileObjPos: 'object-[50%_18%]',
    imgClass: 'object-[78%_18%]',
    bgClass: 'bg-[#1B120C]',
    fadeClass: 'from-[#1B120C]',
    glowColor: 'bg-[#C89B54]/18',
    scrim:
      'linear-gradient(90deg, rgba(20,13,9,0.92) 0%, rgba(22,14,9,0.74) 36%, rgba(22,14,9,0.22) 60%, rgba(20,13,9,0.04) 100%)',
  },
  {
    eyebrow: 'THE WEDDING COLLECTION',
    badge: 'Bridal Couture',
    titleLines: ['Bridal', 'Heirlooms'],
    subtitle: 'Royal velvet lehengas & pure zardozi veils crafted for your iconic day.',
    cta: 'Shop Wedding',
    href: '#occasions',
    image: '/images/cat-bridal.jpg',
    mobileObjPos: 'object-[50%_12%]',
    imgClass: 'object-[50%_15%] w-[60%] left-auto right-0',
    imgMask: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 18%, black 38%, black 100%)',
    bgClass: 'bg-[#2A080C]',
    fadeClass: 'from-[#2A080C]',
    glowColor: 'bg-[#B4533C]/16',
    scrim:
      'linear-gradient(90deg, rgba(36,7,11,0.92) 0%, rgba(38,8,12,0.72) 34%, rgba(38,8,12,0.08) 56%, rgba(30,7,10,0.06) 100%)',
  },
];

export default function SplitPromoBanners() {
  return (
    <section className="py-10 sm:py-16 bg-white">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 xl:gap-7">
          {BANNERS.map((banner, idx) => (
            <motion.a
              key={banner.eyebrow}
              href={banner.href}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              className={`group relative flex flex-col sm:block overflow-hidden rounded-2xl sm:aspect-[16/9] border border-[#E6D6C0] shadow-[0_14px_38px_rgba(32,14,10,0.1)] hover:shadow-[0_24px_52px_rgba(62,14,20,0.18)] transition-all duration-400 ${banner.bgClass}`}
            >
              {/* Mobile Top Unobstructed Portrait Image */}
              <div className="relative sm:hidden w-full h-[240px] overflow-hidden shrink-0">
                <img
                  src={banner.mobileImage || banner.image}
                  alt={banner.eyebrow}
                  className={`w-full h-full object-cover ${banner.mobileObjPos}`}
                />
                <div className={`absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t ${banner.fadeClass} to-transparent`} />
                <span className="absolute top-3.5 right-3.5 z-10 px-2.5 py-1 rounded-full bg-[#180A08]/65 backdrop-blur-xs border border-[#F2DAA3]/35 text-[9px] font-medium tracking-[0.16em] uppercase text-[#F5E3B3]">
                  {banner.badge}
                </span>
              </div>

              {/* Desktop Full-Height Seamless Portrait Photo */}
              <img
                src={banner.image}
                alt={banner.eyebrow}
                style={
                  banner.imgMask
                    ? { maskImage: banner.imgMask, WebkitMaskImage: banner.imgMask }
                    : undefined
                }
                className={`hidden sm:block absolute top-0 bottom-0 h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] ${
                  banner.imgMask ? '' : 'inset-0 w-full'
                } ${banner.imgClass}`}
              />

              {/* Desktop Warm Left-to-Right Editorial Scrim */}
              <div className="hidden sm:block absolute inset-0" style={{ background: banner.scrim }} />

              {/* Soft Radial Gold Ambient Glow behind Typography */}
              <div
                className={`pointer-events-none absolute -left-16 top-1/2 -translate-y-1/2 w-[360px] h-[360px] rounded-full blur-[90px] ${banner.glowColor}`}
              />

              {/* Delicate Inset Antique-Gold Hairline Frame */}
              <div className="pointer-events-none absolute inset-2.5 sm:inset-4 rounded-xl border border-[#F2DAA3]/22 group-hover:border-[#F2DAA3]/42 transition-colors duration-400" />

              {/* Desktop Top-Right Minimal Edition Badge */}
              <span className="hidden sm:inline-block absolute top-6 right-6 z-10 px-3 py-1 rounded-full bg-[#180A08]/55 backdrop-blur-xs border border-[#F2DAA3]/30 text-[9.5px] font-medium tracking-[0.18em] uppercase text-[#F5E3B3]">
                {banner.badge}
              </span>

              {/* Luxury Editorial Copy — Centered Clean Stack on Mobile, Left-Aligned on Desktop */}
              <div className="relative z-10 sm:h-full px-6 pt-3 pb-7 sm:py-0 sm:px-11 lg:px-13 flex flex-col items-center sm:items-start text-center sm:text-left justify-center sm:max-w-[50%]">
                <div className="inline-flex items-center gap-2 mb-2.5 sm:mb-3">
                  <Sparkles className="w-3 h-3 text-[#E5C175] shrink-0" />
                  <p className="text-[9.5px] sm:text-[10.5px] font-semibold tracking-[0.22em] sm:tracking-[0.26em] uppercase text-[#F0D59C] whitespace-nowrap">
                    {banner.eyebrow}
                  </p>
                </div>

                <h3 className="font-serif text-[36px] sm:text-[52px] xl:text-[58px] font-normal text-[#FCF5EA] leading-[1.0] tracking-[-0.01em] drop-shadow-[0_4px_18px_rgba(0,0,0,0.3)]">
                  {banner.titleLines[0]}{' '}
                  <br className="hidden sm:inline" />
                  <span className="italic text-[#F2D9A2]">{banner.titleLines[1]}</span>
                </h3>

                <div className="mt-3 sm:mt-4 sm:pl-3.5 sm:border-l-2 sm:border-[#C89B54]/75">
                  <p className="text-[13px] sm:text-[14.5px] text-[#EDE0CF]/90 leading-relaxed font-light max-w-[290px] sm:max-w-[260px]">
                    {banner.subtitle}
                  </p>
                </div>

                <div className="mt-5 sm:mt-7">
                  <span className="inline-flex items-center gap-2.5 px-7 py-2.5 sm:py-3 rounded-full bg-gradient-to-r from-[#E6CA8C] via-[#F4E2B6] to-[#DAB772] text-[#1D0C09] text-[13px] font-semibold tracking-[0.04em] shadow-[0_10px_26px_rgba(0,0,0,0.3)] group-hover:brightness-105 transition-all">
                    <span className="font-serif text-[17px] sm:text-[18px] font-semibold">{banner.cta}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
