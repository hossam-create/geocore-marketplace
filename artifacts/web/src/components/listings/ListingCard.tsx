import { Link } from "wouter";
import { CountdownTimer } from "@/components/ui/CountdownTimer";
import { formatPrice } from "@/lib/utils";
import { Heart, MapPin, Star } from "lucide-react";
import { useState } from "react";

interface ListingCardProps {
  listing: any;
  onFavorite?: (id: string) => void;
}

const CONDITION_STYLES: Record<string, string> = {
  new: "bg-green-50 text-green-700 border border-green-200",
  "like-new": "bg-emerald-50 text-emerald-700 border border-emerald-200",
  good: "bg-blue-50 text-blue-700 border border-blue-200",
  fair: "bg-amber-50 text-amber-700 border border-amber-200",
  used: "bg-gray-100 text-gray-600 border border-gray-200",
};

const CONDITION_LABELS: Record<string, string> = {
  new: "New",
  "like-new": "Like New",
  good: "Good",
  fair: "Fair",
  used: "Used",
};

export function ListingCard({ listing, onFavorite }: ListingCardProps) {
  const [saved, setSaved] = useState(false);
  const isAuction = listing.type === "auction" || listing.is_auction || listing.isAuction;
  const price = isAuction
    ? listing.current_bid ?? listing.currentBid ?? listing.start_price ?? listing.startPrice ?? listing.price ?? 0
    : listing.price ?? 0;
  const imageUrl =
    listing.images?.[0]?.url ||
    listing.image_url ||
    `https://picsum.photos/seed/${listing.id}/300/300`;
  const location = listing.city || listing.location?.city || listing.location || "GCC";
  const endsAt = listing.ends_at || listing.auctionEndsAt;
  const condition = listing.condition;
  const bidCount = listing.bid_count ?? listing.bids_count ?? listing.bidCount;
  const rating = listing.seller?.rating ?? listing.rating;

  const handleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setSaved((s) => !s);
    onFavorite?.(listing.id);
  };

  return (
    <Link href={`/listings/${listing.id}`}>
      <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-gray-200 shadow-sm hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 cursor-pointer group h-full flex flex-col">

        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-gray-50">
          <img
            src={imageUrl}
            alt={listing.title}
            className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
            onError={(e) => {
              (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${listing.id ?? "item"}/300/300`;
            }}
          />

          {/* Type badge */}
          <span
            className={`absolute top-2.5 left-2.5 text-white text-[10px] font-black px-2.5 py-1 rounded-full tracking-wide shadow ${
              isAuction ? "bg-rose-500" : "bg-[#0071CE]"
            }`}
          >
            {isAuction ? "AUCTION" : "BUY NOW"}
          </span>

          {/* Featured badge */}
          {(listing.is_featured || listing.isFeatured) && (
            <span className="absolute top-2.5 right-10 bg-[#FFC220] text-gray-900 text-[10px] font-black px-2.5 py-1 rounded-full shadow">
              TOP
            </span>
          )}

          {/* Save / Heart */}
          <button
            onClick={handleSave}
            aria-label="Save listing"
            className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center transition-all shadow ${
              saved
                ? "bg-red-500 text-white"
                : "bg-white/90 hover:bg-red-50 text-gray-400 hover:text-red-500"
            }`}
          >
            <Heart size={14} fill={saved ? "currentColor" : "none"} />
          </button>

          {/* Countdown overlay for auctions */}
          {isAuction && endsAt && (
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent px-3 py-2">
              <CountdownTimer endsAt={endsAt} compact />
            </div>
          )}
        </div>

        {/* Body */}
        <div className="p-3 flex flex-col flex-1 gap-1.5">
          <p className="text-sm text-gray-800 font-semibold line-clamp-2 leading-snug flex-1 group-hover:text-[#0071CE] transition-colors">
            {listing.title}
          </p>

          {/* Condition pill */}
          {condition && CONDITION_LABELS[condition] && (
            <span
              className={`self-start text-[10px] font-bold px-2 py-0.5 rounded-full ${
                CONDITION_STYLES[condition] ?? "bg-gray-100 text-gray-500"
              }`}
            >
              {CONDITION_LABELS[condition]}
            </span>
          )}

          {/* Price */}
          <div>
            <p className="text-lg font-black text-gray-900 leading-tight">
              {formatPrice(price, listing.currency || "AED")}
            </p>
            {isAuction && (
              <p className="text-xs text-gray-400 font-medium mt-0.5">
                {bidCount != null ? `${bidCount} bid${bidCount !== 1 ? "s" : ""}` : "Starting bid"}
              </p>
            )}
          </div>

          {/* Footer: location + rating */}
          <div className="flex items-center justify-between mt-auto pt-1.5 border-t border-gray-50">
            <span className="flex items-center gap-1 text-xs text-gray-400 font-medium">
              <MapPin size={11} className="text-gray-300" />
              {location}
            </span>
            {rating && (
              <span className="flex items-center gap-0.5 text-xs text-amber-500 font-bold">
                <Star size={11} fill="currentColor" />
                {Number(rating).toFixed(1)}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
