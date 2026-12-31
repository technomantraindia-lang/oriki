import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { JharokhaProductCard } from './TrendingProducts';

// Pick 5 fresh newest pieces to showcase cleanly right beneath Category Frames
const NEW_ARRIVAL_IDS = ['p9', 'p10', 'p11', 'p12', 'p2'];

export default function NewArrivalsSection({
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
  onViewProduct,
}) {
  const [addedId, setAddedId] = useState(null);

  const newArrivals = NEW_ARRIVAL_IDS.map((id) =>
    PRODUCTS.find((p) => p.id === id)
  ).filter(Boolean);

  const handleAdd = (product, event) => {
    const card = event?.currentTarget?.closest('article');
    const svgEl = card?.querySelector('svg');
    const imageRect = svgEl ? svgEl.getBoundingClientRect() : null;
    onAddToCart(product, imageRect);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1600);
  };

  return (
    <section
      id="new-arrivals"
      className="py-14 sm:py-20 bg-white border-b border-[#EFE6DA]"
    >
      <div className="max-w-[1800px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Regal Centered Heading */}
        <div className="flex flex-col items-center text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-3 mb-2">
            <span className="w-7 h-[1px] bg-[#C89B54]" />
            <p className="text-[10.5px] font-medium tracking-[0.32em] uppercase text-[#9A7440]">
              Just Dropped · Season 2026
            </p>
            <span className="w-7 h-[1px] bg-[#C89B54]" />
          </div>

          <h2 className="font-serif text-[38px] sm:text-[52px] font-normal text-[#1C0E0B] leading-[1.02]">
            New <span className="italic text-[#4E0F1B]">Arrivals</span>
          </h2>

          <p className="mt-3 text-[14px] text-[#6B5852] max-w-[480px] leading-relaxed">
            Freshly handwoven Banarasi silks, royal velvet bridal lehengas, and festive couture
            straight from our ateliers.
          </p>
        </div>

        {/* 5 Signature Jharokha Gold Arch Product Cards (strictly 1 card/row on mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-x-5 gap-y-8 sm:gap-y-10 sm:gap-x-6 xl:gap-x-7 justify-items-center">
          {newArrivals.map((product, idx) => (
            <JharokhaProductCard
              key={`new-${product.id}`}
              product={product}
              index={idx}
              wishlisted={wishlistIds.includes(product.id)}
              justAdded={addedId === product.id}
              onToggleWishlist={onToggleWishlist}
              onAdd={handleAdd}
              onBuyNow={onBuyNow}
              onViewProduct={onViewProduct}
            />
          ))}
        </div>

        {/* Subtle View All New Arrivals CTA */}
        <div className="mt-12 text-center">
          <a
            href="#trending"
            className="inline-flex items-center gap-2.5 px-8 py-3 rounded-full bg-[#4E0F1B] text-[#FAF1E4] text-[11px] font-semibold tracking-[0.18em] uppercase hover:bg-[#661626] transition-colors shadow-md"
          >
            <span>View All New Arrivals</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#E8C98F]" />
          </a>
        </div>
      </div>
    </section>
  );
}
