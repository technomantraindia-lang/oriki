import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles, Phone, MapPin } from 'lucide-react';
import { ANNOUNCEMENTS } from '../data/catalog';

export default function AnnouncementBar({ onOpenStores }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-gradient-to-r from-[#360C12] via-[#53151D] to-[#360C12] text-[#F5E7CE] border-b border-[#C89B54]/30">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-10 h-8 sm:h-9 flex items-center justify-between text-[11px] tracking-[0.05em]">
        {/* Left subtle utility (desktop) */}
        <button
          onClick={onOpenStores}
          className="hidden lg:inline-flex items-center gap-1.5 text-[#E8D5B5]/85 hover:text-[#F7ECE0] transition-colors cursor-pointer whitespace-nowrap"
        >
          <MapPin className="w-3 h-3 text-[#DFBD80]" />
          <span>Boutique Locator</span>
        </button>

        {/* Center rotating announcement */}
        <div className="overflow-hidden flex items-center justify-center flex-1 px-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
              className="flex items-center gap-2 text-center truncate"
            >
              <Sparkles className="w-3 h-3 text-[#DFBD80] shrink-0 hidden sm:inline" />
              <span className="truncate font-normal">{ANNOUNCEMENTS[index]}</span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right subtle utility (desktop) */}
        <a
          href="tel:+919876543210"
          className="hidden lg:inline-flex items-center gap-1.5 text-[#E8D5B5]/85 hover:text-[#F7ECE0] transition-colors whitespace-nowrap"
        >
          <Phone className="w-3 h-3 text-[#DFBD80]" />
          <span>Bridal Helpdesk</span>
        </a>
      </div>
    </div>
  );
}
