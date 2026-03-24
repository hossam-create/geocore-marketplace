import { useState } from "react";
import { useListings, useListingActions } from "@/hooks/use-listings";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, Download, CheckCircle, XCircle, Eye, Star, Check, X } from "lucide-react";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";

const TABS = ["pending", "active", "sold", "expired", "rejected"];

export default function ListingsPage() {
  const [status, setStatus] = useState("pending");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<string[]>([]);
  const { toast } = useToast();

  const { data, isLoading } = useListings(status, search, page);
  const actions = useListingActions();

  const handleBulkAction = (action: 'approve' | 'reject') => {
    const mutation = action === 'approve' ? actions.bulkApprove : actions.bulkReject;
    mutation.mutate(selected, {
      onSuccess: () => {
        toast({ title: `Successfully ${action}d ${selected.length} listings` });
        setSelected([]);
      }
    });
  };

  const handleSingleAction = (id: string, action: 'approve' | 'reject') => {
    const mutation = action === 'approve' ? actions.approve : actions.reject;
    mutation.mutate(id, {
      onSuccess: () => toast({ title: `Listing ${action}d` })
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-display tracking-tight text-foreground">Listings Management</h1>
          <p className="text-muted-foreground mt-1">{data?.meta?.total?.toLocaleString() || 0} total listings across the platform</p>
        </div>
        <Button className="bg-white text-black hover:bg-gray-100 dark:bg-white/10 dark:text-white border shadow-sm">
          <Download className="w-4 h-4 mr-2" /> Export CSV
        </Button>
      </div>

      <Card className="p-4 border-none shadow-sm">
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
          <div className="flex bg-muted/50 p-1 rounded-xl overflow-x-auto w-full sm:w-auto">
            {TABS.map(s => (
              <button
                key={s}
                onClick={() => { setStatus(s); setSelected([]); setPage(1); }}
                className={`px-4 py-2 rounded-lg text-sm font-semibold capitalize whitespace-nowrap transition-all duration-200 ${
                  status === s 
                    ? "bg-background text-foreground shadow-sm" 
                    : "text-muted-foreground hover:text-foreground hover:bg-background/50"
                }`}
              >
                {s}
                {s === "pending" && data?.pending_count > 0 && (
                  <span className="ml-2 bg-destructive text-destructive-foreground text-[10px] px-2 py-0.5 rounded-full">
                    {data.pending_count}
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by title, ID, or seller..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-9 rounded-xl bg-muted/30 border-transparent focus-visible:ring-primary"
            />
          </div>
        </div>
      </Card>

      {selected.length > 0 && (
        <div className="bg-primary/10 border border-primary/20 rounded-xl p-3 flex items-center gap-4 animate-in fade-in slide-in-from-top-2">
          <span className="text-primary font-semibold ml-2">{selected.length} selected</span>
          <Button size="sm" onClick={() => handleBulkAction('approve')} className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg">
            <CheckCircle className="w-4 h-4 mr-2" /> Approve All
          </Button>
          <Button size="sm" variant="destructive" onClick={() => handleBulkAction('reject')} className="rounded-lg">
            <XCircle className="w-4 h-4 mr-2" /> Reject All
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setSelected([])} className="ml-auto text-muted-foreground hover:text-foreground">
            Clear Selection
          </Button>
        </div>
      )}

      <Card className="border-none shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted/50 text-muted-foreground uppercase text-xs font-semibold">
              <tr>
                <th className="p-4 w-12">
                  <input 
                    type="checkbox"
                    className="rounded border-muted-foreground/30 text-primary focus:ring-primary"
                    checked={data?.data?.length > 0 && selected.length === data?.data?.length}
                    onChange={e => setSelected(e.target.checked ? data?.data?.map((l:any) => l.id) : [])}
                  />
                </th>
                <th className="p-4">Listing</th>
                <th className="p-4">Seller</th>
                <th className="p-4">Category</th>
                <th className="p-4">Price</th>
                <th className="p-4">Type</th>
                <th className="p-4">Location</th>
                <th className="p-4">Date</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {isLoading ? (
                <tr><td colSpan={9} className="p-8 text-center text-muted-foreground">Loading...</td></tr>
              ) : data?.data?.map((listing: any) => (
                <tr key={listing.id} className="hover:bg-muted/20 transition-colors group">
                  <td className="p-4">
                    <input 
                      type="checkbox"
                      className="rounded border-muted-foreground/30 text-primary focus:ring-primary"
                      checked={selected.includes(listing.id)}
                      onChange={e => {
                        if (e.target.checked) setSelected([...selected, listing.id]);
                        else setSelected(selected.filter(id => id !== listing.id));
                      }}
                    />
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img src={listing.images[0]?.url} className="w-12 h-12 rounded-lg object-cover bg-muted" alt="" />
                      <div>
                        <p className="font-semibold text-foreground line-clamp-1">{listing.title}</p>
                        <p className="text-xs text-muted-foreground font-mono">{listing.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 font-medium">{listing.user.name}</td>
                  <td className="p-4"><Badge variant="outline" className="bg-background">{listing.category.name_en}</Badge></td>
                  <td className="p-4 font-bold">{listing.currency} {listing.price.toLocaleString()}</td>
                  <td className="p-4">
                    <Badge variant={listing.type === "auction" ? "secondary" : "default"} className="capitalize">
                      {listing.type}
                    </Badge>
                  </td>
                  <td className="p-4 text-muted-foreground">{listing.city}, {listing.country}</td>
                  <td className="p-4 text-muted-foreground">{format(new Date(listing.created_at), "MMM d, yyyy")}</td>
                  <td className="p-4">
                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button size="icon" variant="ghost" className="h-8 w-8 text-muted-foreground hover:text-primary">
                        <Eye className="w-4 h-4" />
                      </Button>
                      {listing.status === "pending" && (
                        <>
                          <Button size="icon" variant="ghost" className="h-8 w-8 text-emerald-500 hover:text-emerald-600 hover:bg-emerald-50" onClick={() => handleSingleAction(listing.id, 'approve')}>
                            <Check className="w-4 h-4" />
                          </Button>
                          <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10" onClick={() => handleSingleAction(listing.id, 'reject')}>
                            <X className="w-4 h-4" />
                          </Button>
                        </>
                      )}
                      <Button size="icon" variant="ghost" className="h-8 w-8 text-amber-500 hover:text-amber-600 hover:bg-amber-50">
                        <Star className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination mock */}
        <div className="p-4 border-t flex items-center justify-between text-sm text-muted-foreground bg-muted/10">
          <span>Showing 1 to 25 of {data?.meta?.total} entries</span>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage(p => p - 1)}>Previous</Button>
            <Button variant="outline" size="sm" onClick={() => setPage(p => p + 1)}>Next</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
