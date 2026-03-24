import { Link } from "wouter";

const CATEGORIES = [
  { seed: "laptop-tech-gcc", label: "Laptops", slug: "electronics" },
  { seed: "smartphone-parts", label: "Smartphones", slug: "electronics" },
  { seed: "gaming-console-ps5", label: "Gaming", slug: "gaming" },
  { seed: "car-vehicle-uae", label: "Vehicles", slug: "vehicles" },
  { seed: "apartment-dubai-jbr", label: "Real Estate", slug: "real-estate" },
  { seed: "fashion-dress-uae", label: "Fashion", slug: "clothing" },
  { seed: "gold-jewelry-ring", label: "Jewelry", slug: "jewelry" },
  { seed: "sofa-furniture-wood", label: "Furniture", slug: "furniture" },
  { seed: "sports-football-gym", label: "Sports", slug: "sports" },
  { seed: "book-arabic-reading", label: "Books", slug: "books" },
];

export function CategorySection() {
  return (
    <section>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Shop by Category</h2>
      <div className="grid grid-cols-5 md:grid-cols-10 gap-4">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.slug + cat.seed}
            href={`/listings?category=${cat.slug}`}
            className="flex flex-col items-center gap-3 group cursor-pointer"
          >
            <div
              className="bg-gray-100 overflow-hidden group-hover:ring-2 group-hover:ring-[#0071CE] group-hover:ring-offset-2 transition-all duration-200 shadow-sm"
              style={{ borderRadius: "50%", aspectRatio: "1 / 1", width: "100%" }}
            >
              <img
                src={`https://picsum.photos/seed/${cat.seed}/160/160`}
                alt={cat.label}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                style={{ borderRadius: "50%" }}
              />
            </div>
            <span className="text-xs text-gray-700 font-semibold text-center leading-tight group-hover:text-[#0071CE] transition-colors">
              {cat.label}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
