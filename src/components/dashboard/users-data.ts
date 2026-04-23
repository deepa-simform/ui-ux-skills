// TODO: Replace placeholder data with real API / server data source

export type UsersKPI = {
  id: string;
  label: string;
  value: string;
  change: number;
  changeLabel: string;
  icon: "Users" | "UserCheck" | "UserPlus" | "UserMinus";
};

export type UserGrowthPoint = {
  month: string;
  total: number;
  active: number;
  new: number;
};

export type RoleShare = {
  name: string;
  value: number;
  role: "admin" | "editor" | "viewer" | "developer";
};

export type UserRow = {
  id: string;
  name: string;
  email: string;
  role: "Admin" | "Editor" | "Viewer" | "Developer";
  plan: "Free" | "Pro" | "Enterprise";
  status: "active" | "inactive" | "suspended";
  joined: string;
  lastSeen: string;
};

// ─── Placeholder data — replace with API responses ───────────────────────────

export const usersKPIs: UsersKPI[] = [
  {
    id: "total",
    label: "Total Users",
    value: "24,810",
    change: 8.1,
    changeLabel: "vs last month",
    icon: "Users",
  },
  {
    id: "active",
    label: "Active Users",
    value: "18,342",
    change: 5.4,
    changeLabel: "vs last month",
    icon: "UserCheck",
  },
  {
    id: "new",
    label: "New This Month",
    value: "1,204",
    change: 22.7,
    changeLabel: "vs last month",
    icon: "UserPlus",
  },
  {
    id: "churned",
    label: "Churned",
    value: "318",
    change: -3.2,
    changeLabel: "vs last month",
    icon: "UserMinus",
  },
];

export const userGrowthData: UserGrowthPoint[] = [
  { month: "Jan", total: 14200, active: 10800, new: 620 },
  { month: "Feb", total: 15100, active: 11300, new: 900 },
  { month: "Mar", total: 16400, active: 12100, new: 1300 },
  { month: "Apr", total: 17200, active: 12700, new: 800 },
  { month: "May", total: 18600, active: 13500, new: 1400 },
  { month: "Jun", total: 19800, active: 14200, new: 1200 },
  { month: "Jul", total: 20900, active: 15100, new: 1100 },
  { month: "Aug", total: 21800, active: 15900, new: 900 },
  { month: "Sep", total: 22700, active: 16600, new: 900 },
  { month: "Oct", total: 23400, active: 17200, new: 700 },
  { month: "Nov", total: 24100, active: 17900, new: 700 },
  { month: "Dec", total: 24810, active: 18342, new: 710 },
];

export const roleShares: RoleShare[] = [
  { name: "Viewer", value: 61, role: "viewer" },
  { name: "Developer", value: 22, role: "developer" },
  { name: "Editor", value: 12, role: "editor" },
  { name: "Admin", value: 5, role: "admin" },
];

export const userRows: UserRow[] = [
  {
    id: "1",
    name: "Alex Chen",
    email: "alex@example.com",
    role: "Admin",
    plan: "Enterprise",
    status: "active",
    joined: "Jan 12, 2024",
    lastSeen: "2m ago",
  },
  {
    id: "2",
    name: "Sarah Park",
    email: "sarah@example.com",
    role: "Editor",
    plan: "Pro",
    status: "active",
    joined: "Mar 8, 2024",
    lastSeen: "1h ago",
  },
  {
    id: "3",
    name: "Marcus Reid",
    email: "marcus@example.com",
    role: "Developer",
    plan: "Pro",
    status: "active",
    joined: "Apr 3, 2024",
    lastSeen: "3h ago",
  },
  {
    id: "4",
    name: "Priya Sharma",
    email: "priya@example.com",
    role: "Viewer",
    plan: "Free",
    status: "inactive",
    joined: "Jun 15, 2024",
    lastSeen: "4d ago",
  },
  {
    id: "5",
    name: "James Okafor",
    email: "james@example.com",
    role: "Developer",
    plan: "Enterprise",
    status: "active",
    joined: "Jul 22, 2024",
    lastSeen: "12m ago",
  },
  {
    id: "6",
    name: "Lena Müller",
    email: "lena@example.com",
    role: "Editor",
    plan: "Pro",
    status: "active",
    joined: "Aug 5, 2024",
    lastSeen: "30m ago",
  },
  {
    id: "7",
    name: "Carlos Rivera",
    email: "carlos@example.com",
    role: "Viewer",
    plan: "Free",
    status: "suspended",
    joined: "Sep 18, 2024",
    lastSeen: "14d ago",
  },
  {
    id: "8",
    name: "Yuki Tanaka",
    email: "yuki@example.com",
    role: "Developer",
    plan: "Pro",
    status: "active",
    joined: "Nov 2, 2024",
    lastSeen: "5m ago",
  },
];
