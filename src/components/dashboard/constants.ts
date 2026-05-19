export type NavItem = {
  label: string;
  icon: "dashboard" | "orders" | "growth" | "customers" | "settings";
  href: string;
  badge?: string;
};

export type MetricItem = {
  title: string;
  value: string;
  delta: string;
  trend: "up" | "down";
  note: string;
};

export const navItems: NavItem[] = [
  { label: "Dashboard", icon: "dashboard", href: "/" },
  { label: "Orders", icon: "orders", href: "/orders", badge: "12" },
  { label: "Growth", icon: "growth", href: "/growth" },
  { label: "Customers", icon: "customers", href: "/customers" },
  { label: "Settings", icon: "settings", href: "/settings" },
];

export const metrics: MetricItem[] = [
  {
    title: "Revenue",
    value: "$128,450",
    delta: "+12.4%",
    trend: "up",
    note: "Compared to last month",
  },
  {
    title: "Orders",
    value: "4,892",
    delta: "+8.2%",
    trend: "up",
    note: "Strong weekend conversion",
  },
  {
    title: "Growth",
    value: "24.6%",
    delta: "+3.1%",
    trend: "up",
    note: "Steady market expansion",
  },
  {
    title: "Conversion",
    value: "6.84%",
    delta: "-0.7%",
    trend: "down",
    note: "Checkout friction detected",
  },
];

export const salesOverview = [
  { month: "Jan", sales: 38 },
  { month: "Feb", sales: 45 },
  { month: "Mar", sales: 52 },
  { month: "Apr", sales: 49 },
  { month: "May", sales: 60 },
  { month: "Jun", sales: 67 },
  { month: "Jul", sales: 73 },
];

export const customerGrowth = [
  { month: "Jan", customers: 1200 },
  { month: "Feb", customers: 1480 },
  { month: "Mar", customers: 1710 },
  { month: "Apr", customers: 1960 },
  { month: "May", customers: 2240 },
  { month: "Jun", customers: 2480 },
  { month: "Jul", customers: 2810 },
];

export const productDistribution = [
  { name: "Core Suite", value: 42, fill: "var(--color-core)" },
  { name: "Premium", value: 33, fill: "var(--color-premium)" },
  { name: "Services", value: 25, fill: "var(--color-services)" },
];
