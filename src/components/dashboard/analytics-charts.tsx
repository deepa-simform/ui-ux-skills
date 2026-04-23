"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { RevenueDataPoint, TrafficSource } from "./analytics-data";

const tooltipStyle = {
  background: "rgba(8, 12, 16, 0.92)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: "8px",
  fontSize: "12px",
  color: "#e2e8f0",
  boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
} as const;

interface AnalyticsChartsProps {
  readonly revenueData: RevenueDataPoint[];
  readonly trafficData: TrafficSource[];
}

export function AnalyticsCharts({
  revenueData,
  trafficData,
}: AnalyticsChartsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
      {/* Revenue Trend — 2/3 width */}
      <Card className="backdrop-blur-xl backdrop-saturate-150 bg-white/5 border border-white/10 xl:col-span-2">
        <CardHeader>
          <CardTitle className="font-heading text-sm font-semibold text-foreground">
            Revenue Overview
          </CardTitle>
          <CardDescription className="text-xs">
            Monthly revenue &amp; profit — year to date
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart
              data={revenueData}
              margin={{ top: 4, right: 4, bottom: 0, left: 0 }}
            >
              <defs>
                <linearGradient id="gradRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.28} />
                  <stop offset="95%" stopColor="#14b8a6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradProfit" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.22} />
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255,255,255,0.05)"
                vertical={false}
              />
              <XAxis
                dataKey="month"
                tick={{ fill: "rgba(148,163,184,0.8)", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`}
                tick={{ fill: "rgba(148,163,184,0.8)", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                width={44}
              />
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(value, name) => [
                  typeof value === "number"
                    ? `$${value.toLocaleString()}`
                    : String(value ?? ""),
                  typeof name === "string"
                    ? name.charAt(0).toUpperCase() + name.slice(1)
                    : String(name ?? ""),
                ]}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#14b8a6"
                strokeWidth={2}
                fill="url(#gradRevenue)"
                dot={false}
              />
              <Area
                type="monotone"
                dataKey="profit"
                stroke="#22c55e"
                strokeWidth={2}
                fill="url(#gradProfit)"
                dot={false}
              />
            </AreaChart>
          </ResponsiveContainer>

          {/* Legend */}
          <div className="flex items-center gap-5 mt-3">
            <div className="flex items-center gap-1.5">
              <span
                className="inline-block size-2 rounded-full bg-teal-400"
                aria-hidden="true"
              />
              <span className="text-xs text-muted-foreground">Revenue</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span
                className="inline-block size-2 rounded-full bg-green-400"
                aria-hidden="true"
              />
              <span className="text-xs text-muted-foreground">Profit</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Traffic Sources Donut — 1/3 width */}
      <Card className="backdrop-blur-xl backdrop-saturate-150 bg-white/5 border border-white/10">
        <CardHeader>
          <CardTitle className="font-heading text-sm font-semibold text-foreground">
            Traffic Sources
          </CardTitle>
          <CardDescription className="text-xs">
            Channel breakdown this month
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={trafficData}
                cx="50%"
                cy="50%"
                innerRadius={52}
                outerRadius={78}
                paddingAngle={3}
                dataKey="value"
              >
                {trafficData.map((entry) => (
                  <Cell key={entry.name} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(value, name) => [
                  `${value ?? 0}%`,
                  String(name ?? ""),
                ]}
              />
            </PieChart>
          </ResponsiveContainer>

          <ul
            className="flex flex-col gap-2 mt-2"
            aria-label="Traffic source breakdown"
          >
            {trafficData.map((source) => (
              <li
                key={source.name}
                className="flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="inline-block size-2 rounded-full shrink-0"
                    style={{ background: source.fill }}
                    aria-hidden="true"
                  />
                  <span className="text-muted-foreground">{source.name}</span>
                </div>
                <span className="font-medium text-foreground tabular-nums">
                  {source.value}%
                </span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
