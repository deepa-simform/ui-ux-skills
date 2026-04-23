// TODO: Replace placeholder data with real API / server data source

export type AnalyticsPageKPI = {
  id: string;
  label: string;
  value: string;
  change: number;
  changeLabel: string;
  icon: "Eye" | "Users" | "MousePointerClick" | "Clock";
};

export type PageViewPoint = {
  date: string;
  views: number;
  visitors: number;
};

export type DeviceShare = {
  name: string;
  value: number;
  device: "desktop" | "mobile" | "tablet";
};

export type TopPage = {
  id: string;
  path: string;
  views: number;
  uniqueVisitors: number;
  bounceRate: number;
  avgDuration: string;
  change: number;
};

// ─── Placeholder data — replace with API responses ───────────────────────────

export const analyticsKPIs: AnalyticsPageKPI[] = [
  {
    id: "pageviews",
    label: "Page Views",
    value: "1.24M",
    change: 18.3,
    changeLabel: "vs last month",
    icon: "Eye",
  },
  {
    id: "visitors",
    label: "Unique Visitors",
    value: "382K",
    change: 11.7,
    changeLabel: "vs last month",
    icon: "Users",
  },
  {
    id: "bounce-rate",
    label: "Bounce Rate",
    value: "38.2%",
    change: -4.1,
    changeLabel: "vs last month",
    icon: "MousePointerClick",
  },
  {
    id: "session-duration",
    label: "Avg Session",
    value: "4m 32s",
    change: 6.8,
    changeLabel: "vs last month",
    icon: "Clock",
  },
];

export const pageViewData: PageViewPoint[] = [
  { date: "Mar 23", views: 28400, visitors: 11200 },
  { date: "Mar 25", views: 32100, visitors: 12800 },
  { date: "Mar 27", views: 29700, visitors: 11600 },
  { date: "Mar 29", views: 35200, visitors: 14100 },
  { date: "Mar 31", views: 31800, visitors: 12400 },
  { date: "Apr 2", views: 38500, visitors: 15200 },
  { date: "Apr 4", views: 41200, visitors: 16800 },
  { date: "Apr 6", views: 37900, visitors: 15100 },
  { date: "Apr 8", views: 43600, visitors: 17400 },
  { date: "Apr 10", views: 46100, visitors: 18200 },
  { date: "Apr 12", views: 44300, visitors: 17600 },
  { date: "Apr 14", views: 49800, visitors: 19700 },
  { date: "Apr 16", views: 47200, visitors: 18900 },
  { date: "Apr 18", views: 52400, visitors: 21000 },
  { date: "Apr 20", views: 55800, visitors: 22300 },
  { date: "Apr 22", views: 58200, visitors: 23400 },
];

export const deviceShares: DeviceShare[] = [
  { name: "Desktop", value: 54, device: "desktop" },
  { name: "Mobile", value: 36, device: "mobile" },
  { name: "Tablet", value: 10, device: "tablet" },
];

export const topPages: TopPage[] = [
  {
    id: "1",
    path: "/",
    views: 284300,
    uniqueVisitors: 198200,
    bounceRate: 32.4,
    avgDuration: "3m 12s",
    change: 14.2,
  },
  {
    id: "2",
    path: "/pricing",
    views: 186400,
    uniqueVisitors: 121800,
    bounceRate: 24.8,
    avgDuration: "5m 47s",
    change: 22.6,
  },
  {
    id: "3",
    path: "/features",
    views: 142100,
    uniqueVisitors: 98300,
    bounceRate: 41.2,
    avgDuration: "4m 03s",
    change: 8.9,
  },
  {
    id: "4",
    path: "/blog",
    views: 118700,
    uniqueVisitors: 84600,
    bounceRate: 52.7,
    avgDuration: "2m 28s",
    change: -3.4,
  },
  {
    id: "5",
    path: "/docs",
    views: 97200,
    uniqueVisitors: 62100,
    bounceRate: 18.3,
    avgDuration: "8m 14s",
    change: 31.5,
  },
  {
    id: "6",
    path: "/about",
    views: 76800,
    uniqueVisitors: 54300,
    bounceRate: 44.6,
    avgDuration: "1m 52s",
    change: -1.8,
  },
];
