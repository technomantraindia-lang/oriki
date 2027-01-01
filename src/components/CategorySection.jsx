import { useEffect, useState } from 'react';
import ScallopFrameCard from './ScallopFrameCard';
import { orikiApi } from '../lib/api';

const FALLBACK_CATEGORIES = [
  { label: 'SAREES', filter: 'Sarees', image: '/images/cat-sarees.jpg' },
  { label: 'KURTA SETS', filter: 'Suits', image: '/images/cat-kurtas.jpg' },
  { label: 'ANARKALI SUITS', filter: 'Suits', image: '/images/cat-suits.jpg' },
  { label: 'LEHENGAS', filter: 'Lehengas', image: '/images/cat-lehengas.jpg' },
  { label: 'PURE SILK SAREES', filter: 'Sarees', image: '/images/occ-haldi.jpg' },
  { label: 'BRIDAL EDIT', filter: 'Lehengas', image: '/images/cat-bridal.jpg', badge: 'NEW' },
];

const API_ORIGIN = (import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api').replace(/\/api\/?$/, '');

function resolveImage(src) {
  if (!src) return '/images/cat-sarees.jpg';
  if (src.startsWith('http://') || src.startsWith('https://')) return src;
  if (src.startsWith('/uploads/')) return `${API_ORIGIN}${src}`;
  return src;
}

function mapCategoryFilter(name = '') {
  const lower = name.toLowerCase();
  if (lower.includes('saree')) return 'Sarees';
  if (lower.includes('lehenga') || lower.includes('bridal')) return 'Lehengas';
  if (lower.includes('suit') || lower.includes('kurta') || lower.includes('anarkali')) return 'Suits';
  if (lower.includes('gown')) return 'Gowns';
  return 'All';
}

export default function CategorySection({ onSelectCategory }) {
  const [categories, setCategories] = useState(FALLBACK_CATEGORIES);

  useEffect(() => {
    orikiApi
      .getCategories()
      .then((res) => {
        const rows = Array.isArray(res?.data) ? res.data : [];
        if (rows.length === 0) return;
        setCategories(
          rows.map((c, idx) => ({
            id: c.id ?? c.slug ?? idx,
            label: (c.name || '').toUpperCase(),
            filter: mapCategoryFilter(c.name || ''),
            image: resolveImage(c.image),
            badge: (c.slug === 'bridal' || idx === rows.length - 1) && rows.length > 6 ? 'NEW' : undefined,
          }))
        );
      })
      .catch(() => {});
  }, []);

  // Automatically glide sideways in a smooth infinite loop whenever more than 6 categories exist
  const shouldScroll = categories.length > 6;

  return (
    <section
      id="categories"
      className="py-12 sm:py-16 lg:py-20 bg-white border-b border-[#EFE6DA] overflow-hidden"
    >
      {shouldScroll ? (
        <div className="category-marquee-wrap relative w-full overflow-hidden">
          {/* Soft white edge fades for seamless luxury entrance & exit */}
          <div className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-16 lg:w-28 z-10 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-16 lg:w-28 z-10 bg-gradient-to-l from-white to-transparent" />

          <div
            className="category-marquee-track py-2"
            style={{ animationDuration: `${Math.max(26, categories.length * 4.5)}s` }}
          >
            {/* Track copy 1 */}
            <div className="flex items-start gap-6 sm:gap-8 lg:gap-10 pr-6 sm:pr-8 lg:pr-10">
              {categories.map((item, idx) => (
                <ScallopFrameCard
                  key={`c1-${item.id ?? item.label}-${idx}`}
                  image={item.image}
                  label={item.label}
                  badge={item.badge}
                  index={idx}
                  inMarquee
                  href="#trending"
                  onClick={() => onSelectCategory?.(item.filter)}
                />
              ))}
            </div>
            {/* Track copy 2 (for seamless -50% infinite loop) */}
            <div className="flex items-start gap-6 sm:gap-8 lg:gap-10 pr-6 sm:pr-8 lg:pr-10" aria-hidden="true">
              {categories.map((item, idx) => (
                <ScallopFrameCard
                  key={`c2-${item.id ?? item.label}-${idx}`}
                  image={item.image}
                  label={item.label}
                  badge={item.badge}
                  index={idx}
                  inMarquee
                  href="#trending"
                  onClick={() => onSelectCategory?.(item.filter)}
                />
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="max-w-[1800px] mx-auto px-5 sm:px-8 lg:px-14">
          <div className="flex overflow-x-auto lg:grid lg:grid-cols-6 gap-5 sm:gap-7 xl:gap-9 pb-3 lg:pb-0 no-scrollbar">
            {categories.map((item, idx) => (
              <ScallopFrameCard
                key={item.id ?? item.label}
                image={item.image}
                label={item.label}
                badge={item.badge}
                index={idx}
                href="#trending"
                onClick={() => onSelectCategory?.(item.filter)}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
