import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function HeritageBanner() {
  return (
    <section
      id="heritage"
      className="relative w-full min-h-[480px] sm:min-h-[540px] bg-[#1E0A0C] overflow-hidden"
    >
      <img
        src="/images/banner-heritage.jpg"
        alt="Indian woman draping crimson and antique gold Banarasi silk saree border in sunlit palace courtyard"
        className="absolute inset-0 w-full h-full object-cover object-[72%_25%]"
      />
      <div className="absolute inset-0 heritage-vignette" />

      <div className="relative z-10 max-w-[1800px] mx-auto min-h-[480px] sm:min-h-[540px] px-6 sm:px-10 lg:px-16 py-16 flex items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="max-w-[520px]"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-7 h-[1px] bg-[#DFBD80]" />
            <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#F0DEC0]">
              SIGNATURE EDITION · BANARAS
            </p>
          </div>
          <h2 className="font-serif text-[44px] sm:text-[60px] lg:text-[66px] text-[#FCF4E8] leading-[1.0] font-normal">
            Woven in Heritage,
            <br />
            Worn Forever.
          </h2>
          <p className="mt-5 text-[15px] text-[#E8DACB]/90 leading-relaxed max-w-[420px] font-light">
            Each pure Katan silk saree takes master weavers over 140 hours on traditional wooden
            handlooms — uniting antique gold zari with luminous crimson drapes.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a
              href="#trending"
              className="group inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-[#F3E4C9] text-[#1A0E0B] hover:bg-white transition-all shadow-[0_12px_30px_rgba(0,0,0,0.3)]"
            >
              <span className="font-serif text-[18px] font-medium">Explore Silk Archive</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <span className="text-[11px] tracking-[0.2em] uppercase text-[#DFBD80]/85">
              Silk Mark Certified
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
