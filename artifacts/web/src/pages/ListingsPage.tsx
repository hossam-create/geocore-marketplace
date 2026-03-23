import { useState, useEffect } from "react";
import { useSearch } from "wouter";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import { ListingCard } from "@/components/listings/ListingCard";
import { FiltersPanel } from "@/components/listings/FiltersPanel";
import { LoadingGrid } from "@/components/ui/LoadingGrid";
import { SlidersHorizontal } from "lucide-react";

const SORT_OPTIONS = [
  { label: "Newest First", value: "newest" },
  { label: "Oldest First", value: "oldest" },
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
];

const MOCK_LISTINGS = [
  { id: "1", title: "iPhone 15 Pro Max 256GB", price: 4200, currency: "AED", type: "fixed", city: "Dubai", condition: "new", category: { slug: "electronics" }, attributes: { brand: "Apple", storage: "256GB", ram: "8GB" } },
  { id: "2", title: "Toyota Camry 2023", price: 89000, current_bid: 75000, currency: "AED", type: "auction", city: "Abu Dhabi", auctionEndsAt: new Date(Date.now() + 7200000).toISOString(), category: { slug: "vehicles" }, attributes: { make: "Toyota", model: "Camry", year: 2023, mileage: 12000, color: "White" } },
  { id: "3", title: "MacBook Pro M3 Max", price: 9500, currency: "AED", type: "fixed", city: "Riyadh", condition: "new", category: { slug: "electronics" }, attributes: { brand: "Apple", storage: "1TB", ram: "36GB" } },
  { id: "4", title: "Chanel Classic Flap", price: 18000, current_bid: 14500, currency: "AED", type: "auction", city: "Kuwait City", auctionEndsAt: new Date(Date.now() + 3600000).toISOString(), category: { slug: "jewelry" }, attributes: { material: "Leather", brand: "Chanel" } },
  { id: "5", title: "Samsung 85\" QLED 8K TV", price: 12000, currency: "AED", type: "fixed", city: "Doha", condition: "new", category: { slug: "electronics" }, attributes: { brand: "Samsung", storage: "N/A" } },
  { id: "6", title: "Dubai JBR 2BR Apartment", price: 4200000, currency: "AED", type: "fixed", city: "Dubai", condition: "new", category: { slug: "real-estate" }, attributes: { bedrooms: 2, bathrooms: 2, area: 120, furnished: "yes", floor: 8 } },
  { id: "7", title: "Rolex Datejust 41mm", price: 38000, currency: "AED", type: "auction", city: "Manama", auctionEndsAt: new Date(Date.now() + 86400000).toISOString(), category: { slug: "jewelry" }, attributes: { material: "Stainless Steel", brand: "Rolex" } },
  { id: "8", title: "PlayStation 5 Slim Bundle", price: 2100, currency: "AED", type: "fixed", city: "Muscat", condition: "new", category: { slug: "gaming" }, attributes: { platform: "PlayStation 5", brand: "Sony", storage: "1TB" } },
  { id: "9", title: "DJI Mavic 3 Pro", price: 7200, currency: "AED", type: "fixed", city: "Dubai", condition: "new", category: { slug: "electronics" }, attributes: { brand: "DJI", storage: "N/A" } },
  { id: "10", title: "BMW 3 Series 2022", price: 180000, currency: "AED", type: "auction", city: "Dubai", auctionEndsAt: new Date(Date.now() + 172800000).toISOString(), category: { slug: "vehicles" }, attributes: { make: "BMW", model: "3 Series", year: 2022, mileage: 35000, color: "Black" } },
  { id: "11", title: "Louis Vuitton Neverfull MM", price: 5500, currency: "AED", type: "fixed", city: "Dubai", condition: "like-new", category: { slug: "clothing" }, attributes: { brand: "Louis Vuitton", size: "MM", color: "Brown" } },
  { id: "12", title: "Nintendo Switch OLED", price: 1200, currency: "AED", type: "fixed", city: "Dubai", condition: "new", category: { slug: "gaming" }, attributes: { platform: "Nintendo Switch", brand: "Nintendo", storage: "64GB" } },
];

export default function ListingsPage() {
  const searchStr = useSearch();
  const params = new URLSearchParams(searchStr);

  const [filters, setFilters] = useState({
    q: params.get("q") || "",
    category: params.get("category") || "",
    condition: "",
    min_price: "",
    max_price: "",
    type: "",
    sort: "newest",
  });

  const [attrFilters, setAttrFilters] = useState<Record<string, string>>({});

  const [showMobileFilters, setShowMobileFilters] = useState(false);

  useEffect(() => {
    setFilters((f) => ({
      ...f,
      q: params.get("q") || "",
      category: params.get("category") || "",
    }));
    setAttrFilters({});
  }, [searchStr]);

  const queryKey = ["listings", filters, attrFilters];
  const { data: listings, isLoading, error } = useQuery({
    queryKey,
    queryFn: () => {
      const p = new URLSearchParams();
      if (filters.q) p.set("search", filters.q);
      if (filters.category) p.set("category", filters.category);
      if (filters.condition) p.set("condition", filters.condition);
      if (filters.min_price) p.set("min_price", filters.min_price);
      if (filters.max_price) p.set("max_price", filters.max_price);
      if (filters.type) p.set("type", filters.type);
      p.set("sort", filters.sort);
      p.set("per_page", "24");
      Object.entries(attrFilters).forEach(([key, val]) => {
        if (val) p.set(`attr_${key}`, val);
      });
      return api.get(`/listings?${p.toString()}`).then((r) => r.data.data);
    },
    retry: false,
  });

  const handleFilterChange = (key: string, value: string) => {
    setFilters((f) => ({ ...f, [key]: value }));
    if (key === "category") {
      setAttrFilters({});
    }
  };

  const handleAttrFilterChange = (key: string, value: string) => {
    setAttrFilters((prev) => ({ ...prev, [key]: value }));
  };

  const displayListings = (listings?.length ? listings : MOCK_LISTINGS).filter((l: any) => {
    if (filters.q && !l.title.toLowerCase().includes(filters.q.toLowerCase())) return false;
    if (filters.category && l.category?.slug !== filters.category) return false;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {filters.category
              ? `${filters.category.charAt(0).toUpperCase() + filters.category.slice(1).replace("-", " ")} Listings`
              : filters.q
              ? `Results for "${filters.q}"`
              : "All Listings"}
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            {displayListings.length.toLocaleString()} items found
          </p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={filters.sort}
            onChange={(e) => handleFilterChange("sort", e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 outline-none focus:ring-1 focus:ring-[#0071CE]"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
          <button
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="md:hidden flex items-center gap-1.5 border border-gray-200 rounded-lg px-3 py-2 text-sm"
          >
            <SlidersHorizontal size={15} /> Filters
          </button>
        </div>
      </div>

      <div className="flex gap-6">
        <FiltersPanel
          category={filters.category}
          condition={filters.condition}
          minPrice={filters.min_price}
          maxPrice={filters.max_price}
          attrFilters={attrFilters}
          onChange={handleFilterChange}
          onAttrFilterChange={handleAttrFilterChange}
        />

        <div className="flex-1 min-w-0">
          {isLoading ? (
            <LoadingGrid count={12} />
          ) : displayListings.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <p className="text-4xl mb-3">🔍</p>
              <p className="font-semibold text-lg">No listings found</p>
              <p className="text-sm mt-1">Try adjusting your filters</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {displayListings.map((listing: any) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
