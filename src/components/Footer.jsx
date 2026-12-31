import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Instagram, Facebook, Youtube, Mail, Phone, MessageCircle, ShieldCheck, Landmark, Banknote, ChevronDown } from 'lucide-react';
import { POPULAR_SEARCHES } from '../data/catalog';

const COLLECTIONS = [
  'Banarasi Silk Sarees',
  'Bridal Velvet Lehengas',
  'Anarkali Salwar Suits',
  'Chanderi Kurta Sets',
  'Reception Gowns',
  'Haldi & Mehendi Edit',
  'Ready to Ship',
];

const CUSTOMER_CARE = [
  'Track Your Order',
  'Size & Measurement Guide',
  'Shipping & Delivery',
  'Returns & Exchanges',
  'Custom Tailoring Info',
  'Bridal Consultation',
  'FAQs',
];

const ABOUT_ORIKI = [
  'Our Story',
  'Artisan Craftsmanship',
  'Flagship Boutiques',
  'Real Brides Journal',
  'Own an Oriki Franchise',
  'Privacy Policy',
  'Terms & Conditions',
];

// Authentic full-color vector payment badges
function PaymentBadges() {
  const pill =
    'h-8 px-2.5 rounded-[5px] bg-white border border-white/80 shadow-xs inline-flex items-center justify-center shrink-0';

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {/* UPI */}
      <span className={pill} aria-label="UPI">
        <svg viewBox="0 0 54 20" className="h-4 w-auto">
          <text x="1" y="15" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" fontSize="14" fill="#3B3B3B" letterSpacing="-0.5">
            UPI
          </text>
          <path d="M35 3 L43 10 L35 17 L37.5 10 Z" fill="#F37920" />
          <path d="M41 3 L49 10 L41 17 L43.5 10 Z" fill="#097939" />
        </svg>
      </span>

      {/* VISA */}
      <span className={pill} aria-label="Visa">
        <svg viewBox="0 0 52 20" className="h-4 w-auto">
          <text
            x="2"
            y="16"
            fontFamily="Georgia, serif"
            fontStyle="italic"
            fontWeight="900"
            fontSize="16"
            fill="#1A1F71"
            letterSpacing="0.5"
          >
            VISA
          </text>
        </svg>
      </span>

      {/* Mastercard */}
      <span className={pill} aria-label="Mastercard">
        <svg viewBox="0 0 36 22" className="h-4.5 w-auto">
          <circle cx="13" cy="11" r="8.5" fill="#EB001B" />
          <circle cx="23" cy="11" r="8.5" fill="#F79E1B" />
          <path d="M18 4.4 A8.5 8.5 0 0 1 18 17.6 A8.5 8.5 0 0 1 18 4.4 Z" fill="#FF5F00" />
        </svg>
      </span>

      {/* RuPay */}
      <span className={pill} aria-label="RuPay">
        <svg viewBox="0 0 66 20" className="h-4 w-auto">
          <text
            x="1"
            y="15"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontStyle="italic"
            fontWeight="800"
            fontSize="13.5"
            fill="#094A8F"
          >
            RuPay
          </text>
          <path d="M51 3 L58 10 L51 17 L53.5 10 Z" fill="#F37920" />
          <path d="M56 3 L63 10 L56 17 L58.5 10 Z" fill="#097939" />
        </svg>
      </span>

      {/* Net Banking */}
      <span className={`${pill} gap-1.5 text-[10.5px] font-bold text-[#0D5CA8]`} aria-label="Net Banking">
        <Landmark className="w-3.5 h-3.5 text-[#0D5CA8]" strokeWidth={2.2} />
        <span>Net Banking</span>
      </span>

      {/* Cash on Delivery */}
      <span className={`${pill} gap-1.5 text-[10.5px] font-bold text-[#147A3C]`} aria-label="Cash on Delivery">
        <Banknote className="w-3.5 h-3.5 text-[#147A3C]" strokeWidth={2.2} />
        <span>COD</span>
      </span>
    </div>
  );
}

// Ornate symmetrical diamond filigree corner motif matching reference top line
function CornerOrnament() {
  return (
    <svg viewBox="0 0 36 36" fill="none" className="w-7 h-7 sm:w-8 sm:h-8 text-[#DFBD7A] shrink-0" aria-hidden="true">
      <path d="M18 4 C20 11, 25 16, 32 18 C25 20, 20 25, 18 32 C16 25, 11 20, 4 18 C11 16, 16 11, 18 4 Z" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="18" cy="18" r="2.2" fill="currentColor" />
      <circle cx="18" cy="9.5" r="0.9" fill="currentColor" />
      <circle cx="18" cy="26.5" r="0.9" fill="currentColor" />
      <circle cx="9.5" cy="18" r="0.9" fill="currentColor" />
      <circle cx="26.5" cy="18" r="0.9" fill="currentColor" />
    </svg>
  );
}

