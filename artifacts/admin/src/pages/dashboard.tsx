import { useDashboardStats } from "@/hooks/use-dashboard";
import { KPICard } from "@/components/KPICard";
import { DollarSign, Tag, Users, Hammer, UserPlus, Plus, Flag } from "lucide-react";
import { Card } from "@/components/ui/card";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

const PIE_COLORS = ['#0071CE', '#FFC220', '#10B981', '#8B5CF6', '#F97316'];

export default function Dashboard() {
  const { data: stats, isLoading } = useDashboardStats();

  if (isLoading) return <div>Loading dashboard...</div>;

  return (
    <div className="space-y-8">
      {/* KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Total Revenue"
          value={`AED ${stats?.total_revenue.toLocaleString()}`}
          change="+12.5%"
          trend="up"
          icon={DollarSign}
          colorClass="text-blue-600 bg-blue-100 dark:bg-blue-900/30"
        />
        <KPICard
          title="Active Listings"
          value={stats?.active_listings.toLocaleString() || 0}
          change="+8.2%"
          trend="up"
          icon={Tag}
          colorClass="text-emerald-600 bg-emerald-100 dark:bg-emerald-900/30"
        />
        <KPICard
          title="Total Users"
          value={stats?.total_users.toLocaleString() || 0}
          change="+3.1%"
          trend="up"
          icon={Users}
          colorClass="text-purple-600 bg-purple-100 dark:bg-purple-900/30"
        />
        <KPICard
          title="Live Auctions"
          value={stats?.active_auctions.toLocaleString() || 0}
          change="-2.4%"
          trend="down"
          icon={Hammer}
          colorClass="text-orange-600 bg-orange-100 dark:bg-orange-900/30"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-6 col-span-2 border-none shadow-sm">
          <h3 className="font-bold text-lg mb-6 font-display">Revenue (Last 30 Days)</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats?.revenue_chart}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0071CE" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#0071CE" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis dataKey="date" tickLine={false} axisLine={false} tick={{fill: 'hsl(var(--muted-foreground))', fontSize: 12}} tickFormatter={(v) => new Date(v).getDate().toString()} />
                <YAxis tickLine={false} axisLine={false} tick={{fill: 'hsl(var(--muted-foreground))', fontSize: 12}} tickFormatter={(v) => `AED ${v/1000}k`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ color: 'hsl(var(--foreground))', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#0071CE" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6 border-none shadow-sm flex flex-col">
          <h3 className="font-bold text-lg mb-2 font-display">Listings by Category</h3>
          <div className="flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats?.listings_by_category}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {stats?.listings_by_category.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Legend iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Activity Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-6 col-span-2 border-none shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-lg font-display">Pending Approvals</h3>
            <Button variant="ghost" className="text-primary" asChild>
              <Link href="/listings">View All</Link>
            </Button>
          </div>
          <div className="space-y-4">
            {/* Simple skeleton list for dashboard preview */}
            {[1,2,3].map(i => (
              <div key={i} className="flex items-center gap-4 p-3 rounded-xl hover:bg-muted/50 transition-colors">
                <div className="w-12 h-12 bg-muted rounded-lg shrink-0 overflow-hidden">
                   <img src={`https://picsum.photos/seed/${i}/100`} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground truncate">Premium Item #{i}</p>
                  <p className="text-sm text-muted-foreground truncate">Seller: Ahmed M. • Category: Electronics</p>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" className="bg-emerald-500 hover:bg-emerald-600 text-white">Approve</Button>
                  <Button size="sm" variant="outline" className="text-destructive hover:bg-destructive/10">Reject</Button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6 border-none shadow-sm">
          <h3 className="font-bold text-lg mb-6 font-display">Today's Activity</h3>
          <div className="space-y-6">
            {[
              { label: "New Users", value: stats?.new_users_today, icon: UserPlus, color: "text-blue-500 bg-blue-100 dark:bg-blue-900/30" },
              { label: "New Listings", value: stats?.new_listings_today, icon: Plus, color: "text-emerald-500 bg-emerald-100 dark:bg-emerald-900/30" },
              { label: "Bids Placed", value: stats?.bids_today, icon: Hammer, color: "text-orange-500 bg-orange-100 dark:bg-orange-900/30" },
              { label: "Revenue", value: `AED ${stats?.revenue_today.toLocaleString()}`, icon: DollarSign, color: "text-purple-500 bg-purple-100 dark:bg-purple-900/30" },
              { label: "Open Reports", value: stats?.open_reports, icon: Flag, color: "text-destructive bg-destructive/10" },
            ].map(item => (
              <div key={item.label} className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${item.color}`}>
                  <item.icon className="w-5 h-5" />
                </div>
                <span className="text-muted-foreground font-medium flex-1">{item.label}</span>
                <span className="font-bold text-foreground">{item.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
