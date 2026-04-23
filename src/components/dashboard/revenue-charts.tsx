"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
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
import type { PlanRevenue, RevenueTrendPoint } from "./revenue-data";

const trendConfig = {
  mrr: { label: "MRR", color: "oklch(0.72 0.11 195)" },
  oneTime: { label: "One-time", color: "oklch(0.68 0.17 150)" },
} satisfies ChartConfig;

const planConfig = {
  enterprise: { label: "Enterprise", color: "oklch(0.7 0.14 270)" },
  pro: { label: "Pro", color: "oklch(0.72 0.11 195)" },
  starter: { label: "Starter", color: "oklch(0.68 0.17 150)" },
  free: { label: "Free", color: "oklch(0.55 0.02 230)" },
} satisfies ChartConfig;

const planLegendClass: Record<PlanRevenue["planKey"], string> = {
  enterprise: "bg-violet-400",
  pro: "bg-teal-400",
  starter: "bg-green-400",
  free: "bg-slate-400",
};

interface RevenueChartsProps {
  readonly trendData: RevenueTrendPoint[];
  readonly planData: PlanRevenue[];
}

export function RevenueCharts({ trendData, planData }: RevenueChartsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
      {/* Revenue Trend — 2/3 width */}
      <Card className="backdrop-blur-xl backdrop-saturate-150 bg-white/5 border border-white/10 xl:col-span-2">
        <CardHeader>
          <CardTitle className="font-heading text-sm font-semibold text-foreground">
            Revenue Trend
          </CardTitle>
          <CardDescription className="text-xs">
            MRR vs one-time revenue — year to date
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={trendConfig}
            className="h-56 w-full aspect-auto"
          >
            <AreaChart
              data={trendData}
              margin={{ top: 4, right: 4, bottom: 0, left: 0 }}
            >
              <defs>
                <linearGradient id="gradMRR" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor="var(--color-mrr)"
                    stopOpacity={0.28}
                  />
                  <stop
                    offset="95%"
                    stopColor="var(--color-mrr)"
                    stopOpacity={0}
                  />
                </linearGradient>
                <linearGradient id="gradOneTime" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor="var(--color-oneTime)"
                    stopOpacity={0.22}
                  />
                  <stop
                    offset="95%"
                    stopColor="var(--color-oneTime)"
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
                dataKey="month"
                tick={{ fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`}
                tick={{ fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                width={44}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area
                type="monotone"
                dataKey="mrr"
                stroke="var(--color-mrr)"
                strokeWidth={2}
                fill="url(#gradMRR)"
                dot={false}
              />
              <Area
                type="monotone"
                dataKey="oneTime"
                stroke="var(--color-oneTime)"
                strokeWidth={2}
                fill="url(#gradOneTime)"
                dot={false}
              />
            </AreaChart>
          </ChartContainer>

          <div className="flex items-center gap-5 mt-3">
            <div className="flex items-center gap-1.5">
              <span
                className="inline-block size-2 rounded-full bg-teal-400"
                aria-hidden="true"
              />
              <span className="text-xs text-muted-foreground">MRR</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span
                className="inline-block size-2 rounded-full bg-green-400"
                aria-hidden="true"
              />
              <span className="text-xs text-muted-foreground">One-time</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Revenue by Plan — 1/3 width */}
      <Card className="backdrop-blur-xl backdrop-saturate-150 bg-white/5 border border-white/10">
        <CardHeader>
          <CardTitle className="font-heading text-sm font-semibold text-foreground">
            Revenue by Plan
          </CardTitle>
          <CardDescription className="text-xs">
            Subscription revenue breakdown
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={planConfig}
            className="h-44 w-full aspect-auto"
          >
            <BarChart
              data={planData}
              layout="vertical"
              margin={{ top: 4, right: 4, bottom: 0, left: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="oklch(1 0 0 / 5%)"
                horizontal={false}
              />
              <XAxis
                type="number"
                tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`}
                tick={{ fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                type="category"
                dataKey="plan"
                tick={{ fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                width={72}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="revenue" radius={[0, 4, 4, 0]}>
                {planData.map((entry) => (
                  <Cell
                    key={entry.planKey}
                    fill={`var(--color-${entry.planKey})`}
                  />
                ))}
              </Bar>
            </BarChart>
          </ChartContainer>

          <ul
            className="flex flex-col gap-2 mt-3"
            aria-label="Plan revenue breakdown"
          >
            {planData.map((p) => (
              <li
                key={p.planKey}
                className="flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      "inline-block size-2 rounded-full shrink-0",
                      planLegendClass[p.planKey],
                    )}
                    aria-hidden="true"
                  />
                  <span className="text-muted-foreground">
                    {p.plan}
                    <span className="text-muted-foreground/50 ml-1">
                      ({p.subscribers})
                    </span>
                  </span>
                </div>
                <span className="font-medium text-foreground tabular-nums">
                  ${p.revenue.toLocaleString()}
                </span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
