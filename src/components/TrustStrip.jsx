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

      <div className="max-w-[1720px] mx-auto px-5 sm:px-8 lg:px-14 py-7 sm:py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-6 gap-x-6 lg:gap-0 items-center">
          {PERKS.map((perk, idx) => {
            const Icon = perk.icon;
            return (
              <div
                key={perk.title}
                className="relative group flex items-center justify-start sm:justify-center gap-4 px-2 lg:px-8"
              >
                {/* Bespoke Tapering Gold Vertical Divider with Tiny Diamond Center */}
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
                  <Icon className="w-9 h-9 text-[#9A713C] shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5" />
                ) : (
                  <Icon
                    className="w-8 h-8 text-[#9A713C] shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5"
                    strokeWidth={1.45}
                  />
                )}

                <div className="text-left min-w-0">
                  <h3 className="font-serif text-[21px] sm:text-[22px] font-semibold text-[#3C141A] leading-[1.12] tracking-[-0.005em]">
                    {perk.title}
                  </h3>
                  <p className="text-[12.5px] text-[#6E5649] mt-0.5 leading-snug whitespace-nowrap">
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
