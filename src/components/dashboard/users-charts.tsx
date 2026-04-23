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
import type { RoleShare, UserGrowthPoint } from "./users-data";

const growthConfig = {
  total: { label: "Total Users", color: "oklch(0.72 0.11 195)" },
  active: { label: "Active", color: "oklch(0.68 0.17 150)" },
  new: { label: "New", color: "oklch(0.72 0.15 220)" },
} satisfies ChartConfig;

const roleConfig = {
  viewer: { label: "Viewer", color: "oklch(0.72 0.11 195)" },
  developer: { label: "Developer", color: "oklch(0.68 0.17 150)" },
  editor: { label: "Editor", color: "oklch(0.72 0.15 220)" },
  admin: { label: "Admin", color: "oklch(0.7 0.14 50)" },
} satisfies ChartConfig;

const roleLegendClass: Record<RoleShare["role"], string> = {
  viewer: "bg-teal-400",
  developer: "bg-green-400",
  editor: "bg-sky-400",
  admin: "bg-amber-400",
};

interface UsersChartsProps {
  readonly growthData: UserGrowthPoint[];
  readonly roleShares: RoleShare[];
}

export function UsersCharts({ growthData, roleShares }: UsersChartsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
      {/* User Growth — 2/3 width */}
      <Card className="backdrop-blur-xl backdrop-saturate-150 bg-white/5 border border-white/10 xl:col-span-2">
        <CardHeader>
          <CardTitle className="font-heading text-sm font-semibold text-foreground">
            User Growth
          </CardTitle>
          <CardDescription className="text-xs">
            Total &amp; active users — year to date
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={growthConfig}
            className="h-56 w-full aspect-auto"
          >
            <AreaChart
              data={growthData}
              margin={{ top: 4, right: 4, bottom: 0, left: 0 }}
            >
              <defs>
                <linearGradient id="gradTotal" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor="var(--color-total)"
                    stopOpacity={0.28}
                  />
                  <stop
                    offset="95%"
                    stopColor="var(--color-total)"
                    stopOpacity={0}
                  />
                </linearGradient>
                <linearGradient id="gradActive" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor="var(--color-active)"
                    stopOpacity={0.22}
                  />
                  <stop
                    offset="95%"
                    stopColor="var(--color-active)"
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
                tickFormatter={(v: number) => `${(v / 1000).toFixed(0)}k`}
                tick={{ fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                width={40}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area
                type="monotone"
                dataKey="total"
                stroke="var(--color-total)"
                strokeWidth={2}
                fill="url(#gradTotal)"
                dot={false}
              />
              <Area
                type="monotone"
                dataKey="active"
                stroke="var(--color-active)"
                strokeWidth={2}
                fill="url(#gradActive)"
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
              <span className="text-xs text-muted-foreground">Total Users</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span
                className="inline-block size-2 rounded-full bg-green-400"
                aria-hidden="true"
              />
              <span className="text-xs text-muted-foreground">Active</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Role Breakdown — 1/3 width */}
      <Card className="backdrop-blur-xl backdrop-saturate-150 bg-white/5 border border-white/10">
        <CardHeader>
          <CardTitle className="font-heading text-sm font-semibold text-foreground">
            Role Breakdown
          </CardTitle>
          <CardDescription className="text-xs">
            Users by assigned role
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={roleConfig}
            className="h-44 w-full aspect-auto"
          >
            <PieChart>
              <Pie
                data={roleShares}
                cx="50%"
                cy="50%"
                innerRadius={52}
                outerRadius={78}
                paddingAngle={3}
                dataKey="value"
                nameKey="role"
              >
                {roleShares.map((entry) => (
                  <Cell key={entry.role} fill={`var(--color-${entry.role})`} />
                ))}
              </Pie>
              <ChartTooltip content={<ChartTooltipContent nameKey="role" />} />
            </PieChart>
          </ChartContainer>

          <ul className="flex flex-col gap-2 mt-2" aria-label="Role breakdown">
            {roleShares.map((r) => (
              <li
                key={r.role}
                className="flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      "inline-block size-2 rounded-full shrink-0",
                      roleLegendClass[r.role],
                    )}
                    aria-hidden="true"
                  />
                  <span className="text-muted-foreground">{r.name}</span>
                </div>
                <span className="font-medium text-foreground tabular-nums">
                  {r.value}%
                </span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
