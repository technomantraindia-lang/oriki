import ScallopFrameCard from './ScallopFrameCard';

const SCALLOP_CATEGORIES = [
  {
    label: 'SAREES',
    filter: 'Sarees',
    image: '/images/cat-sarees.jpg',
  },
  {
    label: 'KURTA SETS',
    filter: 'Suits',
    image: '/images/cat-kurtas.jpg',
  },
  {
    label: 'ANARKALI SUITS',
    filter: 'Suits',
    image: '/images/cat-suits.jpg',
  },
  {
    label: 'LEHENGAS',
    filter: 'Lehengas',
    image: '/images/cat-lehengas.jpg',
  },
  {
    label: 'PURE SILK SAREES',
    filter: 'Sarees',
    image: '/images/occ-haldi.jpg',
  },
  {
    label: 'BRIDAL EDIT',
    filter: 'Lehengas',
    image: '/images/cat-bridal.jpg',
    badge: 'NEW',
  },
];

export default function CategorySection({ onSelectCategory }) {
  return (
    <section
      id="categories"
      className="py-12 sm:py-16 lg:py-20 bg-white border-b border-[#EFE6DA]"
    >
      <div className="max-w-[1800px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* 6 Ornate Gold Scalloped Mirror Frames Row — full width luxury feel */}
        <div className="flex overflow-x-auto lg:grid lg:grid-cols-6 gap-5 sm:gap-7 xl:gap-9 pb-3 lg:pb-0 no-scrollbar">
          {SCALLOP_CATEGORIES.map((item, idx) => (
            <ScallopFrameCard
              key={item.label}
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
    </section>
  );
}
