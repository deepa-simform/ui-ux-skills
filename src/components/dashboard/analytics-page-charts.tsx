"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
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
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { cn } from "@/lib/utils";
import type { DeviceShare, PageViewPoint } from "./analytics-page-data";

const pageViewConfig = {
  views: { label: "Page Views", color: "oklch(0.72 0.11 195)" },
  visitors: { label: "Visitors", color: "oklch(0.68 0.17 150)" },
} satisfies ChartConfig;

const deviceConfig = {
  desktop: { label: "Desktop", color: "oklch(0.72 0.11 195)" },
  mobile: { label: "Mobile", color: "oklch(0.7 0.17 150)" },
  tablet: { label: "Tablet", color: "oklch(0.72 0.15 220)" },
} satisfies ChartConfig;

const deviceLegendClass: Record<DeviceShare["device"], string> = {
  desktop: "bg-teal-400",
  mobile: "bg-green-400",
  tablet: "bg-sky-400",
};

interface AnalyticsPageChartsProps {
  readonly pageViewData: PageViewPoint[];
  readonly deviceShares: DeviceShare[];
}

export function AnalyticsPageCharts({
  pageViewData,
  deviceShares,
}: AnalyticsPageChartsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
      {/* Page Views Trend — 2/3 width */}
      <Card className="backdrop-blur-xl backdrop-saturate-150 bg-white/5 border border-white/10 xl:col-span-2">
        <CardHeader>
          <CardTitle className="font-heading text-sm font-semibold text-foreground">
            Page Views &amp; Visitors
          </CardTitle>
          <CardDescription className="text-xs">
            Last 30 days — daily pageviews vs unique visitors
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={pageViewConfig}
            className="h-56 w-full aspect-auto"
          >
            <AreaChart
              data={pageViewData}
              margin={{ top: 4, right: 4, bottom: 0, left: 0 }}
            >
              <defs>
                <linearGradient id="gradViews" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor="var(--color-views)"
                    stopOpacity={0.28}
                  />
                  <stop
                    offset="95%"
                    stopColor="var(--color-views)"
                    stopOpacity={0}
                  />
                </linearGradient>
                <linearGradient id="gradVisitors" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor="var(--color-visitors)"
                    stopOpacity={0.22}
                  />
                  <stop
                    offset="95%"
                    stopColor="var(--color-visitors)"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="oklch(1 0 0 / 5%)"
                vertical={false}
              />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tickFormatter={(v: number) => `${(v / 1000).toFixed(0)}k`}
                tick={{ fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                width={40}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area
                type="monotone"
                dataKey="views"
                stroke="var(--color-views)"
                strokeWidth={2}
                fill="url(#gradViews)"
                dot={false}
              />
              <Area
                type="monotone"
                dataKey="visitors"
                stroke="var(--color-visitors)"
                strokeWidth={2}
                fill="url(#gradVisitors)"
                dot={false}
              />
            </AreaChart>
          </ChartContainer>

          {/* Legend */}
          <div className="flex items-center gap-5 mt-3">
            <div className="flex items-center gap-1.5">
              <span
                className="inline-block size-2 rounded-full bg-teal-400"
                aria-hidden="true"
              />
              <span className="text-xs text-muted-foreground">Page Views</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span
                className="inline-block size-2 rounded-full bg-green-400"
                aria-hidden="true"
              />
              <span className="text-xs text-muted-foreground">Visitors</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Device Breakdown — 1/3 width */}
      <Card className="backdrop-blur-xl backdrop-saturate-150 bg-white/5 border border-white/10">
        <CardHeader>
          <CardTitle className="font-heading text-sm font-semibold text-foreground">
            Device Breakdown
          </CardTitle>
          <CardDescription className="text-xs">
            Traffic by device type
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={deviceConfig}
            className="h-44 w-full aspect-auto"
          >
            <PieChart>
              <Pie
                data={deviceShares}
                cx="50%"
                cy="50%"
                innerRadius={52}
                outerRadius={78}
                paddingAngle={3}
                dataKey="value"
                nameKey="device"
              >
                {deviceShares.map((entry) => (
                  <Cell
                    key={entry.device}
                    fill={`var(--color-${entry.device})`}
                  />
                ))}
              </Pie>
              <ChartTooltip
                content={<ChartTooltipContent nameKey="device" />}
              />
            </PieChart>
          </ChartContainer>

          <ul
            className="flex flex-col gap-2 mt-2"
            aria-label="Device type breakdown"
          >
            {deviceShares.map((d) => (
              <li
                key={d.device}
                className="flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      "inline-block size-2 rounded-full shrink-0",
                      deviceLegendClass[d.device],
                    )}
                    aria-hidden="true"
                  />
                  <span className="text-muted-foreground">{d.name}</span>
                </div>
                <span className="font-medium text-foreground tabular-nums">
                  {d.value}%
                </span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
