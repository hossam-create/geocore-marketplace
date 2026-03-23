import { useLocation } from "wouter";
import { useState } from "react";

const CATEGORIES = [
  { label: "All Categories", value: "" },
  { label: "🚗 Vehicles", value: "vehicles" },
  { label: "🏠 Real Estate", value: "real-estate" },
  { label: "📱 Electronics", value: "electronics" },
  { label: "👕 Clothing", value: "clothing" },
  { label: "🛋️ Furniture", value: "furniture" },
  { label: "💎 Jewelry", value: "jewelry" },
  { label: "🔧 Tools", value: "tools" },
  { label: "🎮 Gaming", value: "gaming" },
];

const CONDITIONS = [
  { label: "Any Condition", value: "" },
  { label: "New", value: "new" },
  { label: "Like New", value: "like-new" },
  { label: "Good", value: "good" },
  { label: "Fair", value: "fair" },
];

interface FiltersPanelProps {
  category: string;
  condition: string;
  minPrice: string;
  maxPrice: string;
  onChange: (key: string, value: string) => void;
}

export function FiltersPanel({ category, condition, minPrice, maxPrice, onChange }: FiltersPanelProps) {
  return (
    <aside className="w-56 shrink-0 hidden md:block">
      <div className="bg-white rounded-xl shadow-sm p-4 sticky top-20 space-y-5">
        <div>
          <h3 className="font-semibold text-gray-800 mb-2 text-sm">Category</h3>
          <div className="space-y-1">
            {CATEGORIES.map((c) => (
              <button
                key={c.value}
                onClick={() => onChange("category", c.value)}
                className={`w-full text-left text-sm px-2 py-1.5 rounded-lg transition-colors ${
                  category === c.value
                    ? "bg-[#0071CE] text-white font-medium"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-gray-800 mb-2 text-sm">Condition</h3>
          <div className="space-y-1">
            {CONDITIONS.map((c) => (
              <button
                key={c.value}
                onClick={() => onChange("condition", c.value)}
                className={`w-full text-left text-sm px-2 py-1.5 rounded-lg transition-colors ${
                  condition === c.value
                    ? "bg-[#0071CE] text-white font-medium"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-gray-800 mb-2 text-sm">Price Range (AED)</h3>
          <div className="flex items-center gap-2">
            <input
              type="number"
              placeholder="Min"
              value={minPrice}
              onChange={(e) => onChange("min_price", e.target.value)}
              className="w-full border rounded-lg px-2 py-1.5 text-sm outline-none focus:ring-1 focus:ring-[#0071CE]"
            />
            <span className="text-gray-400">—</span>
            <input
              type="number"
              placeholder="Max"
              value={maxPrice}
              onChange={(e) => onChange("max_price", e.target.value)}
              className="w-full border rounded-lg px-2 py-1.5 text-sm outline-none focus:ring-1 focus:ring-[#0071CE]"
            />
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-gray-800 mb-2 text-sm">Listing Type</h3>
          <div className="space-y-1">
            {[
              { label: "All Types", value: "" },
              { label: "🔨 Auction", value: "auction" },
              { label: "⚡ Buy Now", value: "fixed" },
            ].map((t) => (
              <button
                key={t.value}
                onClick={() => onChange("type", t.value)}
                className="w-full text-left text-sm px-2 py-1.5 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
