"use client";

import { Bar, BarChart, CartesianGrid, XAxis, Area, AreaChart } from "recharts";

import type {
  CapacityPoint,
  DepartmentPoint,
} from "@/components/dashboard/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

type HealthcareChartsProps = {
  capacityTrend: CapacityPoint[];
  departmentOccupancy: DepartmentPoint[];
};

const capacityConfig = {
  admissions: {
    label: "Admissions",
    color: "var(--chart-1)",
  },
  discharges: {
    label: "Discharges",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

const occupancyConfig = {
  occupancyRate: {
    label: "Occupancy Rate",
    color: "var(--chart-4)",
  },
} satisfies ChartConfig;

export function HealthcareCharts({
  capacityTrend,
  departmentOccupancy,
}: Readonly<HealthcareChartsProps>) {
  return (
    <section
      aria-label="Capacity analytics"
      className="grid gap-4 lg:grid-cols-2"
    >
      <Card className="glass-panel border-white/15">
        <CardHeader>
          <CardTitle>Admissions vs Discharges</CardTitle>
          <CardDescription>
            Daily patient flow over the last 7 days.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={capacityConfig} className="h-72 w-full">
            <AreaChart
              accessibilityLayer
              data={capacityTrend}
              margin={{ left: 8, right: 8 }}
            >
              <defs>
                <linearGradient
                  id="admissions-gradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="5%"
                    stopColor="var(--color-admissions)"
                    stopOpacity={0.36}
                  />
                  <stop
                    offset="95%"
                    stopColor="var(--color-admissions)"
                    stopOpacity={0.02}
                  />
                </linearGradient>
                <linearGradient
                  id="discharges-gradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="5%"
                    stopColor="var(--color-discharges)"
                    stopOpacity={0.32}
                  />
                  <stop
                    offset="95%"
                    stopColor="var(--color-discharges)"
                    stopOpacity={0.02}
                  />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} strokeDasharray="2 3" />
              <XAxis
                dataKey="label"
                tickLine={false}
                axisLine={false}
                tickMargin={10}
              />
              <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
              <Area
                dataKey="admissions"
                type="natural"
                fill="url(#admissions-gradient)"
                fillOpacity={1}
                stroke="var(--color-admissions)"
                strokeWidth={2}
              />
              <Area
                dataKey="discharges"
                type="natural"
                fill="url(#discharges-gradient)"
                fillOpacity={1}
                stroke="var(--color-discharges)"
                strokeWidth={2}
              />
            </AreaChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card className="glass-panel border-white/15">
        <CardHeader>
          <CardTitle>Department Occupancy</CardTitle>
          <CardDescription>
            Live unit saturation rate across major departments.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={occupancyConfig} className="h-72 w-full">
            <BarChart
              accessibilityLayer
              data={departmentOccupancy}
              margin={{ left: 8, right: 8 }}
            >
              <CartesianGrid vertical={false} strokeDasharray="2 3" />
              <XAxis
                dataKey="department"
                tickLine={false}
                axisLine={false}
                tickMargin={10}
                interval={0}
                angle={-12}
                textAnchor="end"
                height={52}
              />
              <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
              <Bar
                dataKey="occupancyRate"
                fill="var(--color-occupancyRate)"
                radius={10}
              />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </section>
  );
}
