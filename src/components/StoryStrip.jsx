import { motion } from 'framer-motion';

const STORIES = [
  { label: 'New In', image: '/images/cat-lehengas.jpg', tag: 'NEW', href: '#trending' },
  { label: 'Bridal', image: '/images/cat-bridal.jpg', href: '#occasions' },
  { label: 'Sarees', image: '/images/cat-sarees.jpg', href: '#categories' },
  { label: 'Anarkalis', image: '/images/cat-suits.jpg', href: '#categories' },
  { label: 'Haldi', image: '/images/occ-haldi.jpg', href: '#occasions' },
  { label: 'Mehendi', image: '/images/occ-mehendi.jpg', href: '#occasions' },
  { label: 'Sangeet', image: '/images/occ-sangeet.jpg', href: '#occasions' },
  { label: 'Reception', image: '/images/occ-reception.jpg', href: '#occasions' },
  { label: 'Gowns', image: '/images/cat-gowns.jpg', href: '#categories' },
  { label: 'Kurtas', image: '/images/cat-kurtas.jpg', tag: '48H SHIP', href: '#trending' },
];

export default function StoryStrip({ onSelectStory }) {
  return (
    <section className="bg-[#FCF9F4] border-b border-[#EAE0D2] py-5 sm:py-7">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-start justify-between gap-4 sm:gap-5 overflow-x-auto no-scrollbar pb-1">
          {STORIES.map((story, idx) => (
            <motion.a
              key={story.label}
              href={story.href}
              onClick={() => onSelectStory?.(story.label)}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.03 }}
              className="group flex flex-col items-center shrink-0 w-[74px] sm:w-[92px] text-center"
            >
              <div className="relative p-[2.5px] rounded-full bg-gradient-to-tr from-[#4A1219] via-[#C89B54] to-[#E9D1A1] group-hover:scale-105 transition-transform duration-300 shadow-[0_6px_16px_rgba(74,18,25,0.12)]">
                <div className="w-[64px] h-[64px] sm:w-[80px] sm:h-[80px] rounded-full overflow-hidden border-[2.5px] border-[#FCF9F4] bg-[#EDE4D6]">
                  <img
                    src={story.image}
                    alt={story.label}
                    className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                {story.tag && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 px-2 py-[2px] rounded-full bg-[#4A1219] text-[#F5E7CE] text-[8px] font-semibold tracking-[0.1em] uppercase whitespace-nowrap border border-[#FCF9F4]">
                    {story.tag}
                  </span>
                )}
              </div>
              <span className="mt-2.5 text-[11.5px] sm:text-[12px] font-medium text-[#2C1D19] group-hover:text-[#4A1219] transition-colors">
                {story.label}
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
