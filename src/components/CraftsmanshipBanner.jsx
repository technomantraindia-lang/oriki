import { motion } from 'framer-motion';
import { ArrowRight, Video } from 'lucide-react';

const STATS = [
  { value: '140+', label: 'Hours of handwork per bridal ensemble' },
  { value: '350+', label: 'Master weavers & karigars across India' },
  { value: '25K+', label: 'Brides & patrons dressed worldwide' },
];

export default function CraftsmanshipBanner({ onOpenStores }) {
  return (
    <section className="py-16 sm:py-24 bg-[#140B09] text-[#F3E4C9]">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Editorial Photo Composition */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6 grid grid-cols-2 gap-4"
          >
            <div className="aspect-[3/4] rounded-xl overflow-hidden border border-[#C89B54]/25 translate-y-4">
              <img
                src="/images/cat-lehengas.jpg"
                alt="Handcrafted zardozi lehenga detail"
                className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="aspect-[3/4] rounded-xl overflow-hidden border border-[#C89B54]/25 -translate-y-4">
              <img
                src="/images/cat-sarees.jpg"
                alt="Pure Banarasi silk saree weave"
                className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
              />
            </div>
          </motion.div>

          {/* Storytelling Copy */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6 lg:pl-4"
          >
            <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#C89B54] mb-3">
              The Oriki Atelier
            </p>
            <h2 className="font-serif text-[40px] sm:text-[54px] text-[#F7ECE0] leading-[1.03] font-normal">
              Private Bridal Styling,
              <br />
              <span className="italic text-[#DFBD80]">From Anywhere.</span>
            </h2>
            <p className="mt-5 text-[15px] text-[#DDD0C0]/85 leading-relaxed max-w-[480px] font-light">
              Whether you are shopping from Mumbai, London, or Dubai, our senior bridal stylists
              walk you through drapes, custom sizing, and embroidery close-ups over a complimentary
              one-on-one video consultation.
            </p>

            {/* Stats */}
            <div className="mt-8 pt-8 border-t border-[#C89B54]/25 grid grid-cols-3 gap-5">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif text-[32px] sm:text-[38px] text-[#F3E4C9] leading-none">
                    {stat.value}
                  </p>
                  <p className="text-[11px] sm:text-[12px] text-[#CBBBA8] mt-2 leading-snug">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenStores}
                className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#F3E4C9] text-[#140B09] hover:bg-white transition-all cursor-pointer"
              >
                <Video className="w-4 h-4" />
                <span className="font-serif text-[18px] font-medium">Book Free Styling Call</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="#stores"
                className="text-xs tracking-[0.18em] uppercase text-[#DFBD80] hover:text-[#F3E4C9] border-b border-[#C89B54]/50 pb-1 transition-colors"
              >
                Visit Our Salons
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
