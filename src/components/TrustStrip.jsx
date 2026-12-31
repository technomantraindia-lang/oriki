import { Truck, RefreshCw, Sparkles, Scissors } from 'lucide-react';

const PERKS = [
  {
    icon: Truck,
    title: 'Complimentary Shipping',
    desc: 'Free insured delivery above ₹4,999 across India & worldwide',
  },
  {
    icon: RefreshCw,
    title: '7-Day Easy Exchange',
    desc: 'Seamless returns & size exchanges from your doorstep',
  },
  {
    icon: Sparkles,
    title: 'Authentic Handcrafted Zari',
    desc: 'Certified Banarasi silk & artisan zardozi craftsmanship',
  },
  {
    icon: Scissors,
    title: 'Custom Bridal Tailoring',
    desc: 'Made-to-measure blouse & lehenga finishing included',
  },
];

export default function TrustStrip() {
  return (
    <section className="bg-[#F2EAE0] border-y border-[#E6DACB]">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-10 py-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {PERKS.map((perk) => {
            const Icon = perk.icon;
            return (
              <div key={perk.title} className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-full border border-[#C89B54]/45 bg-[#FAF6F0] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-[#6B4A1F]" strokeWidth={1.6} />
                </div>
                <div>
                  <h3 className="font-sans text-[13px] font-semibold text-[#231714] tracking-[0.02em]">
                    {perk.title}
                  </h3>
                  <p className="text-[12px] text-[#6B5852] mt-0.5 leading-snug">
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
