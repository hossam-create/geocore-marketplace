import { Link } from "wouter";

const CATEGORIES = [
  { emoji: "🚗", label: "Vehicles", slug: "vehicles", from: "#3B82F6", to: "#2563EB" },
  { emoji: "🏠", label: "Real Estate", slug: "real-estate", from: "#10B981", to: "#059669" },
  { emoji: "📱", label: "Electronics", slug: "electronics", from: "#8B5CF6", to: "#7C3AED" },
  { emoji: "👗", label: "Fashion", slug: "clothing", from: "#EC4899", to: "#DB2777" },
  { emoji: "🛋️", label: "Furniture", slug: "furniture", from: "#F59E0B", to: "#D97706" },
  { emoji: "💎", label: "Jewelry", slug: "jewelry", from: "#EAB308", to: "#CA8A04" },
  { emoji: "🔧", label: "Tools", slug: "tools", from: "#6B7280", to: "#4B5563" },
  { emoji: "🎮", label: "Gaming", slug: "gaming", from: "#6366F1", to: "#4F46E5" },
  { emoji: "📚", label: "Books", slug: "books", from: "#14B8A6", to: "#0D9488" },
  { emoji: "⚽", label: "Sports", slug: "sports", from: "#EF4444", to: "#DC2626" },
];

export function CategorySection() {
  return (
    <section>
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-bold text-gray-900">Shop by Category</h2>
        <Link href="/listings" className="text-[#0071CE] text-sm font-semibold hover:underline">
          All categories →
        </Link>
      </div>
      <div className="grid grid-cols-5 sm:grid-cols-10 gap-2 sm:gap-3">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.slug}
            href={`/listings?category=${cat.slug}`}
            className="group flex flex-col items-center gap-2.5"
          >
            <div
              className="w-full aspect-square rounded-2xl flex items-center justify-center shadow-sm group-hover:shadow-md group-hover:-translate-y-0.5 transition-all duration-200"
              style={{
                background: `linear-gradient(135deg, ${cat.from}, ${cat.to})`,
              }}
            >
              <span className="text-2xl sm:text-3xl group-hover:scale-110 transition-transform duration-200 drop-shadow-sm">
                {cat.emoji}
              </span>
            </div>
            <span className="text-[11px] text-gray-600 font-semibold text-center leading-tight group-hover:text-gray-900 transition-colors">
              {cat.label}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
