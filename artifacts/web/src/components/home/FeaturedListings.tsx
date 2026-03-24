import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import api from "@/lib/api";
import { ListingCard } from "@/components/listings/ListingCard";
import { LoadingGrid } from "@/components/ui/LoadingGrid";
import { Star } from "lucide-react";

const MOCK_LISTINGS = [
  { id: "f1", title: "iPhone 15 Pro Max 256GB Space Black", price: 4200, currency: "AED", type: "fixed", is_featured: true, city: "Dubai", condition: "new", rating: 4.9 },
  { id: "f2", title: "Toyota Camry 2023 — Full Option", price: 89000, currency: "AED", type: "auction", is_featured: true, city: "Abu Dhabi", condition: "like-new", rating: 4.8 },
  { id: "f3", title: "MacBook Pro M3 Max 14-inch", price: 9500, currency: "AED", type: "fixed", is_featured: true, city: "Riyadh", condition: "new", rating: 5 },
  { id: "f4", title: "Chanel Classic Flap Medium — Beige", price: 18000, currency: "AED", type: "auction", is_featured: true, city: "Kuwait City", condition: "good", rating: 4.7 },
  { id: "f5", title: 'Samsung 85" Neo QLED 8K Smart TV', price: 12000, currency: "AED", type: "fixed", is_featured: false, city: "Doha", condition: "new", rating: 4.6 },
  { id: "f6", title: "Dubai JBR Sea View 2BR Apartment", price: 4200000, currency: "AED", type: "fixed", is_featured: true, city: "Dubai", condition: "new", rating: 4.9 },
  { id: "f7", title: "Rolex Datejust 41mm Oyster", price: 38000, currency: "AED", type: "auction", is_featured: true, city: "Manama", condition: "like-new", rating: 4.8 },
  { id: "f8", title: "PlayStation 5 Slim + 3 Games Bundle", price: 2100, currency: "AED", type: "fixed", is_featured: false, city: "Muscat", condition: "new", rating: 4.5 },
];

export function FeaturedListings() {
  const { data: listings, isLoading } = useQuery({
    queryKey: ["listings", "featured"],
    queryFn: () => api.get("/listings?is_featured=true&per_page=12").then((r) => r.data.data),
    retry: false,
  });

  const displayListings = listings?.length ? listings : MOCK_LISTINGS;

  return (
    <section>
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
          <Star size={18} className="text-[#FFC220]" fill="currentColor" />
          Featured Listings
        </h2>
        <Link
          href="/listings"
          className="text-[#0071CE] text-sm font-semibold hover:underline"
        >
          See all →
        </Link>
      </div>

      {isLoading ? (
        <LoadingGrid count={8} />
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {displayListings.slice(0, 8).map((listing: any) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      )}
    </section>
  );
}
