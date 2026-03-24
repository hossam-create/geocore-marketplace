import { useState } from "react";
import { Link, useLocation } from "wouter";
import {
  Heart, MessageCircle, User, Search, LogOut,
  Wallet, Store, LayoutDashboard, ChevronDown,
  Bell, ShoppingCart, Camera,
} from "lucide-react";
import { useAuthStore } from "@/store/auth";
import { formatPrice } from "@/lib/utils";

const CATEGORY_LINKS = [
  { label: "All Listings", href: "/listings" },
  { label: "⚡ Live Auctions", href: "/auctions" },
  { label: "Saved", href: "/favorites" },
  { label: "Electronics", href: "/listings?category=electronics" },
  { label: "Vehicles", href: "/listings?category=vehicles" },
  { label: "Fashion", href: "/listings?category=clothing" },
  { label: "Real Estate", href: "/listings?category=real-estate" },
  { label: "Jewelry", href: "/listings?category=jewelry" },
  { label: "Furniture", href: "/listings?category=furniture" },
  { label: "Sports", href: "/listings?category=sports" },
  { label: "Stores", href: "/stores" },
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
    <header className="bg-white sticky top-0 z-50 shadow-sm border-b border-gray-200">

      {/* ── Top utility bar ── */}
      <div className="border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-8 text-xs text-gray-600">
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <span>Hi, <span className="text-[#0071CE] font-semibold">{user?.name?.split(" ")[0]}</span>!</span>
            ) : (
              <span>
                Hi!{" "}
                <Link href="/login" className="text-[#0071CE] hover:underline font-semibold">Sign in</Link>
                {" "}or{" "}
                <Link href="/register" className="text-[#0071CE] hover:underline font-semibold">register</Link>
              </span>
            )}
            <span className="text-gray-300">|</span>
            <Link href="/auctions" className="hover:text-[#0071CE] hover:underline transition-colors">Daily Deals</Link>
            <Link href="/stores" className="hover:text-[#0071CE] hover:underline transition-colors">Stores</Link>
            <Link href="#" className="hover:text-[#0071CE] hover:underline transition-colors">Help & Contact</Link>
          </div>
          <div className="flex items-center gap-4">
            <span className="hover:text-[#0071CE] cursor-pointer transition-colors">Ship to: 🇦🇪 UAE</span>
            <Link href="/sell" className="hover:text-[#0071CE] hover:underline transition-colors">Sell</Link>
            {isAuthenticated && (
              <Link href="/wallet" className="hover:text-[#0071CE] hover:underline transition-colors font-semibold text-[#0071CE]">
                {formatPrice(user?.balance ?? 0, "AED")}
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* ── Main header row ── */}
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center gap-4">

        {/* Logo */}
        <Link href="/" className="shrink-0 mr-1">
          <div className="flex items-baseline font-black text-3xl tracking-tight select-none leading-none">
            <span className="text-[#e53238]">G</span>
            <span className="text-[#0064d2]">e</span>
            <span className="text-[#f5af02]">o</span>
            <span className="text-[#86b817]">C</span>
            <span className="text-[#e53238]">o</span>
            <span className="text-[#0064d2]">r</span>
            <span className="text-[#f5af02]">e</span>
          </div>
        </Link>

        {/* Shop by category */}
        <button className="hidden md:flex items-center gap-1 text-sm text-gray-700 hover:text-[#0071CE] whitespace-nowrap shrink-0 font-medium transition-colors">
          Shop by category <ChevronDown size={14} />
        </button>

        {/* Search bar */}
        <form onSubmit={handleSearch} className="flex-1 flex max-w-3xl">
          <div className="flex flex-1 border-2 border-[#0071CE] rounded-full overflow-hidden focus-within:border-[#0071CE]">
            {/* Category dropdown */}
            <div className="relative shrink-0 hidden sm:block">
              <button
                type="button"
                onClick={() => setCatOpen(!catOpen)}
                className="flex items-center gap-1 px-3 h-full border-r border-gray-200 text-xs text-gray-600 hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                {selectedCat} <ChevronDown size={12} />
              </button>
              {catOpen && (
                <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-xl z-50 w-48 py-1">
                  {ALL_CATS.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => { setSelectedCat(c); setCatOpen(false); }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-blue-50 hover:text-[#0071CE] transition-colors ${selectedCat === c ? "text-[#0071CE] font-semibold" : "text-gray-700"}`}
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
              placeholder="Search for anything"
              className="flex-1 px-4 py-2.5 text-sm text-gray-800 outline-none bg-white placeholder-gray-400"
            />
            {/* Camera icon */}
            <button type="button" className="hidden sm:flex items-center px-3 text-gray-400 hover:text-[#0071CE] transition-colors">
              <Camera size={18} />
            </button>
          </div>
          <button
            type="submit"
            className="bg-[#0071CE] hover:bg-[#005ea8] text-white px-6 py-2.5 rounded-full ml-2 font-bold text-sm transition-colors shrink-0"
          >
            Search
          </button>
        </form>

        {/* Right icons */}
        <div className="flex items-center gap-3 shrink-0 ml-1">
          {isAuthenticated ? (
            <>
              <Link href="/profile" className="flex flex-col items-center text-xs text-gray-600 hover:text-[#0071CE] transition-colors gap-0.5">
                <div className="w-7 h-7 rounded-full bg-[#0071CE] text-white font-bold text-xs flex items-center justify-center">
                  {user?.name?.[0]?.toUpperCase() || <User size={14} />}
                </div>
                <span className="hidden md:block">My eBay</span>
              </Link>
              <Link href="/dashboard" className="hidden md:flex flex-col items-center text-xs text-gray-600 hover:text-[#0071CE] transition-colors gap-0.5">
                <LayoutDashboard size={22} />
                <span>Dashboard</span>
              </Link>
              <Link href="/my-store" className="hidden md:flex flex-col items-center text-xs text-gray-600 hover:text-[#0071CE] transition-colors gap-0.5">
                <Store size={22} />
                <span>Store</span>
              </Link>
              <button onClick={logout} className="hidden md:flex flex-col items-center text-xs text-gray-600 hover:text-[#0071CE] transition-colors gap-0.5">
                <LogOut size={22} />
                <span>Sign Out</span>
              </button>
            </>
          ) : (
            <Link href="/login" className="flex flex-col items-center text-xs text-gray-600 hover:text-[#0071CE] transition-colors gap-0.5">
              <User size={22} />
              <span className="hidden md:block">Sign In</span>
            </Link>
          )}
          <Link href="/favorites" className="flex flex-col items-center text-xs text-gray-600 hover:text-[#0071CE] transition-colors gap-0.5">
            <Bell size={22} />
            <span className="hidden md:block">Watchlist</span>
          </Link>
          <Link href="/messages" className="flex flex-col items-center text-xs text-gray-600 hover:text-[#0071CE] transition-colors gap-0.5">
            <MessageCircle size={22} />
            <span className="hidden md:block">Messages</span>
          </Link>
          <Link href="/cart" className="flex flex-col items-center text-xs text-gray-600 hover:text-[#0071CE] transition-colors gap-0.5">
            <ShoppingCart size={22} />
            <span className="hidden md:block">Cart</span>
          </Link>
          <Link href="/sell" className="hidden md:flex items-center gap-1 text-sm font-semibold text-gray-700 hover:text-[#0071CE] transition-colors whitespace-nowrap">
            Sell
          </Link>
        </div>
      </div>

      {/* ── Bottom category nav ── */}
      <nav className="border-t border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-1 overflow-x-auto scrollbar-none py-1">
          {CATEGORY_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap px-3 py-1.5 text-sm text-gray-700 hover:text-[#0071CE] hover:bg-blue-50 rounded-full transition-all font-medium"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
