import { useState, useEffect, useCallback } from "react";
import { Link } from "wouter";
import { ChevronLeft, ChevronRight } from "lucide-react";

const SLIDES = [
  {
    id: 1,
    headline: "Top tech for your ride",
    sub: "Explore in-car entertainment, GPS, security devices, and more.",
    cta: "Shop now",
    href: "/listings?category=electronics",
    bg: "from-gray-100 to-gray-50",
    products: [
      { seed: "car-screen-1", label: "Entertainment" },
      { seed: "gps-device-1", label: "GPS" },
      { seed: "dashcam-security", label: "Security devices" },
    ],
  },
  {
    id: 2,
    headline: "Luxury watches & jewelry",
    sub: "Discover authentic timepieces and fine jewelry from trusted GCC sellers.",
    cta: "Explore deals",
    href: "/listings?category=jewelry",
    bg: "from-amber-50 to-yellow-50",
    products: [
      { seed: "rolex-watch-luxury", label: "Watches" },
      { seed: "diamond-ring-fine", label: "Rings" },
      { seed: "gold-necklace-uae", label: "Necklaces" },
    ],
  },
  {
    id: 3,
    headline: "Find your next car",
    sub: "Thousands of vehicles across UAE, Saudi Arabia, Kuwait and more GCC cities.",
    cta: "Browse vehicles",
    href: "/listings?category=vehicles",
    bg: "from-blue-50 to-sky-50",
    products: [
      { seed: "toyota-camry-2023", label: "Sedans" },
      { seed: "suv-luxury-gcc", label: "SUVs" },
      { seed: "sports-car-dubai", label: "Sports Cars" },
    ],
  },
  {
    id: 4,
    headline: "Latest smartphones & laptops",
    sub: "New and certified pre-owned electronics at the best prices in the GCC.",
    cta: "Shop electronics",
    href: "/listings?category=electronics",
    bg: "from-violet-50 to-purple-50",
    products: [
      { seed: "iphone15-promax", label: "iPhones" },
      { seed: "macbook-pro-m3", label: "MacBooks" },
      { seed: "samsung-s24-ultra", label: "Samsung" },
    ],
  },
];

export function HeroBanner() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => setCurrent((c) => (c + 1) % SLIDES.length), []);
  const prev = useCallback(() => setCurrent((c) => (c - 1 + SLIDES.length) % SLIDES.length), []);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(next, 5000);
    return () => clearInterval(t);
  }, [paused, next]);

  const slide = SLIDES[current];

  return (
    <div
      className={`relative bg-gradient-to-r ${slide.bg} overflow-hidden transition-all duration-500`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-10 md:py-14 flex flex-col md:flex-row items-center gap-8 min-h-[280px]">

        {/* Left: text content */}
        <div className="flex-1 min-w-0">
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 leading-tight">
            {slide.headline}
          </h2>
          <p className="text-gray-600 mt-3 text-base max-w-sm leading-relaxed">
            {slide.sub}
          </p>
          <Link
            href={slide.href}
            className="mt-6 inline-block bg-gray-900 text-white px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-gray-700 transition-colors"
          >
            {slide.cta}
          </Link>
        </div>

        {/* Right: 3 product images */}
        <div className="hidden md:flex gap-8 shrink-0">
          {slide.products.map((p) => (
            <Link key={p.seed} href={slide.href} className="flex flex-col items-center gap-3 group">
              <div className="w-36 h-32 rounded-2xl overflow-hidden bg-white shadow-md group-hover:shadow-xl transition-shadow">
                <img
                  src={`https://picsum.photos/seed/${p.seed}/200/180`}
                  alt={p.label}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <span className="text-sm font-semibold text-gray-700 group-hover:text-[#0071CE] transition-colors flex items-center gap-1">
                {p.label} <ChevronRight size={14} />
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Prev / Next arrows */}
      <button
        onClick={prev}
        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/80 hover:bg-white shadow flex items-center justify-center text-gray-600 hover:text-gray-900 transition-all"
        aria-label="Previous slide"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={next}
        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/80 hover:bg-white shadow flex items-center justify-center text-gray-600 hover:text-gray-900 transition-all"
        aria-label="Next slide"
      >
        <ChevronRight size={20} />
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full transition-all ${
              i === current ? "bg-gray-700 w-5" : "bg-gray-400 hover:bg-gray-600"
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
