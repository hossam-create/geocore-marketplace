import { useState } from "react";
import { Link, useLocation } from "wouter";
import {
  Search, User, LogOut, Store, LayoutDashboard,
  ChevronDown, ShoppingCart, Menu, MapPin, Camera, Bell,
  SlidersHorizontal,
} from "lucide-react";
import { useAuthStore } from "@/store/auth";
import { formatPrice } from "@/lib/utils";

const CATEGORY_LINKS = [
  { label: "⚡ Auctions", href: "/auctions" },
  { label: "Electronics", href: "/listings?category=electronics" },
  { label: "Vehicles", href: "/listings?category=vehicles" },
  { label: "Fashion", href: "/listings?category=clothing" },
  { label: "Real Estate", href: "/listings?category=real-estate" },
  { label: "Jewelry", href: "/listings?category=jewelry" },
  { label: "Furniture", href: "/listings?category=furniture" },
  { label: "Sports", href: "/listings?category=sports" },
  { label: "Gaming", href: "/listings?category=gaming" },
  { label: "🏪 Stores", href: "/stores" },
];

const ALL_CATS = [
  "All Categories", "Vehicles", "Real Estate", "Electronics",
  "Fashion", "Furniture", "Jewelry", "Tools", "Gaming", "Books", "Sports",
];

