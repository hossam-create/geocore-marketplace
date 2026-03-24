import { Link } from "wouter";
import { useState } from "react";
import { useLocation } from "wouter";
import { Search, ChevronDown } from "lucide-react";

const SHOWCASE = [
  {
    seed: "iphone15-gcc",
    label: "iPhone 15 Pro Max",
    price: "AED 4,200",
    tag: "BUY NOW",
    tagColor: "bg-[#0071CE]",
  },
  {
    seed: "toyota-camry-gcc",
    label: "Toyota Camry 2023",
    price: "AED 89,000",
    tag: "AUCTION",
    tagColor: "bg-rose-500",
  },
  {
    seed: "rolex-watch-dubai",
    label: "Rolex Submariner",
    price: "AED 45,000",
    tag: "BUY NOW",
    tagColor: "bg-[#0071CE]",
  },
  {
    seed: "dubai-apartment-jbr",
    label: "JBR Sea View 2BR",
    price: "AED 4.2M",
    tag: "BUY NOW",
    tagColor: "bg-[#0071CE]",
  },
];

const QUICK_LINKS = [
  { label: "⚡ Live Auctions", href: "/auctions" },
  { label: "🆕 New Arrivals", href: "/listings?sort=newest" },
  { label: "📱 Electronics", href: "/listings?category=electronics" },
  { label: "🚗 Vehicles", href: "/listings?category=vehicles" },
  { label: "🏠 Real Estate", href: "/listings?category=real-estate" },
];

export function HeroBanner() {
  const [search, setSearch] = useState("");
  const [, navigate] = useLocation();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) navigate(`/search?q=${encodeURIComponent(search.trim())}`);
    else navigate("/listings");
  };

  return (
    <div className="bg-gradient-to-br from-[#0071CE] via-[#005EA8] to-[#00408E] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-14 flex flex-col md:flex-row items-center gap-10 md:gap-16">

        {/* ── LEFT: Headline + Search + Stats ── */}
        <div className="flex-1 text-white min-w-0">
          <p className="text-xs font-bold text-blue-200 uppercase tracking-[0.2em] mb-3">
            GCC&apos;s #1 Marketplace
          </p>
          <h1 className="text-4xl sm:text-5xl font-black leading-[1.1] tracking-tight">
            Find It.{" "}
            <span className="text-[#FFC220] drop-shadow-sm">Buy It.</span>{" "}
            <span className="block sm:inline">Sell It.</span>
          </h1>
          <p className="text-blue-100 mt-4 text-base leading-relaxed max-w-md">
            Millions of listings across UAE, Saudi Arabia, Kuwait,&nbsp;Qatar, Bahrain &amp; Oman.
          </p>

          {/* Search bar */}
          <form
            onSubmit={handleSearch}
            className="mt-7 flex max-w-lg rounded-2xl overflow-hidden shadow-2xl ring-2 ring-white/20"
          >
            <div className="bg-white flex items-center px-4 border-r border-gray-200 gap-1 cursor-pointer text-gray-500 hover:text-gray-700 shrink-0 select-none">
              <span className="text-sm font-medium whitespace-nowrap">All</span>
              <ChevronDown size={14} />
            </div>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search listings, auctions, sellers..."
              className="flex-1 px-4 py-3.5 text-gray-800 text-sm outline-none bg-white placeholder-gray-400"
            />
            <button
              type="submit"
              className="bg-[#FFC220] hover:bg-yellow-400 px-6 py-3.5 font-bold text-gray-900 text-sm transition-colors flex items-center gap-2 shrink-0"
            >
              <Search size={16} />
              <span className="hidden sm:inline">Search</span>
            </button>
          </form>

          {/* Quick category links */}
          <div className="flex flex-wrap gap-x-4 gap-y-2 mt-4">
            {QUICK_LINKS.map((l, i) => (
              <Link
                key={i}
                href={l.href}
                className="text-blue-200 hover:text-white text-xs font-medium transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-8 border-t border-white/10 pt-6">
            {[
              { value: "2.4M+", label: "Active Listings" },
              { value: "18K+", label: "Live Auctions" },
              { value: "50+", label: "GCC Cities" },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-2xl font-black text-[#FFC220]">{s.value}</p>
                <p className="text-xs text-blue-200 mt-0.5 font-medium">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT: 2×2 Product Showcase ── */}
        <div className="hidden md:grid grid-cols-2 gap-3 w-80 shrink-0">
          {SHOWCASE.map((item) => (
            <Link
              key={item.seed}
              href="/listings"
              className="group relative rounded-2xl overflow-hidden shadow-xl ring-1 ring-white/20 hover:ring-white/40 transition-all hover:-translate-y-0.5 hover:shadow-2xl"
            >
              <img
                src={`https://picsum.photos/seed/${item.seed}/220/160`}
                alt={item.label}
                className="w-full h-28 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute top-2 left-2">
                <span className={`${item.tagColor} text-white text-[10px] font-bold px-2 py-0.5 rounded-full`}>
                  {item.tag}
                </span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-2.5">
                <p className="text-white text-xs font-semibold leading-tight line-clamp-1">{item.label}</p>
                <p className="text-[#FFC220] text-sm font-black mt-0.5">{item.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* ── Bottom wave divider ── */}
      <svg
        className="w-full block -mb-px text-gray-50"
        viewBox="0 0 1440 32"
        preserveAspectRatio="none"
        fill="currentColor"
      >
        <path d="M0,32 L1440,0 L1440,32 Z" />
      </svg>
    </div>
  );
}
