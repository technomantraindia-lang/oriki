import { ShieldCheck, Package, Headset } from 'lucide-react';

function SpeedTruckIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      {/* Subtle motion speed lines */}
      <path d="M2.5 14H7.5M1.5 18H6.5M3 22H7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      {/* Cargo box */}
      <path
        d="M9 11.5H21.5V23.5H9V11.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Cab */}
      <path
        d="M21.5 14.5H27.2L31.5 19.2V23.5H21.5V14.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M21.5 18.5H30.5" stroke="currentColor" strokeWidth="1.2" />
      {/* Wheels */}
      <circle cx="13.5" cy="24.2" r="2.6" fill="#F8EFE2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="26.5" cy="24.2" r="2.6" fill="#F8EFE2" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

const PERKS = [
  {
    icon: SpeedTruckIcon,
    isCustom: true,
    title: 'Free Shipping',
    desc: 'Complimentary on all orders',
  },
  {
    icon: ShieldCheck,
    title: 'Assured Quality',
    desc: 'Premium fabrics & craftsmanship',
  },
  {
    icon: Package,
    title: 'Easy Returns',
    desc: '7-day return & exchange',
  },
  {
    icon: Headset,
    title: 'Dedicated Support',
    desc: "We're here to help, always",
  },
];

export default function TrustStrip() {
  return (
    <section className="relative bg-gradient-to-b from-[#FAF3E8] via-[#F7EDE0] to-[#F4E8D7] border-y border-[#DEC6A1]">
      {/* Subtle Inner Antique-Gold Top & Bottom Highlights */}
      <div className="pointer-events-none absolute inset-x-0 top-[3px] h-[1px] bg-[#C89B54]/22" />
      <div className="pointer-events-none absolute inset-x-0 bottom-[3px] h-[1px] bg-[#C89B54]/22" />

      <div className="max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-14 py-6 sm:py-8">
        <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-y-0 lg:gap-y-0 gap-x-0 items-stretch">
          {/* Mobile/Tablet Center Cross Diamond Accent */}
          <span
            aria-hidden="true"
            className="lg:hidden pointer-events-none w-2 h-2 rotate-45 bg-[#FAF3E8] border border-[#C89B54]/75 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
          />

          {PERKS.map((perk, idx) => {
            const Icon = perk.icon;
            const mobileBorderClass = [
              idx % 2 === 1 ? 'border-l border-[#D9C096]/60 lg:border-l-0' : '',
              idx >= 2 ? 'border-t border-[#D9C096]/60 lg:border-t-0' : '',
            ].join(' ');
            return (
              <div
                key={perk.title}
                className={`relative group flex flex-col lg:flex-row items-center justify-center text-center lg:text-left gap-2 lg:gap-4 px-3 py-5 sm:px-5 lg:py-0 lg:px-8 ${mobileBorderClass}`}
              >
                {/* Desktop Tapering Gold Vertical Divider with Tiny Diamond Center */}
                {idx !== 0 && (
                  <div
                    aria-hidden="true"
                    className="hidden lg:flex flex-col items-center justify-center absolute left-0 top-1/2 -translate-y-1/2 h-11"
                  >
                    <span className="w-[1px] flex-1 bg-gradient-to-b from-transparent to-[#C89B54]/60" />
                    <span className="w-1.5 h-1.5 rotate-45 bg-[#C89B54]/75 my-1 shrink-0" />
                    <span className="w-[1px] flex-1 bg-gradient-to-t from-transparent to-[#C89B54]/60" />
                  </div>
                )}

                {perk.isCustom ? (
                  <Icon className="w-7 h-7 sm:w-8 sm:h-8 lg:w-9 lg:h-9 text-[#9A713C] shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5" />
                ) : (
                  <Icon
                    className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-[#9A713C] shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5"
                    strokeWidth={1.45}
                  />
                )}

                <div className="min-w-0">
                  <h3 className="font-serif text-[17px] sm:text-[19px] lg:text-[22px] font-semibold text-[#3C141A] leading-[1.12] tracking-[-0.005em]">
                    {perk.title}
                  </h3>
                  <p className="text-[11px] sm:text-[12px] lg:text-[12.5px] text-[#6E5649] mt-1 lg:mt-0.5 leading-snug lg:whitespace-nowrap">
                    {perk.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
