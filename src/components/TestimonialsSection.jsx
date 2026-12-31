import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';

function CornerFlourish({ className = '' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Crisp inner & outer corner brackets */}
      <path d="M4 60V12C4 7.58 7.58 4 12 4H60" stroke="#C5964E" strokeWidth="1.2" />
      <path d="M10 52V18C10 13.58 13.58 10 18 10H52" stroke="#D5B278" strokeWidth="0.7" />
      {/* Filigree lotus corner curve */}
      <path d="M4 22C13 22 22 13 22 4" stroke="#B9873E" strokeWidth="1.05" />
      <path
        d="M11 32C12 21 21 12 32 11"
        stroke="#C9A05D"
        strokeWidth="0.8"
        strokeDasharray="1.5 2.5"
      />
      {/* Corner 4-point star diamond centered at (14.5, 14.5) */}
      <path
        d="M14.5 7.5C14.8 11.4 17.6 14.2 21.5 14.5C17.6 14.8 14.8 17.6 14.5 21.5C14.2 17.6 11.4 14.8 7.5 14.5C11.4 14.2 14.2 11.4 14.5 7.5Z"
        fill="#C89B54"
        fillOpacity="0.24"
        stroke="#B5833B"
        strokeWidth="0.75"
      />
      <circle cx="14.5" cy="14.5" r="1.5" fill="#8E5F24" />
      <circle cx="38" cy="4" r="1.2" fill="#C89B54" />
      <circle cx="4" cy="38" r="1.2" fill="#C89B54" />
    </svg>
  );
}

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
  const [direction, setDirection] = useState(1);

  const visibleCount = 3;
  const total = BRIDE_REVIEWS.length;

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setStartIndex((prev) => (prev + 1) % total);
    }, 4000);
    return () => clearInterval(timer);
  }, [startIndex, total]);

  const handlePrev = () => {
    setDirection(-1);
    setStartIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setDirection(1);
    setStartIndex((prev) => (prev + 1) % total);
  };

  const visibleReviews = Array.from({ length: visibleCount }, (_, i) => {
    return BRIDE_REVIEWS[(startIndex + i) % total];
  });

  return (
    <section id="reviews" className="pt-12 pb-6 sm:pt-16 sm:pb-8 bg-[#FAF6F0]">
      <div className="max-w-[1800px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Royal Heritage Invite-Style Double-Bordered Frame */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative bg-gradient-to-b from-[#FDFBF6] via-[#FAF3E8] to-[#F5EBDC] border border-[#D4B483] rounded-[6px] p-[9px] shadow-[0_18px_48px_rgba(62,28,16,0.08)]"
        >
          {/* Inner Hairline Antique-Gold Frame */}
          <div className="relative overflow-hidden border border-[#C89B54]/60 rounded-[3px] px-4 pt-10 pb-8 sm:px-10 lg:px-12 lg:py-11">
            {/* Subtle Cotton-Paper Radial Glow */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 0%, rgba(255,255,255,0.75) 0%, rgba(250,243,232,0) 62%), radial-gradient(circle at 50% 100%, rgba(200,155,84,0.08) 0%, transparent 55%)',
              }}
            />

            {/* Subtle Embossed Lotus Medallion Watermark */}
            <svg
              viewBox="0 0 220 220"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] lg:w-[340px] lg:h-[340px] opacity-[0.04]"
            >
              <circle cx="110" cy="110" r="98" stroke="#4E0F1B" strokeWidth="1" strokeDasharray="3 5" />
              <circle cx="110" cy="110" r="72" stroke="#9A7440" strokeWidth="1" />
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                <path
                  key={deg}
                  d="M110 20C122 52 122 86 110 110C98 86 98 52 110 20Z"
                  stroke="#4E0F1B"
                  strokeWidth="1"
                  transform={`rotate(${deg} 110 110)`}
                />
              ))}
              <circle cx="110" cy="110" r="18" stroke="#9A7440" strokeWidth="1" />
            </svg>

            {/* Four Symmetrical Antique-Gold Corner Flourishes */}
            <CornerFlourish className="pointer-events-none absolute top-1.5 left-1.5 sm:top-2 sm:left-2 w-9 h-9 sm:w-14 sm:h-14" />
            <CornerFlourish className="pointer-events-none absolute top-1.5 right-1.5 sm:top-2 sm:right-2 w-9 h-9 sm:w-14 sm:h-14 -scale-x-100" />
            <CornerFlourish className="pointer-events-none absolute bottom-1.5 left-1.5 sm:bottom-2 sm:left-2 w-9 h-9 sm:w-14 sm:h-14 -scale-y-100" />
            <CornerFlourish className="pointer-events-none absolute bottom-1.5 right-1.5 sm:bottom-2 sm:right-2 w-9 h-9 sm:w-14 sm:h-14 -scale-x-100 -scale-y-100" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-0 items-center">
              {/* LEFT COLUMN: Centered Royal Summary on Mobile, Left Sidebar on Desktop */}
              <div className="lg:col-span-3 lg:pr-8 xl:pr-10 lg:border-r lg:border-[#D9BE95]/75 flex flex-col items-center text-center lg:items-start lg:text-left justify-center">
                {/* Tracked Eyebrow + Gold Lines */}
                <div className="inline-flex items-center gap-2.5 mb-2.5">
                  <span className="lg:hidden w-6 h-[1px] bg-[#C89B54]" />
                  <span className="text-[10px] sm:text-[10.5px] font-semibold tracking-[0.26em] uppercase text-[#9A7440] whitespace-nowrap">
                    Customer Reviews
                  </span>
                  <span className="w-6 lg:w-8 h-[1px] bg-[#C89B54]" />
                </div>

                {/* Grand Maroon Upright Serif Heading */}
                <h2 className="font-serif text-[34px] sm:text-[42px] xl:text-[48px] font-semibold text-[#4E0F1B] leading-[1.03] tracking-[-0.01em]">
                  Words from
                  <br className="hidden lg:inline" />{' '}
                  <span className="italic font-medium">our brides</span>
                </h2>

                {/* Score Row: 4.9 / 5 | 5 Gold Stars */}
                <div className="mt-3.5 flex items-center gap-3">
                  <div className="font-serif italic text-[#4E0F1B] leading-none flex items-baseline tabular-nums">
                    <span className="text-[32px] sm:text-[38px] lg:text-[40px] font-normal">4.9</span>
                    <span className="text-[16px] sm:text-[19px] font-normal ml-1 not-italic">/ 5</span>
                  </div>

                  <span className="w-[1px] h-6 bg-[#C89B54]/70" />

                  <div className="flex items-center gap-0.5" aria-label="4.9 out of 5 stars">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-[#B6843C] text-[#B6843C]"
                      />
                    ))}
                  </div>
                </div>

                {/* Italic Subtitle */}
                <p className="mt-1.5 font-serif italic text-[16px] lg:text-[17px] text-[#5C4338]">
                  Loved by 2,400+ real brides
                </p>

                {/* Underlined Link (desktop) */}
                <a
                  href="#reviews"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNext();
                  }}
                  className="hidden lg:inline-flex mt-4 items-center gap-1.5 text-[12px] font-semibold tracking-[0.12em] uppercase text-[#4E0F1B] border-b border-[#C89B54] pb-0.5 w-fit hover:text-[#7A1D2B] transition-colors"
                >
                  <span>More stories</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#B6843C]" />
                </a>

                {/* Desktop Controls (mobile controls sit cleanly below the card) */}
                <div className="hidden lg:flex mt-5 items-center gap-3.5">
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous reviews"
                      className="w-9 h-9 rounded-full border border-[#C89B54]/80 bg-[#FFFDF8]/70 text-[#4E0F1B] flex items-center justify-center hover:bg-[#4E0F1B] hover:border-[#4E0F1B] hover:text-[#FAF1E4] transition-all cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#C89B54]"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.6} />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next reviews"
                      className="w-9 h-9 rounded-full border border-[#C89B54]/80 bg-[#FFFDF8]/70 text-[#4E0F1B] flex items-center justify-center hover:bg-[#4E0F1B] hover:border-[#4E0F1B] hover:text-[#FAF1E4] transition-all cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#C89B54]"
                    >
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                    </button>
                  </div>

                  {/* Subtle Active Progress Dots */}
                  <div className="flex items-center gap-1.5" aria-label="Review slides">
                    {BRIDE_REVIEWS.map((r, idx) => {
                      const active = idx === startIndex;
                      return (
                        <button
                          key={r.author}
                          type="button"
                          onClick={() => {
                            setDirection(idx > startIndex ? 1 : -1);
                            setStartIndex(idx);
                          }}
                          aria-label={`Show reviews starting from ${r.author}`}
                          className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                            active
                              ? 'w-5 bg-[#4E0F1B]'
                              : 'w-1.5 bg-[#C89B54]/45 hover:bg-[#C89B54]'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* RIGHT COLUMN: Clean Single Full-Width Card on Mobile, 3 Equal Cards on Desktop */}
              <div className="lg:col-span-9 lg:pl-8 xl:pl-10 overflow-hidden py-1">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={startIndex}
                    initial={{ opacity: 0, x: direction * 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction * -24 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-4 xl:gap-5 items-stretch"
                  >
                    {visibleReviews.map((item, i) => (
                      <article
                        key={item.author}
                        className={`group h-full bg-gradient-to-b from-[#FFFDF9] to-[#FAF2E6] border border-[#D8BE94] rounded-[5px] p-[5px] shadow-[0_8px_24px_rgba(62,28,16,0.05)] hover:border-[#B8873D] hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(78,15,27,0.09)] transition-all duration-300 ${
                          i > 0 ? 'hidden md:block' : 'block'
                        }`}
                      >
                        {/* Inner Hairline Gold Border */}
                        <div className="relative h-full border border-[#C89B54]/45 rounded-[3px] p-5 flex flex-col justify-between">
                          {/* Subtle Antique-Gold Corner Dots */}
                          <span aria-hidden="true" className="absolute top-1.5 left-1.5 w-1 h-1 rotate-45 bg-[#C89B54]/70" />
                          <span aria-hidden="true" className="absolute top-1.5 right-1.5 w-1 h-1 rotate-45 bg-[#C89B54]/70" />
                          <span aria-hidden="true" className="absolute bottom-1.5 left-1.5 w-1 h-1 rotate-45 bg-[#C89B54]/70" />
                          <span aria-hidden="true" className="absolute bottom-1.5 right-1.5 w-1 h-1 rotate-45 bg-[#C89B54]/70" />

                          <div>
                            {/* Top Row: Stars + Ornate Quote Mark */}
                            <div className="flex items-center justify-between mb-3">
                              <div className="flex items-center gap-0.5">
                                {Array.from({ length: item.rating }).map((_, idxStar) => (
                                  <Star
                                    key={idxStar}
                                    className="w-3.5 h-3.5 fill-[#B6843C] text-[#B6843C]"
                                  />
                                ))}
                              </div>
                              <span
                                aria-hidden="true"
                                className="font-serif text-[32px] leading-none text-[#C89B54]/50 -mt-2 select-none"
                              >
                                ”
                              </span>
                            </div>

                            {/* Clean Readable Review Copy */}
                            <p className="text-[13.5px] sm:text-[14px] text-[#2B1A16] leading-[1.62] font-normal">
                              {item.quote}
                            </p>
                          </div>

                          {/* Hairline Gold Divider + Circular Bride Avatar & Signature */}
                          <footer className="mt-5 pt-4 border-t border-[#DFCAA8]/80 flex items-center gap-3">
                            <img
                              src={item.image}
                              alt={item.author}
                              className="w-11 h-11 rounded-full object-cover object-top border border-[#C89B54]/65 p-[1.5px] shrink-0 bg-[#FFFDF8]"
                            />
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <h3 className="font-serif text-[18px] font-semibold text-[#4E0F1B] leading-none whitespace-nowrap">
                                  {item.author}
                                </h3>
                                <CheckCircle2
                                  className="w-3.5 h-3.5 text-[#B6843C] shrink-0"
                                  strokeWidth={1.8}
                                  aria-label="Verified Bride"
                                />
                              </div>
                              <p className="text-[11px] tracking-[0.08em] uppercase text-[#8A6D49] mt-1">
                                {item.location}
                              </p>
                            </div>
                          </footer>
                        </div>
                      </article>
                    ))}
                  </motion.div>
                </AnimatePresence>

                {/* Mobile Centered Controls directly beneath the card */}
                <div className="flex lg:hidden mt-5 items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous review"
                    className="w-9 h-9 rounded-full border border-[#C89B54]/80 bg-[#FFFDF8]/80 text-[#4E0F1B] flex items-center justify-center hover:bg-[#4E0F1B] hover:text-[#FAF1E4] transition-all cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.6} />
                  </button>

                  <div className="flex items-center gap-1.5" aria-label="Review slides">
                    {BRIDE_REVIEWS.map((r, idx) => {
                      const active = idx === startIndex;
                      return (
                        <button
                          key={`mob-${r.author}`}
                          type="button"
                          onClick={() => {
                            setDirection(idx > startIndex ? 1 : -1);
                            setStartIndex(idx);
                          }}
                          aria-label={`Show review by ${r.author}`}
                          className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                            active
                              ? 'w-6 bg-[#4E0F1B]'
                              : 'w-1.5 bg-[#C89B54]/45 hover:bg-[#C89B54]'
                          }`}
                        />
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next review"
                    className="w-9 h-9 rounded-full border border-[#C89B54]/80 bg-[#FFFDF8]/80 text-[#4E0F1B] flex items-center justify-center hover:bg-[#4E0F1B] hover:text-[#FAF1E4] transition-all cursor-pointer"
                  >
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Symmetrical Footnote Line */}
            <div className="relative z-10 mt-6 lg:mt-8 pt-3 lg:pt-4 flex items-center justify-center gap-2.5 sm:gap-3 text-[9px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.26em] uppercase text-[#9E8158] text-center">
              <span className="h-[1px] w-6 sm:w-10 bg-gradient-to-r from-transparent to-[#C89B54]/65 shrink-0" />
              <span className="w-1.5 h-1.5 rotate-45 border border-[#B5833B] shrink-0" />
              <span className="whitespace-nowrap">Verified Bride Diaries</span>
              <span className="w-1.5 h-1.5 rotate-45 border border-[#B5833B] shrink-0" />
              <span className="h-[1px] w-6 sm:w-10 bg-gradient-to-l from-transparent to-[#C89B54]/65 shrink-0" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
