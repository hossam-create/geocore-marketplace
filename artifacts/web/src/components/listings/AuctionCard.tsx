import { Link } from "wouter";
import { CountdownTimer } from "@/components/ui/CountdownTimer";
import { formatPrice } from "@/lib/utils";
import { Users } from "lucide-react";

export function AuctionCard({ auction }: { auction: any }) {
  const currentBid = auction.current_bid ?? auction.currentBid ?? auction.start_price ?? 0;
  const imageUrl =
    auction.listing?.images?.[0]?.url ||
    auction.images?.[0]?.url ||
    `https://picsum.photos/seed/${auction.id}/300/200`;
  const title = auction.listing?.title || auction.title || "Auction Item";
  const endsAt = auction.ends_at || auction.endsAt || auction.auctionEndsAt;

  return (
    <Link href={`/listings/${auction.listing_id || auction.id}`}>
      <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 cursor-pointer group">
        <div className="relative">
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-44 object-cover group-hover:scale-[1.02] transition-transform duration-300"
            onError={(e) => {
              (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${auction.id}/300/200`;
            }}
          />
          <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-md">
            🔨 LIVE
          </span>
        </div>
        <div className="p-3">
          <p className="text-sm text-gray-800 font-medium line-clamp-2 leading-snug">{title}</p>
          <div className="mt-2 bg-[#0071CE] rounded-lg p-2.5 text-white">
            <p className="text-xs text-blue-200">Current Bid</p>
            <p className="text-lg font-extrabold">
              {formatPrice(currentBid, auction.currency || "AED")}
            </p>
            {endsAt && <CountdownTimer endsAt={endsAt} className="text-yellow-300" />}
            {auction.bid_count !== undefined && (
              <p className="text-xs text-blue-200 mt-1 flex items-center gap-1">
                <Users size={11} /> {auction.bid_count} bids
              </p>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
