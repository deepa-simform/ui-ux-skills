// TODO: Replace placeholder data with real API / server data source

export type KPIMetric = {
  id: string;
  label: string;
  value: string;
  change: number; // percent vs previous period
  changeLabel: string;
  icon: "DollarSign" | "Users" | "TrendingUp" | "UserMinus";
};

export type RevenueDataPoint = {
  month: string;
  revenue: number;
  expenses: number;
  profit: number;
};

export type TrafficSource = {
  name: string;
  value: number; // percent share
  fill: string;
};

export type RecentTransaction = {
  id: string;
  user: string;
  email: string;
  event: string;
  channel: string;
  amount: number;
  status: "completed" | "pending" | "failed";
  time: string;
};

// ─── Placeholder data — replace with API responses ───────────────────────────

export const kpiMetrics: KPIMetric[] = [
  {
    id: "revenue",
    label: "Total Revenue",
    value: "$84,230",
    change: 12.4,
    changeLabel: "vs last month",
    icon: "DollarSign",
  },
  {
    id: "users",
    label: "Active Users",
    value: "24,810",
    change: 8.1,
    changeLabel: "vs last month",
    icon: "Users",
  },
  {
    id: "conversions",
    label: "Conversion Rate",
    value: "3.62%",
    change: 0.4,
    changeLabel: "vs last month",
    icon: "TrendingUp",
  },
  {
    id: "churn",
    label: "Churn Rate",
    value: "1.8%",
    change: -0.3,
    changeLabel: "vs last month",
    icon: "UserMinus",
  },
];

export const revenueChartData: RevenueDataPoint[] = [
  { month: "Jan", revenue: 42000, expenses: 28000, profit: 14000 },
  { month: "Feb", revenue: 48000, expenses: 30000, profit: 18000 },
  { month: "Mar", revenue: 55000, expenses: 33000, profit: 22000 },
  { month: "Apr", revenue: 51000, expenses: 31000, profit: 20000 },
  { month: "May", revenue: 63000, expenses: 36000, profit: 27000 },
  { month: "Jun", revenue: 70000, expenses: 38000, profit: 32000 },
  { month: "Jul", revenue: 67000, expenses: 37000, profit: 30000 },
  { month: "Aug", revenue: 75000, expenses: 40000, profit: 35000 },
  { month: "Sep", revenue: 80000, expenses: 42000, profit: 38000 },
  { month: "Oct", revenue: 78000, expenses: 41000, profit: 37000 },
  { month: "Nov", revenue: 84000, expenses: 44000, profit: 40000 },
  { month: "Dec", revenue: 84230, expenses: 44500, profit: 39730 },
];

export const trafficSources: TrafficSource[] = [
  { name: "Organic Search", value: 38, fill: "#14b8a6" },
  { name: "Direct", value: 25, fill: "#22c55e" },
  { name: "Social Media", value: 20, fill: "#06b6d4" },
  { name: "Referral", value: 12, fill: "#0ea5e9" },
  { name: "Email", value: 5, fill: "#84cc16" },
];

export const recentTransactions: RecentTransaction[] = [
  {
    id: "1",
    user: "Alex Chen",
    email: "alex@example.com",
    event: "Pro Plan Upgrade",
    channel: "Web",
    amount: 199,
    status: "completed",
    time: "2m ago",
  },
  {
    id: "2",
    user: "Sarah Park",
    email: "sarah@example.com",
    event: "Annual Subscription",
    channel: "Mobile",
    amount: 890,
    status: "completed",
    time: "14m ago",
  },
  {
    id: "3",
    user: "Marcus Reid",
    email: "marcus@example.com",
    event: "Add-on Purchase",
    channel: "Web",
    amount: 49,
    status: "pending",
    time: "1h ago",
  },
  {
    id: "4",
    user: "Priya Nair",
    email: "priya@example.com",
    event: "Team Plan",
    channel: "API",
    amount: 399,
    status: "completed",
    time: "2h ago",
  },
  {
    id: "5",
    user: "Jordan Lee",
    email: "jordan@example.com",
    event: "Starter Plan",
    channel: "Web",
    amount: 29,
    status: "failed",
    time: "3h ago",
  },
  {
    id: "6",
    user: "Mei Zhang",
    email: "mei@example.com",
    event: "Enterprise Trial",
    channel: "Sales",
    amount: 0,
    status: "pending",
    time: "5h ago",
  },
];