export function Header() {
  const [query, setQuery] = useState("");
  const [selectedCat, setSelectedCat] = useState("All Categories");
  const [catOpen, setCatOpen] = useState(false);
  const [, navigate] = useLocation();
  const { user, isAuthenticated, logout } = useAuthStore();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    else navigate("/listings");
  };

  return (
    <header className="bg-[#0071CE] sticky top-0 z-50 shadow-md">

      {/* ── Top utility bar ── */}
      <div className="bg-[#004F9A] text-white/80 text-xs">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-7">

          {/* Left: Sign in links + quick nav */}
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <span className="text-white/90">
                Welcome, <span className="text-[#FFC220] font-semibold">{user?.name?.split(" ")[0]}</span>!
              </span>
            ) : (
              <span>
                <Link href="/login" className="text-[#FFC220] hover:underline font-semibold">Sign in</Link>
                {" "}or{" "}
                <Link href="/register" className="hover:text-white transition-colors">Create account</Link>
              </span>
            )}
            <span className="text-white/30">|</span>
            <Link href="/auctions" className="hover:text-white transition-colors">Daily Deals</Link>
            <Link href="/stores" className="hover:text-white transition-colors">Stores</Link>
            <Link href="#" className="hover:text-white transition-colors">Help & Contact</Link>
          </div>

          {/* Right: Ship to + WATCH LIST + Cart + balance */}
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-white/70">
              <MapPin size={10} /> Ship to: UAE
            </span>
            <span className="text-white/30">|</span>
            <Link
              href="/favorites"
              className="flex items-center gap-1.5 text-white/80 hover:text-[#FFC220] transition-colors font-semibold tracking-wide"
            >
              <Bell size={12} />
              WATCH LIST
            </Link>
            <Link
              href="/cart"
              className="flex items-center gap-1.5 text-white/80 hover:text-[#FFC220] transition-colors"
            >
              <ShoppingCart size={12} />
              Cart
            </Link>
            {isAuthenticated && (
              <Link href="/wallet" className="text-[#FFC220] font-bold">
                {formatPrice(user?.balance ?? 0, "AED")}
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* ── Main header ── */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-3">

        {/* Hamburger + Logo */}
        <div className="flex items-center gap-3 shrink-0">
          <button className="hidden md:flex items-center gap-1.5 text-white/90 hover:text-white text-sm font-medium transition-colors">
            <Menu size={18} />
            <span className="hidden lg:inline">Departments</span>
            <ChevronDown size={12} />
          </button>
          <Link href="/" className="shrink-0">
            <span className="text-white font-black text-2xl tracking-tight">
              Geo<span className="text-[#FFC220]">Core</span>
            </span>
          </Link>
        </div>

        {/* Search bar + Advanced */}
        <div className="flex-1 flex items-center gap-2 max-w-3xl">
          <form onSubmit={handleSearch} className="flex-1 flex">
            <div className="flex flex-1 bg-white rounded-full overflow-hidden shadow-inner">
              {/* Category dropdown */}
              <div className="relative shrink-0 hidden sm:block">
                <button
                  type="button"
                  onClick={() => setCatOpen(!catOpen)}
                  className="flex items-center gap-1 px-3 h-full border-r border-gray-200 text-xs text-gray-600 hover:bg-gray-50 transition-colors whitespace-nowrap rounded-l-full"
                >
                  {selectedCat === "All Categories" ? "All" : selectedCat.slice(0, 10)}
                  <ChevronDown size={11} />
                </button>
                {catOpen && (
                  <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-xl z-50 w-52 py-1.5 overflow-hidden">
                    {ALL_CATS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => { setSelectedCat(c); setCatOpen(false); }}
                        className={`w-full text-left px-4 py-2 text-sm hover:bg-blue-50 hover:text-[#0071CE] transition-colors ${selectedCat === c ? "text-[#0071CE] font-semibold bg-blue-50" : "text-gray-700"}`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Text input */}
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search GeoCore…"
                className="flex-1 px-4 py-2.5 text-sm text-gray-800 outline-none placeholder-gray-400 bg-transparent"
              />
              <button type="button" className="hidden sm:flex items-center px-3 text-gray-400 hover:text-[#0071CE] transition-colors">
                <Camera size={17} />
              </button>
            </div>
            <button
              type="submit"
              className="bg-[#FFC220] hover:bg-yellow-400 text-gray-900 px-6 py-2.5 rounded-full ml-2 font-bold text-sm transition-colors shrink-0 flex items-center gap-1.5"
            >
              <Search size={15} /> Search
            </button>
          </form>

          {/* Advanced search link */}
          <Link
            href="/advanced-search"
            className="shrink-0 flex items-center gap-1 text-white/80 hover:text-white text-xs font-medium transition-colors whitespace-nowrap"
            title="Advanced Search"
          >
            <SlidersHorizontal size={14} />
            <span className="hidden lg:inline">Advanced</span>
          </Link>
        </div>

        {/* Right icons — account only */}
        <div className="flex items-center gap-2 shrink-0 text-white">
          {isAuthenticated ? (
            <>
              <Link href="/profile" className="flex flex-col items-center text-xs hover:text-[#FFC220] transition-colors gap-0.5">
                <div className="w-7 h-7 rounded-full bg-[#FFC220] text-gray-900 font-bold text-xs flex items-center justify-center">
                  {user?.name?.[0]?.toUpperCase() || <User size={13} />}
                </div>
                <span className="hidden lg:block">{user?.name?.split(" ")[0]}</span>
              </Link>
              <Link href="/dashboard" className="hidden md:flex flex-col items-center text-xs hover:text-[#FFC220] transition-colors gap-0.5">
                <LayoutDashboard size={22} />
                <span className="hidden lg:block">Dashboard</span>
              </Link>
              <Link href="/my-store" className="hidden md:flex flex-col items-center text-xs hover:text-[#FFC220] transition-colors gap-0.5">
                <Store size={22} />
                <span className="hidden lg:block">Store</span>
              </Link>
              <button onClick={logout} className="hidden md:flex flex-col items-center text-xs hover:text-[#FFC220] transition-colors gap-0.5">
                <LogOut size={22} />
                <span className="hidden lg:block">Sign Out</span>
              </button>
            </>
          ) : null}
          <Link
            href="/sell"
            className="hidden sm:flex items-center gap-1 bg-[#FFC220] hover:bg-yellow-400 text-gray-900 text-xs font-bold px-3.5 py-2 rounded-full transition-colors"
          >
            + Post Listing
          </Link>
        </div>
      </div>

      {/* ── Category nav bar (white) — no "All Listings" ── */}
      <div className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-0.5 overflow-x-auto scrollbar-none py-0.5">
          {CATEGORY_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap px-3.5 py-2 text-sm text-gray-700 hover:text-[#0071CE] hover:bg-blue-50 rounded-md transition-all font-medium"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
