import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { useAuth, useLogout } from "@/hooks/use-auth";
import { 
  LayoutDashboard, Tag, Hammer, Store, Grid, 
  Users, UserCog, Flag, CreditCard, DollarSign, 
  Wallet, Settings, Bell, Shield, Globe, UserCircle, LogOut, Search
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useListings } from "@/hooks/use-listings";
import { useReports } from "@/hooks/use-reports";

const navigation = [
  {
    section: "Overview",
    items: [
      { icon: LayoutDashboard, label: "Dashboard", path: "/" },
    ]
  },
  {
    section: "Marketplace",
    items: [
      { icon: Tag, label: "Listings", path: "/listings", badge: "listings" },
      { icon: Hammer, label: "Auctions", path: "/auctions" },
      { icon: Store, label: "Storefronts", path: "/storefronts" },
      { icon: Grid, label: "Categories", path: "/categories" },
    ]
  },
  {
    section: "Users",
    items: [
      { icon: Users, label: "All Users", path: "/users" },
      { icon: Flag, label: "Reports", path: "/reports", badge: "reports" },
    ]
  },
  {
    section: "Finance",
    items: [
      { icon: CreditCard, label: "Payments", path: "/payments" },
      { icon: DollarSign, label: "Price Plans", path: "/pricing" },
    ]
  },
  {
    section: "System",
    items: [
      { icon: Settings, label: "Site Settings", path: "/settings" },
    ]
  }
];

function Sidebar() {
  const [location] = useLocation();
  const { data: user } = useAuth();
  const logout = useLogout();
  
  // Real-time badge counts
  const { data: listingsData } = useListings("pending", "", 1);
  const { data: reportsData } = useReports("pending");

  return (
    <aside className="w-64 fixed inset-y-0 left-0 bg-sidebar flex flex-col border-r border-sidebar-border z-20">
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-sidebar-primary rounded-lg flex items-center justify-center shadow-lg shadow-sidebar-primary/20">
            <Globe className="w-5 h-5 text-sidebar-primary-foreground" />
          </div>
          <div>
            <p className="text-white font-bold text-lg tracking-tight font-display">GeoCore</p>
            <p className="text-white/40 text-xs">Admin Panel</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-6 overflow-y-auto">
        {navigation.map((section) => (
          <div key={section.section}>
            <p className="text-white/30 text-xs font-semibold uppercase tracking-wider mb-2 px-2">
              {section.section}
            </p>
            <div className="space-y-1">
              {section.items.map((item) => {
                const isActive = location === item.path;
                let badgeCount = 0;
                if (item.badge === "listings") badgeCount = listingsData?.pending_count || 0;
                if (item.badge === "reports") badgeCount = reportsData?.pending_count || 0;

                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 ${
                      isActive
                        ? "bg-sidebar-primary text-white font-medium shadow-md shadow-sidebar-primary/20"
                        : "text-white/60 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <item.icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-white/50'}`} />
                    <span className="flex-1">{item.label}</span>
                    {badgeCount > 0 && (
                      <span className="bg-destructive text-destructive-foreground text-[10px] font-bold px-2 py-0.5 rounded-full">
                        {badgeCount}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-4 border-t border-white/10 bg-black/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-sidebar-primary/20 flex items-center justify-center shrink-0">
            <UserCircle className="w-6 h-6 text-sidebar-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-sm font-medium truncate">{user?.name || "Admin User"}</p>
            <p className="text-white/40 text-xs truncate">{user?.email}</p>
          </div>
          <button 
            onClick={logout} 
            className="w-8 h-8 rounded-lg flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-colors shrink-0"
            title="Log out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}

function Header() {
  const [location] = useLocation();
  const title = navigation.flatMap(s => s.items).find(i => i.path === location)?.label || "Dashboard";

  return (
    <header className="h-16 bg-card border-b flex items-center justify-between px-8 sticky top-0 z-10">
      <h1 className="text-xl font-bold text-foreground font-display">{title}</h1>
      
      <div className="flex items-center gap-6">
        <div className="relative w-64 hidden md:block">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input 
            placeholder="Search anything..." 
            className="pl-9 bg-background border-none rounded-full h-9 focus-visible:ring-1"
          />
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground hover:text-foreground">
            <Bell className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}

export function AdminLayout({ children }: { children: ReactNode }) {
  const { data: user, isLoading } = useAuth();
  const [location] = useLocation();

  if (isLoading) return <div className="min-h-screen bg-background flex items-center justify-center"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div></div>;
  
  if (!user && location !== "/login") {
    window.location.href = "/admin/login"; // Full page reload for auth guard
    return null;
  }

  if (location === "/login") return <>{children}</>;

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar />
      <div className="flex-1 ml-64 flex flex-col min-w-0">
        <Header />
        <main className="flex-1 p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
