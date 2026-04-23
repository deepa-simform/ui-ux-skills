// TODO: Replace placeholder data with real API / server data source

export type RevenueKPI = {
  id: string;
  label: string;
  value: string;
  change: number;
  changeLabel: string;
  icon: "DollarSign" | "TrendingUp" | "CreditCard" | "Banknote";
};

export type RevenueTrendPoint = {
  month: string;
  mrr: number;
  oneTime: number;
};

export type PlanRevenue = {
  plan: string;
  planKey: "enterprise" | "pro" | "starter" | "free";
  revenue: number;
  subscribers: number;
};

export type PayoutRow = {
  id: string;
  date: string;
  amount: number;
  fee: number;
  net: number;
  status: "paid" | "pending" | "failed";
  method: string;
  reference: string;
};

// ─── Placeholder data — replace with API responses ───────────────────────────

export const revenueKPIs: RevenueKPI[] = [
  {
    id: "total-revenue",
    label: "Total Revenue",
    value: "$84,230",
    change: 12.4,
    changeLabel: "vs last month",
    icon: "DollarSign",
  },
  {
    id: "mrr",
    label: "MRR",
    value: "$52,410",
    change: 9.6,
    changeLabel: "vs last month",
    icon: "TrendingUp",
  },
  {
    id: "arr",
    label: "ARR",
    value: "$628,920",
    change: 9.6,
    changeLabel: "annualized",
    icon: "Banknote",
  },
  {
    id: "avg-order",
    label: "Avg Order Value",
    value: "$124",
    change: 3.2,
    changeLabel: "vs last month",
    icon: "CreditCard",
  },
];

export const revenueTrendData: RevenueTrendPoint[] = [
  { month: "Jan", mrr: 38200, oneTime: 4800 },
  { month: "Feb", mrr: 40100, oneTime: 7900 },
  { month: "Mar", mrr: 42600, oneTime: 12400 },
  { month: "Apr", mrr: 41800, oneTime: 9200 },
  { month: "May", mrr: 44900, oneTime: 18100 },
  { month: "Jun", mrr: 46700, oneTime: 23300 },
  { month: "Jul", mrr: 45800, oneTime: 21200 },
  { month: "Aug", mrr: 48200, oneTime: 26800 },
  { month: "Sep", mrr: 50100, oneTime: 29900 },
  { month: "Oct", mrr: 49400, oneTime: 28600 },
  { month: "Nov", mrr: 51600, oneTime: 32400 },
  { month: "Dec", mrr: 52410, oneTime: 31820 },
];

export const planRevenueData: PlanRevenue[] = [
  {
    plan: "Enterprise",
    planKey: "enterprise",
    revenue: 28400,
    subscribers: 48,
  },
  { plan: "Pro", planKey: "pro", revenue: 16900, subscribers: 241 },
  { plan: "Starter", planKey: "starter", revenue: 5840, subscribers: 584 },
  { plan: "Free", planKey: "free", revenue: 1270, subscribers: 2180 },
];

export const payoutRows: PayoutRow[] = [
  {
    id: "1",
    date: "May 20, 2026",
    amount: 91040,
    fee: 2320,
    net: 88720,
    status: "pending",
    method: "Bank Transfer",
    reference: "PAY-2026-0520",
  },
  {
    id: "2",
    date: "Apr 20, 2026",
    amount: 84230,
    fee: 2148,
    net: 82082,
    status: "paid",
    method: "Bank Transfer",
    reference: "PAY-2026-0420",
  },
  {
    id: "3",
    date: "Mar 20, 2026",
    amount: 76120,
    fee: 1940,
    net: 74180,
    status: "paid",
    method: "Bank Transfer",
    reference: "PAY-2026-0320",
  },
  {
    id: "4",
    date: "Feb 20, 2026",
    amount: 68340,
    fee: 1742,
    net: 66598,
    status: "paid",
    method: "Bank Transfer",
    reference: "PAY-2026-0220",
  },
  {
    id: "5",
    date: "Jan 20, 2026",
    amount: 59820,
    fee: 1524,
    net: 58296,
    status: "paid",
    method: "Bank Transfer",
    reference: "PAY-2026-0120",
  },
  {
    id: "6",
    date: "Dec 20, 2025",
    amount: 52110,
    fee: 1328,
    net: 50782,
    status: "failed",
    method: "Bank Transfer",
    reference: "PAY-2025-1220",
  },
  {
    id: "7",
    date: "Nov 20, 2025",
    amount: 48200,
    fee: 1228,
    net: 46972,
    status: "paid",
    method: "Bank Transfer",
    reference: "PAY-2025-1120",
  },
];
