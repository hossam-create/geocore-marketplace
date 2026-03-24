import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import {
  ShieldCheck,
  ShieldX,
  Clock,
  Eye,
  CheckCircle2,
  XCircle,
  AlertCircle,
  RefreshCcw,
  Search,
  User,
  FileImage,
} from "lucide-react";

const API = import.meta.env.VITE_API_URL ?? "http://localhost:3001/api";

type KYCStatus = "pending" | "under_review" | "approved" | "rejected";

interface KYCDocument {
  id: string;
  document_type: string;
  file_url: string;
  side: string;
  verified: boolean;
  created_at: string;
}

interface KYCProfile {
  id: string;
  user_id: string;
  status: KYCStatus;
  full_name: string;
  id_number: string;
  country: string;
  nationality: string;
  date_of_birth: string;
  rejection_reason?: string;
  approved_at?: string;
  expires_at?: string;
  risk_level: "low" | "medium" | "high";
  documents: KYCDocument[];
  created_at: string;
  updated_at: string;
}

interface KYCStats {
  total: number;
  pending: number;
  under_review: number;
  approved: number;
  rejected: number;
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function statusConfig(status: KYCStatus) {
  switch (status) {
    case "approved":
      return { label: "Approved", color: "bg-green-100 text-green-700 border-green-200", icon: CheckCircle2 };
    case "rejected":
      return { label: "Rejected", color: "bg-red-100 text-red-700 border-red-200", icon: XCircle };
    case "under_review":
      return { label: "Under Review", color: "bg-blue-100 text-blue-700 border-blue-200", icon: RefreshCcw };
    default:
      return { label: "Pending", color: "bg-yellow-100 text-yellow-700 border-yellow-200", icon: Clock };
  }
}

function riskConfig(risk: string) {
  if (risk === "high") return "bg-red-100 text-red-700";
  if (risk === "medium") return "bg-orange-100 text-orange-700";
  return "bg-green-100 text-green-700";
}

function docTypeLabel(t: string) {
  const labels: Record<string, string> = {
    emirates_id: "Emirates ID",
    passport: "Passport",
    national_id: "National ID",
    residence_visa: "Residence Visa",
    driving_license: "Driving License",
    selfie: "Live Selfie",
  };
  return labels[t] ?? t.replace(/_/g, " ");
}

function countryFlag(code: string) {
  const flags: Record<string, string> = {
    ARE: "🇦🇪",
    SAU: "🇸🇦",
    KWT: "🇰🇼",
    QAT: "🇶🇦",
    BHR: "🇧🇭",
    OMN: "🇴🇲",
  };
  return flags[code] ?? "🌍";
}

// ── API hooks ─────────────────────────────────────────────────────────────────

function useKYCStats() {
  return useQuery<KYCStats>({
    queryKey: ["kyc-stats"],
    queryFn: async () => {
      const r = await fetch(`${API}/v1/kyc/admin/stats`);
      const j = await r.json();
      return j.data;
    },
    refetchInterval: 30000,
  });
}

function useKYCList(status: string) {
  return useQuery<{ data: KYCProfile[]; meta: { total: number } }>({
    queryKey: ["kyc-list", status],
    queryFn: async () => {
      const params = new URLSearchParams({ per_page: "50" });
      if (status && status !== "all") params.set("status", status);
      const r = await fetch(`${API}/v1/kyc/admin/list?${params}`);
      return r.json();
    },
  });
}

// ── Stat Card ─────────────────────────────────────────────────────────────────

function StatCard({
  label,
  value,
  icon: Icon,
  color,
  onClick,
  active,
}: {
  label: string;
  value: number;
  icon: React.ElementType;
  color: string;
  onClick: () => void;
  active: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex-1 min-w-[130px] rounded-xl border p-4 text-left transition-all ${
        active ? "ring-2 ring-[#0071CE] shadow-md" : "hover:shadow-sm"
      } bg-white`}
    >
      <div className={`inline-flex p-2 rounded-lg ${color} mb-3`}>
        <Icon className="w-4 h-4" />
      </div>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      <p className="text-xs text-gray-500 mt-0.5">{label}</p>
    </button>
  );
}

// ── Profile Detail Dialog ──────────────────────────────────────────────────────

function ProfileDialog({
  profile,
  onClose,
}: {
  profile: KYCProfile | null;
  onClose: () => void;
}) {
  const [rejectReason, setRejectReason] = useState("");
  const [showRejectForm, setShowRejectForm] = useState(false);
  const { toast } = useToast();
  const qc = useQueryClient();

  const approveMut = useMutation({
    mutationFn: async () => {
      const r = await fetch(`${API}/v1/kyc/admin/${profile!.id}/approve`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      });
      if (!r.ok) throw new Error("Failed");
    },
    onSuccess: () => {
      toast({ title: "KYC Approved", description: `${profile!.full_name}'s identity has been verified.` });
      qc.invalidateQueries({ queryKey: ["kyc-list"] });
      qc.invalidateQueries({ queryKey: ["kyc-stats"] });
      onClose();
    },
  });

  const reviewMut = useMutation({
    mutationFn: async () => {
      const r = await fetch(`${API}/v1/kyc/admin/${profile!.id}/under-review`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      });
      if (!r.ok) throw new Error("Failed");
    },
    onSuccess: () => {
      toast({ title: "Marked as Under Review" });
      qc.invalidateQueries({ queryKey: ["kyc-list"] });
      qc.invalidateQueries({ queryKey: ["kyc-stats"] });
      onClose();
    },
  });

  const rejectMut = useMutation({
    mutationFn: async () => {
      if (!rejectReason.trim()) throw new Error("Reason required");
      const r = await fetch(`${API}/v1/kyc/admin/${profile!.id}/reject`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reason: rejectReason }),
      });
      if (!r.ok) throw new Error("Failed");
    },
    onSuccess: () => {
      toast({ title: "KYC Rejected", description: "User will be notified." });
      qc.invalidateQueries({ queryKey: ["kyc-list"] });
      qc.invalidateQueries({ queryKey: ["kyc-stats"] });
      onClose();
    },
    onError: (e: Error) => toast({ title: "Error", description: e.message, variant: "destructive" }),
  });

  if (!profile) return null;
  const { label, color, icon: StatusIcon } = statusConfig(profile.status);

  return (
    <Dialog open={!!profile} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#0071CE]/10 flex items-center justify-center">
              <User className="w-5 h-5 text-[#0071CE]" />
            </div>
            <div>
              <p className="text-base font-semibold">{profile.full_name}</p>
              <p className="text-xs text-gray-400 font-normal">KYC #{profile.id}</p>
            </div>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-5">
          {/* Status + Risk */}
          <div className="flex items-center gap-3">
            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${color}`}>
              <StatusIcon className="w-3.5 h-3.5" />
              {label}
            </span>
            <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${riskConfig(profile.risk_level)}`}>
              {profile.risk_level.toUpperCase()} RISK
            </span>
          </div>

          {/* Personal details */}
          <div className="grid grid-cols-2 gap-3 bg-gray-50 rounded-xl p-4 text-sm">
            <div>
              <p className="text-gray-400 text-xs mb-0.5">ID Number</p>
              <p className="font-mono font-medium">{profile.id_number}</p>
            </div>
            <div>
              <p className="text-gray-400 text-xs mb-0.5">Date of Birth</p>
              <p>{profile.date_of_birth}</p>
            </div>
            <div>
              <p className="text-gray-400 text-xs mb-0.5">Country</p>
              <p>{countryFlag(profile.country)} {profile.country}</p>
            </div>
            <div>
              <p className="text-gray-400 text-xs mb-0.5">Nationality</p>
              <p>{countryFlag(profile.nationality)} {profile.nationality}</p>
            </div>
            {profile.approved_at && (
              <div>
                <p className="text-gray-400 text-xs mb-0.5">Approved At</p>
                <p>{new Date(profile.approved_at).toLocaleDateString()}</p>
              </div>
            )}
            {profile.expires_at && (
              <div>
                <p className="text-gray-400 text-xs mb-0.5">Expires</p>
                <p>{new Date(profile.expires_at).toLocaleDateString()}</p>
              </div>
            )}
          </div>

          {/* Rejection reason */}
          {profile.rejection_reason && (
            <div className="flex gap-2 bg-red-50 border border-red-200 rounded-xl p-3">
              <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-red-700">{profile.rejection_reason}</p>
            </div>
          )}

          {/* Documents */}
          <div>
            <p className="text-sm font-semibold mb-2 text-gray-700">Documents ({profile.documents.length})</p>
            <div className="grid grid-cols-2 gap-3">
              {profile.documents.map((doc) => (
                <div key={doc.id} className="border rounded-xl overflow-hidden">
                  <a href={doc.file_url} target="_blank" rel="noreferrer">
                    <img
                      src={doc.file_url}
                      alt={doc.document_type}
                      className="w-full h-36 object-cover hover:opacity-90 transition-opacity"
                    />
                  </a>
                  <div className="p-2.5 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium">{docTypeLabel(doc.document_type)}</p>
                      <p className="text-xs text-gray-400 capitalize">{doc.side} side</p>
                    </div>
                    {doc.verified ? (
                      <span className="text-xs text-green-600 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Verified
                      </span>
                    ) : (
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <FileImage className="w-3 h-3" /> Pending
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Reject form */}
          {showRejectForm && (
            <div className="space-y-2">
              <p className="text-sm font-medium text-red-600">Rejection Reason</p>
              <Textarea
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                placeholder="Explain why the KYC was rejected (user will see this)..."
                className="resize-none"
                rows={3}
              />
            </div>
          )}
        </div>

        <DialogFooter className="gap-2 flex-wrap">
          {profile.status !== "approved" && (
            <Button
              onClick={() => approveMut.mutate()}
              disabled={approveMut.isPending}
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              <CheckCircle2 className="w-4 h-4 mr-1.5" />
              Approve
            </Button>
          )}
          {profile.status === "pending" && (
            <Button
              variant="outline"
              onClick={() => reviewMut.mutate()}
              disabled={reviewMut.isPending}
            >
              <RefreshCcw className="w-4 h-4 mr-1.5" />
              Mark Under Review
            </Button>
          )}
          {profile.status !== "rejected" && !showRejectForm && (
            <Button
              variant="destructive"
              onClick={() => setShowRejectForm(true)}
            >
              <XCircle className="w-4 h-4 mr-1.5" />
              Reject
            </Button>
          )}
          {showRejectForm && (
            <Button
              variant="destructive"
              onClick={() => rejectMut.mutate()}
              disabled={rejectMut.isPending || !rejectReason.trim()}
            >
              Confirm Rejection
            </Button>
          )}
          <Button variant="ghost" onClick={onClose}>Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────

export default function KYCPage() {
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<KYCProfile | null>(null);

  const { data: stats } = useKYCStats();
  const { data: listData, isLoading } = useKYCList(statusFilter);

  const profiles = (listData?.data ?? []).filter((p) =>
    search
      ? p.full_name?.toLowerCase().includes(search.toLowerCase()) ||
        p.id_number?.includes(search)
      : true
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-[#0071CE]" />
            KYC Verification
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Identity verification for GCC compliance — UAE/KSA/Kuwait regulations
          </p>
        </div>
        <Badge className="bg-[#0071CE]/10 text-[#0071CE] border-[#0071CE]/20 px-3 py-1 text-sm">
          {stats?.total ?? 0} total submissions
        </Badge>
      </div>

      {/* Stat cards */}
      {stats && (
        <div className="flex flex-wrap gap-3">
          <StatCard
            label="All"
            value={stats.total}
            icon={User}
            color="bg-gray-100 text-gray-600"
            onClick={() => setStatusFilter("all")}
            active={statusFilter === "all"}
          />
          <StatCard
            label="Pending"
            value={stats.pending}
            icon={Clock}
            color="bg-yellow-100 text-yellow-600"
            onClick={() => setStatusFilter("pending")}
            active={statusFilter === "pending"}
          />
          <StatCard
            label="Under Review"
            value={stats.under_review}
            icon={RefreshCcw}
            color="bg-blue-100 text-blue-600"
            onClick={() => setStatusFilter("under_review")}
            active={statusFilter === "under_review"}
          />
          <StatCard
            label="Approved"
            value={stats.approved}
            icon={CheckCircle2}
            color="bg-green-100 text-green-600"
            onClick={() => setStatusFilter("approved")}
            active={statusFilter === "approved"}
          />
          <StatCard
            label="Rejected"
            value={stats.rejected}
            icon={XCircle}
            color="bg-red-100 text-red-600"
            onClick={() => setStatusFilter("rejected")}
            active={statusFilter === "rejected"}
          />
        </div>
      )}

      {/* Search + filter */}
      <div className="flex gap-3 items-center">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search by name or ID number..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-44">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="under_review">Under Review</SelectItem>
            <SelectItem value="approved">Approved</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table — inspired by saleor-dashboard data table patterns */}
      <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50">
              <TableHead className="font-semibold">Applicant</TableHead>
              <TableHead className="font-semibold">ID Number</TableHead>
              <TableHead className="font-semibold">Country</TableHead>
              <TableHead className="font-semibold">Documents</TableHead>
              <TableHead className="font-semibold">Risk</TableHead>
              <TableHead className="font-semibold">Status</TableHead>
              <TableHead className="font-semibold">Submitted</TableHead>
              <TableHead />
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading && (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-10 text-gray-400">
                  Loading KYC submissions...
                </TableCell>
              </TableRow>
            )}
            {!isLoading && profiles.length === 0 && (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-10">
                  <ShieldX className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                  <p className="text-gray-400 text-sm">No submissions found</p>
                </TableCell>
              </TableRow>
            )}
            {profiles.map((p) => {
              const { label, color, icon: StatusIcon } = statusConfig(p.status);
              return (
                <TableRow key={p.id} className="hover:bg-gray-50 cursor-pointer" onClick={() => setSelected(p)}>
                  <TableCell>
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-[#0071CE]/10 flex items-center justify-center flex-shrink-0">
                        <User className="w-4 h-4 text-[#0071CE]" />
                      </div>
                      <span className="font-medium text-sm">{p.full_name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="font-mono text-xs text-gray-500">{p.id_number}</TableCell>
                  <TableCell className="text-sm">
                    {countryFlag(p.country)} {p.country}
                  </TableCell>
                  <TableCell>
                    <span className="text-sm text-gray-500">{p.documents.length} docs</span>
                  </TableCell>
                  <TableCell>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${riskConfig(p.risk_level)}`}>
                      {p.risk_level}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${color}`}>
                      <StatusIcon className="w-3 h-3" />
                      {label}
                    </span>
                  </TableCell>
                  <TableCell className="text-xs text-gray-400">
                    {new Date(p.created_at).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); setSelected(p); }}>
                      <Eye className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      {/* Detail dialog */}
      <ProfileDialog profile={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
