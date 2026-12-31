import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';

const BRIDE_REVIEWS = [
  {
    quote:
      'My maroon velvet bridal lehenga felt like an heirloom passed down for generations. Every zardozi motif caught the evening sunlight beautifully.',
    author: 'Ananya Deshmukh',
    location: 'Mumbai',
    image: '/images/cat-bridal.jpg',
    rating: 5,
  },
  {
    quote:
      'The private video styling session saved me weeks of store hopping. My emerald Mehendi lehenga arrived custom-tailored to the exact inch.',
    author: 'Meera Krishnan',
    location: 'Bengaluru',
    image: '/images/occ-mehendi.jpg',
    rating: 5,
  },
  {
    quote:
      'Ordered the rust Banarasi saree for my sister’s reception. The drape, zari lustre, and packaging felt straight out of a couture atelier.',
    author: 'Kavya Malhotra',
    location: 'New Delhi',
    image: '/images/cat-sarees.jpg',
    rating: 5,
  },
  {
    quote:
      'My champagne draped gown stole the show at our reception night. Lightweight, breathable, and finished with breathtaking hand embroidery.',
    author: 'Rhea Kapoor',
    location: 'Hyderabad',
    image: '/images/occ-reception.jpg',
    rating: 5,
  },
  {
    quote:
      'I wore the marigold organza saree for my Haldi ceremony and received endless compliments. Delivered right on schedule with perfect blouse fit.',
    author: 'Sneha Joshi',
    location: 'Jaipur',
    image: '/images/occ-haldi.jpg',
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const [startIndex, setStartIndex] = useState(0);

  const visibleCount = 3;
  const maxStart = BRIDE_REVIEWS.length - visibleCount;

  const handlePrev = () => {
    setStartIndex((prev) => (prev <= 0 ? maxStart : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev >= maxStart ? 0 : prev + 1));
  };

  const visibleReviews = Array.from({ length: visibleCount }, (_, i) => {
    return BRIDE_REVIEWS[(startIndex + i) % BRIDE_REVIEWS.length];
  });

  return (
    <section className="py-12 sm:py-18 bg-[#FCF8F2] border-y border-[#ECE3D5]">
      <div className="max-w-[1800px] mx-auto px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 items-center">
          {/* LEFT COLUMN: Editorial Summary & Carousel Controls */}
          <div className="lg:col-span-3 lg:pr-9 xl:pr-11 lg:border-r lg:border-[#DDD1BE] flex flex-col justify-center">
            {/* Tracked Eyebrow + Gold Line */}
            <div className="flex items-center gap-3 mb-3">
              <span className="text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#58111C] whitespace-nowrap">
                Customer Reviews
              </span>
              <span className="w-9 h-[1px] bg-[#A7823B]" />
            </div>

            {/* Grand Maroon Upright Serif Heading */}
            <h2 className="font-serif text-[40px] sm:text-[46px] xl:text-[50px] font-semibold text-[#58111C] leading-[1.02] tracking-[-0.01em]">
              Words from
              <br />
              our brides
            </h2>

            {/* Score Row: 4.9 / 5 | 5 Gold Stars */}
            <div className="mt-4 flex items-center gap-3">
              <div className="font-serif italic text-[#58111C] leading-none flex items-baseline">
                <span className="text-[38px] sm:text-[42px] font-normal">4.9</span>
                <span className="text-[19px] sm:text-[21px] font-normal ml-1 not-italic">/ 5</span>
              </div>

              <span className="w-[1px] h-7 bg-[#A7823B]/65" />

              <div className="flex items-center gap-0.5" aria-label="4.9 out of 5 stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-[#A98233] text-[#A98233]"
                  />
                ))}
              </div>
            </div>

            {/* Italic Subtitle */}
            <p className="mt-2 font-serif italic text-[17px] text-[#3B2823]">
              Loved by 2,400+ real brides
            </p>

            {/* Underlined Link */}
            <a
              href="#stores"
              className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#3B211E] border-b border-[#A7823B] pb-0.5 w-fit hover:text-[#58111C] transition-colors"
            >
              <span>Read all reviews</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            {/* Circular Outlined Prev / Next Controls */}
            <div className="mt-5 flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous reviews"
                className="w-9 h-9 rounded-full border border-[#A7823B]/65 text-[#58111C] flex items-center justify-center hover:bg-[#58111C] hover:border-[#58111C] hover:text-[#FCF8F2] transition-all cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#A7823B]"
              >
                <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.6} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next reviews"
                className="w-9 h-9 rounded-full border border-[#A7823B]/65 text-[#58111C] flex items-center justify-center hover:bg-[#58111C] hover:border-[#58111C] hover:text-[#FCF8F2] transition-all cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#A7823B]"
              >
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: 3 Compact Hairline-Bordered Ivory Review Cards */}
          <div className="lg:col-span-9 lg:pl-9 xl:pl-11">
            <AnimatePresence mode="wait">
              <motion.div
                key={startIndex}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 md:grid-cols-3 gap-4 xl:gap-5"
              >
                {visibleReviews.map((item) => (
                  <article
                    key={item.author}
                    className="bg-[#FCF8F2] border border-[#D7CCB8] rounded-md p-5 sm:p-6 flex flex-col justify-between hover:border-[#A7823B] hover:shadow-[0_10px_24px_rgba(88,17,28,0.06)] transition-all duration-300"
                  >
                    <div>
                      {/* 5 Antique Gold Stars */}
                      <div className="flex items-center gap-0.5 mb-3.5">
                        {Array.from({ length: item.rating }).map((_, i) => (
                          <Star
                            key={i}
                            className="w-3.5 h-3.5 fill-[#A98233] text-[#A98233]"
                          />
                        ))}
                      </div>

                      {/* Clean Readable Review Copy */}
                      <p className="text-[13.5px] sm:text-[14px] text-[#2B1F1C] leading-[1.6] font-normal">
                        {item.quote}
                      </p>
                    </div>

                    {/* Hairline Divider + Compact Circular Bride Avatar & Signature */}
                    <footer className="mt-5 pt-4 border-t border-[#E0D6C6] flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.author}
                        className="w-11 h-11 rounded-full object-cover object-top border border-[#D8CBB6] shrink-0 bg-[#EFE6D8]"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <h3 className="font-serif text-[18px] font-semibold text-[#58111C] leading-none truncate">
                            {item.author}
                          </h3>
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-[#A7823B] shrink-0"
                            strokeWidth={1.8}
                            aria-label="Verified Bride"
                          />
                        </div>
                        <p className="text-[12px] text-[#6B5A53] mt-0.5">{item.location}</p>
                      </div>
                    </footer>
                  </article>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
