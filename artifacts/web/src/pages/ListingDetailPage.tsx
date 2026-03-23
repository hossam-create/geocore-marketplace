import { useParams, useLocation } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import api from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import { getCategorySchema, formatFieldValue } from "@/lib/categoryFields";
import { CountdownTimer } from "@/components/ui/CountdownTimer";
import { useAuthStore } from "@/store/auth";
import { Heart, Star, MessageCircle, Share2, ChevronLeft } from "lucide-react";

export default function ListingDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const [, navigate] = useLocation();
  const { isAuthenticated } = useAuthStore();
  const qc = useQueryClient();
  const [activeImage, setActiveImage] = useState(0);
  const [bidAmount, setBidAmount] = useState("");
  const [bidMessage, setBidMessage] = useState("");

  const { data: listing, isLoading, error } = useQuery({
    queryKey: ["listing", id],
    queryFn: () => api.get(`/listings/${id}`).then((r) => r.data.data),
    retry: 1,
  });

  const bidMutation = useMutation({
    mutationFn: (amount: number) =>
      api.post(`/listings/${id}/bid`, { amount }).then((r) => r.data),
    onSuccess: () => {
      setBidMessage("Bid placed successfully! 🎉");
      qc.invalidateQueries({ queryKey: ["listing", id] });
    },
    onError: (err: any) => {
      setBidMessage(err?.response?.data?.message || "Failed to place bid.");
    },
  });

  const handleBid = () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    const amount = Number(bidAmount);
    if (!amount || amount <= 0) {
      setBidMessage("Please enter a valid bid amount.");
      return;
    }
    bidMutation.mutate(amount);
  };

  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="h-96 bg-gray-100 rounded-2xl animate-pulse" />
          <div className="space-y-4">
            <div className="h-8 bg-gray-100 rounded animate-pulse" />
            <div className="h-12 w-1/2 bg-gray-100 rounded animate-pulse" />
            <div className="h-32 bg-gray-100 rounded animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !listing) {
    return (
      <div className="text-center py-20 text-gray-400">
        <p className="text-5xl mb-4">😕</p>
        <p className="text-lg font-semibold">Listing not found</p>
        <button onClick={() => navigate("/listings")} className="mt-4 text-[#0071CE] hover:underline text-sm">
          ← Back to listings
        </button>
      </div>
    );
  }

  const images = listing.images?.length
    ? listing.images.map((img: any) => img.url || img)
    : [`https://picsum.photos/seed/${id}/600/400`];

  const isAuction = listing.type === "auction" || listing.is_auction;
  const price = isAuction
    ? listing.current_bid ?? listing.start_price ?? 0
    : listing.price ?? 0;

  const categorySlug = listing.category?.slug;
  const schema = getCategorySchema(categorySlug);
  const attributes: Record<string, unknown> = listing.attributes ?? {};

  const specRows = schema
    ? schema.fields
        .map((field) => {
          const raw = attributes[field.name];
          const formatted = formatFieldValue(field, raw);
          if (!formatted) return null;
          return { label: field.label, value: formatted };
        })
        .filter((r): r is { label: string; value: string } => r !== null)
    : [];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <button
        onClick={() => navigate("/listings")}
        className="flex items-center gap-1.5 text-gray-500 hover:text-[#0071CE] text-sm mb-6 transition-colors"
      >
        <ChevronLeft size={16} /> Back to listings
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div>
          <div className="rounded-2xl overflow-hidden bg-gray-50 mb-3 shadow-sm">
            <img
              src={images[activeImage]}
              alt={listing.title}
              className="w-full h-96 object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${id}/600/400`;
              }}
            />
          </div>
          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto">
              {images.map((img: string, i: number) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`shrink-0 rounded-lg overflow-hidden border-2 transition-colors ${
                    activeImage === i ? "border-[#0071CE]" : "border-transparent"
                  }`}
                >
                  <img src={img} alt={`img-${i}`} className="w-16 h-16 object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <div className="flex items-start justify-between gap-4">
            <h1 className="text-2xl font-bold text-gray-900 leading-snug">{listing.title}</h1>
            <div className="flex gap-2 shrink-0">
              <button className="p-2 border rounded-xl hover:bg-gray-50 transition-colors" title="Add to watchlist">
                <Heart size={18} className="text-gray-400 hover:text-red-500" />
              </button>
              <button className="p-2 border rounded-xl hover:bg-gray-50 transition-colors" title="Share">
                <Share2 size={18} className="text-gray-400" />
              </button>
            </div>
          </div>

          <div className="mt-3 flex items-baseline gap-3">
            <p className="text-3xl font-extrabold text-[#0071CE]">
              {formatPrice(price, listing.currency || "AED")}
            </p>
            {isAuction && <span className="text-sm text-gray-500">current bid</span>}
          </div>

          {isAuction && listing.ends_at && (
            <div className="mt-2 flex items-center gap-2">
              <span className="text-sm text-gray-500">Ends in:</span>
              <CountdownTimer endsAt={listing.ends_at} />
            </div>
          )}

          <div className="flex flex-wrap gap-3 mt-4">
            {listing.condition && (
              <span className="bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full capitalize">
                {listing.condition}
              </span>
            )}
            {listing.city && (
              <span className="bg-gray-100 text-gray-600 text-xs font-medium px-3 py-1.5 rounded-full">
                📍 {listing.city}
              </span>
            )}
            {listing.category?.name && (
              <span className="bg-gray-100 text-gray-600 text-xs font-medium px-3 py-1.5 rounded-full">
                {listing.category.name}
              </span>
            )}
          </div>

          <div className="mt-5">
            <h3 className="font-semibold text-gray-800 mb-2 text-sm">Description</h3>
            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">
              {listing.description || "No description provided."}
            </p>
          </div>

          {specRows.length > 0 && (
            <div className="mt-5 bg-gray-50 rounded-xl p-4">
              <h3 className="font-semibold text-gray-800 mb-3 text-sm">Specifications</h3>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                {specRows.map((row) => (
                  <div key={row.label}>
                    <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">{row.label}</p>
                    <p className="text-sm text-gray-800 font-semibold mt-0.5">{row.value}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {listing.seller && (
            <div className="mt-5 p-4 bg-gray-50 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#0071CE] flex items-center justify-center text-white font-bold">
                  {listing.seller.name?.[0] || "S"}
                </div>
                <div>
                  <p className="font-semibold text-sm text-gray-800">{listing.seller.name}</p>
                  {listing.seller.rating && (
                    <p className="text-xs text-gray-500 flex items-center gap-1">
                      <Star size={11} fill="#FFC220" className="text-[#FFC220]" />
                      {listing.seller.rating.toFixed(1)} · Member
                    </p>
                  )}
                </div>
              </div>
              <button className="flex items-center gap-1.5 text-sm text-[#0071CE] font-semibold hover:underline">
                <MessageCircle size={15} /> Message
              </button>
            </div>
          )}

          <div className="mt-6 space-y-3">
            {isAuction ? (
              <>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={bidAmount}
                    onChange={(e) => {
                      setBidAmount(e.target.value);
                      setBidMessage("");
                    }}
                    placeholder={`Min: ${formatPrice(Number(price) + 100, listing.currency || "AED")}`}
                    className="flex-1 border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#0071CE]"
                  />
                  <button
                    onClick={handleBid}
                    disabled={bidMutation.isPending}
                    className="bg-red-500 hover:bg-red-600 text-white font-bold px-5 py-3 rounded-xl transition-colors disabled:opacity-60"
                  >
                    {bidMutation.isPending ? "Bidding..." : "🔨 Bid"}
                  </button>
                </div>
                {bidMessage && (
                  <p className={`text-sm ${bidMessage.includes("success") ? "text-green-600" : "text-red-500"}`}>
                    {bidMessage}
                  </p>
                )}
              </>
            ) : (
              <button
                onClick={() => {
                  if (!isAuthenticated) navigate("/login");
                }}
                className="w-full bg-[#0071CE] hover:bg-[#005BA1] text-white font-bold py-3.5 rounded-xl transition-colors text-sm"
              >
                Buy Now · {formatPrice(price, listing.currency || "AED")}
              </button>
            )}

            <button className="w-full border-2 border-[#0071CE] text-[#0071CE] font-bold py-3.5 rounded-xl hover:bg-blue-50 transition-colors text-sm flex items-center justify-center gap-2">
              <MessageCircle size={16} /> Message Seller
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