// Crisp Oriki brand diamond emblem
function OrikiDiamondCrest({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <path d="M18 3 C20.5 11, 25 15.5, 33 18 C25 20.5, 20.5 25, 18 33 C15.5 25, 11 20.5, 3 18 C11 15.5, 15.5 11, 18 3 Z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M18 10 C19.3 14.3, 21.7 16.7, 26 18 C21.7 19.3, 19.3 21.7, 18 26 C16.7 21.7, 14.3 19.3, 10 18 C14.3 16.7, 16.7 14.3, 18 10 Z" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="18" cy="18" r="2" fill="currentColor" />
    </svg>
  );
}

// Subtle botanical floral vine motif on far left margin
function LeftBotanicalPattern() {
  return (
    <svg
      viewBox="0 0 180 420"
      fill="none"
      className="pointer-events-none hidden lg:block absolute left-0 top-12 h-[340px] w-auto text-[#C89B54]/[0.11]"
      aria-hidden="true"
    >
      <path d="M12 410 C30 330, 62 280, 36 210 C10 140, 48 90, 26 12" stroke="currentColor" strokeWidth="1.6" />
      <path d="M40 278 C82 260, 104 226, 98 194 C68 202, 46 232, 40 278 Z" stroke="currentColor" strokeWidth="1.2" />
      <path d="M34 198 C68 172, 92 142, 80 108 C52 122, 34 156, 34 198 Z" stroke="currentColor" strokeWidth="1.2" />
      <path d="M32 346 C72 340, 106 318, 114 292 C82 286, 48 308, 32 346 Z" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="96" cy="126" r="26" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" />
      <circle cx="96" cy="126" r="10" stroke="currentColor" strokeWidth="1" />
      <circle cx="72" cy="236" r="18" stroke="currentColor" strokeWidth="1" strokeDasharray="2 4" />
      <path d="M18 118 C-6 102, -4 68, 22 52 C38 74, 34 102, 18 118 Z" stroke="currentColor" strokeWidth="1.2" />
      <path d="M26 244 C0 226, 2 192, 26 178 C40 198, 38 228, 26 244 Z" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

function MobileAccordion({ title, defaultOpen = false, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-[#DFBD7A]/22">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full py-3.5 flex items-center justify-between text-left cursor-pointer"
        aria-expanded={open}
      >
        <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#E5C175]">
          {title}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-[#DFBD7A] transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          strokeWidth={1.7}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-4 pt-1">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-[#3A0A12] via-[#2C070D] to-[#230509] text-[#F2E5D3] overflow-hidden">
      <LeftBotanicalPattern />

      {/* Subtle Ornate Gold Top Border Line with Left & Right Filigree Diamonds */}
      <div className="relative z-10 max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-10 pt-5">
        <div className="flex items-center gap-2 sm:gap-3">
          <CornerOrnament />
          <div className="flex-1 h-[1px] bg-gradient-to-r from-[#DFBD7A]/80 via-[#C89B54]/70 to-[#DFBD7A]/80" />
          <CornerOrnament />
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="relative z-10 max-w-[1800px] mx-auto px-5 sm:px-8 lg:px-16 pt-9 sm:pt-12 pb-9 sm:pb-12">
        {/* MOBILE-ONLY Luxury Centered Brand + Compact Accordions + Quick Contact Row */}
        <div className="sm:hidden flex flex-col">
          {/* Centered Brand Block */}
          <div className="flex flex-col items-center text-center pb-7 border-b border-[#DFBD7A]/22">
            <a href="#" className="inline-flex items-center gap-3 group">
              <OrikiDiamondCrest className="w-9 h-9 text-[#E5C175]" />
              <div className="text-left">
                <span className="font-serif text-[32px] font-medium tracking-[0.2em] text-[#FCF4E8] leading-none block">
                  ORIKI
                </span>
                <span className="text-[9px] tracking-[0.32em] uppercase text-[#DFBD7A] block mt-1">
                  Modern Heirlooms
                </span>
              </div>
            </a>

            <p className="text-[13px] text-[#EAD8C3]/85 mt-4 leading-[1.65] max-w-[320px] font-light">
              Handcrafted Banarasi silk sarees, royal velvet lehengas &amp; heirloom occasion wear.
            </p>

            {/* Social Gold-Outlined Circles */}
            <div className="flex items-center gap-3 mt-5">
              {[
                { Icon: Instagram, label: 'Instagram' },
                { Icon: Facebook, label: 'Facebook' },
                { Icon: Youtube, label: 'YouTube' },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-[#DFBD7A]/60 flex items-center justify-center text-[#F5E3B3] hover:bg-[#DFBD7A] hover:text-[#2B060B] transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Contact Action Pills (always visible!) */}
          <div className="grid grid-cols-3 gap-2 py-5 border-b border-[#DFBD7A]/22">
            <a
              href="tel:+919876543210"
              className="flex flex-col items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-[#4A111A]/45 border border-[#DFBD7A]/25 text-[#F5E7CE] text-[10.5px] font-medium"
            >
              <Phone className="w-4 h-4 text-[#E5C175]" />
              <span>Call Us</span>
            </a>
            <a
              href="#"
              className="flex flex-col items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-[#4A111A]/45 border border-[#DFBD7A]/25 text-[#F5E7CE] text-[10.5px] font-medium"
            >
              <MessageCircle className="w-4 h-4 text-[#E5C175]" />
              <span>WhatsApp</span>
            </a>
            <a
              href="mailto:care@oriki.in"
              className="flex flex-col items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-[#4A111A]/45 border border-[#DFBD7A]/25 text-[#F5E7CE] text-[10.5px] font-medium"
            >
              <Mail className="w-4 h-4 text-[#E5C175]" />
              <span>Email</span>
            </a>
          </div>

          {/* Sleek Collapsible Link Accordions */}
          <MobileAccordion title="Collections">
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-[13px]">
              {COLLECTIONS.map((link) => (
                <li key={link}>
                  <a href="#categories" className="text-[#F0E1CF]/88 hover:text-[#F5E1A8]">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </MobileAccordion>

          <MobileAccordion title="Customer Care">
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-[13px]">
              {CUSTOMER_CARE.map((link) => (
                <li key={link}>
                  <a href="#stores" className="text-[#F0E1CF]/88 hover:text-[#F5E1A8]">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </MobileAccordion>

          <MobileAccordion title="About Oriki">
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-[13px]">
              {ABOUT_ORIKI.map((link) => (
                <li key={link}>
                  <a href="#heritage" className="text-[#F0E1CF]/88 hover:text-[#F5E1A8]">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </MobileAccordion>

          {/* Compact Popular Searches Pill Strip on Mobile */}
          <div className="pt-6">
            <p className="text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#E5C175] mb-3 text-center">
              Popular Searches
            </p>
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {POPULAR_SEARCHES.slice(0, 8).map((term) => (
                <a
                  key={term}
                  href="#trending"
                  className="px-2.5 py-1 rounded-full border border-[#DFBD7A]/28 bg-[#4A111A]/35 text-[11px] text-[#EAD8C3]/90 hover:border-[#E5C175] hover:text-[#F5E1A8] transition-colors"
                >
                  {term}
                </a>
              ))}
            </div>
          </div>

          <p className="text-[11px] text-[#DFCEB9]/70 text-center mt-5">
            Mon – Sun · 10:30 AM – 7:30 PM IST
          </p>
        </div>

        {/* DESKTOP / TABLET GRID (unchanged!) */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 pr-0 lg:pr-10">
            <a href="#" className="inline-flex items-center gap-3.5 group">
              <OrikiDiamondCrest className="w-10 h-10 text-[#E5C175] transition-transform duration-500 group-hover:rotate-45" />
              <div>
                <span className="font-serif text-[36px] font-medium tracking-[0.22em] text-[#FCF4E8] leading-none block">
                  ORIKI
                </span>
                <span className="text-[10px] tracking-[0.34em] uppercase text-[#DFBD7A] block mt-1.5">
                  Modern Heirlooms
                </span>
              </div>
            </a>

            <p className="text-[14px] text-[#EAD8C3]/90 mt-6 leading-[1.7] max-w-[380px] font-light">
              Celebrating Indian heritage through modern heirloom silhouettes. Handcrafted silk
              sarees, velvet bridal lehengas, and occasion wear tailored to be remembered.
            </p>

            {/* Social Gold-Outlined Circles */}
            <div className="flex items-center gap-3 mt-7">
              {[
                { Icon: Instagram, label: 'Instagram' },
                { Icon: Facebook, label: 'Facebook' },
                { Icon: Youtube, label: 'YouTube' },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-10 h-10 rounded-full border border-[#DFBD7A]/60 flex items-center justify-center text-[#F5E3B3] hover:bg-[#DFBD7A] hover:text-[#2B060B] transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Collections */}
          <div className="lg:col-span-2">
            <h4 className="text-[11.5px] font-semibold tracking-[0.2em] uppercase text-[#E5C175] mb-5">
              Collections
            </h4>
            <ul className="space-y-2.5 text-[14px]">
              {COLLECTIONS.map((link) => (
                <li key={link}>
                  <a href="#categories" className="text-[#F0E1CF]/90 hover:text-[#F5E1A8] transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div className="lg:col-span-2">
            <h4 className="text-[11.5px] font-semibold tracking-[0.2em] uppercase text-[#E5C175] mb-5">
              Customer Care
            </h4>
            <ul className="space-y-2.5 text-[14px]">
              {CUSTOMER_CARE.map((link) => (
                <li key={link}>
                  <a href="#stores" className="text-[#F0E1CF]/90 hover:text-[#F5E1A8] transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* About Oriki */}
          <div className="lg:col-span-2">
            <h4 className="text-[11.5px] font-semibold tracking-[0.2em] uppercase text-[#E5C175] mb-5">
              About Oriki
            </h4>
            <ul className="space-y-2.5 text-[14px]">
              {ABOUT_ORIKI.map((link) => (
                <li key={link}>
                  <a href="#heritage" className="text-[#F0E1CF]/90 hover:text-[#F5E1A8] transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Get in Touch */}
          <div className="lg:col-span-2">
            <h4 className="text-[11.5px] font-semibold tracking-[0.2em] uppercase text-[#E5C175] mb-5">
              Get in Touch
            </h4>
            <div className="space-y-3.5 text-[14px]">
              <a
                href="tel:+919876543210"
                className="flex items-center gap-2.5 text-[#F0E1CF]/92 hover:text-[#F5E1A8] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#DFBD7A] shrink-0" />
                <span>+91 98765 43210</span>
              </a>
              <a
                href="#"
                className="flex items-center gap-2.5 text-[#F0E1CF]/92 hover:text-[#F5E1A8] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#DFBD7A] shrink-0" />
                <span>WhatsApp Styling Desk</span>
              </a>
              <a
                href="mailto:care@oriki.in"
                className="flex items-center gap-2.5 text-[#F0E1CF]/92 hover:text-[#F5E1A8] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#DFBD7A] shrink-0" />
                <span>care@oriki.in</span>
              </a>
              <p className="text-[12px] text-[#DFCEB9]/80 pt-1">
                Mon – Sun · 10:30 AM – 7:30 PM IST
              </p>
            </div>
          </div>
        </div>

        {/* Desktop Clean Thin Gold Horizontal Divider + Popular Searches */}
        <div className="hidden sm:block">
          <div className="mt-12 mb-7 h-[1px] bg-gradient-to-r from-[#C89B54]/20 via-[#DFBD7A]/65 to-[#C89B54]/20" />

          <div>
            <p className="text-[11.5px] font-semibold tracking-[0.22em] uppercase text-[#E5C175] mb-3">
              Popular Searches
            </p>
            <p className="text-[13px] text-[#E6D4BF]/88 leading-[2]">
              {POPULAR_SEARCHES.map((term, i) => (
                <span key={term}>
                  <a href="#trending" className="hover:text-[#F5E1A8] transition-colors">
                    {term}
                  </a>
                  {i < POPULAR_SEARCHES.length - 1 && (
                    <span className="mx-2.5 text-[#DFBD7A]/55">|</span>
                  )}
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>

      {/* Darker Grounded Bottom Copyright & Payment Bar */}
      <div className="relative z-10 bg-[#1B0407] border-t border-[#C89B54]/18">
        <div className="max-w-[1800px] mx-auto px-5 sm:px-8 lg:px-16 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 text-[12.5px] text-[#E2D0BC]/90">
            <span>© 2026 ORIKI (oriki.in). All Rights Reserved.</span>
            <span className="hidden sm:inline text-[#DFBD7A]/55">|</span>
            <span className="inline-flex items-center gap-1.5 text-[#E5C175]">
              <ShieldCheck className="w-4 h-4" />
              <span className="text-[#E6D4BF]">100% Secure Payments</span>
            </span>
          </div>

          <PaymentBadges />
        </div>
      </div>
    </footer>
  );
}
