"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  XAxis,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  customerGrowth,
  productDistribution,
  salesOverview,
} from "@/components/dashboard/constants";

const salesConfig = {
  sales: { label: "Sales", color: "#14b8a6" },
};

const growthConfig = {
  customers: { label: "Customers", color: "#22c55e" },
};

const distributionConfig = {
  "Core Suite": { label: "Core Suite", color: "#14b8a6" },
  Premium: { label: "Premium", color: "#22c55e" },
  Services: { label: "Services", color: "#fb923c" },
};

export function ChartsGrid() {
  return (
    <section className="grid gap-4 xl:grid-cols-5">
      <Card className="border-white/10 bg-white/5 shadow-2xl backdrop-blur-2xl xl:col-span-3">
        <CardHeader>
          <CardTitle>Sales Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={salesConfig} className="h-72 w-full">
            <BarChart data={salesOverview}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tickMargin={8}
              />
              <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
              <Bar dataKey="sales" radius={8} fill="var(--color-sales)" />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card className="border-white/10 bg-white/5 shadow-2xl backdrop-blur-2xl xl:col-span-2">
        <CardHeader>
          <CardTitle>Customer Growth</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={growthConfig} className="h-72 w-full">
            <LineChart data={customerGrowth}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tickMargin={8}
              />
              <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
              <Line
                type="monotone"
                dataKey="customers"
                stroke="var(--color-customers)"
                strokeWidth={3}
                dot={false}
              />
            </LineChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card className="border-white/10 bg-white/5 shadow-2xl backdrop-blur-2xl xl:col-span-2">
        <CardHeader>
          <CardTitle>Product Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={distributionConfig} className="h-72 w-full">
            <PieChart>
              <ChartTooltip content={<ChartTooltipContent nameKey="name" />} />
              <Pie
                data={productDistribution}
                dataKey="value"
                nameKey="name"
                innerRadius={70}
                outerRadius={110}
              >
                {productDistribution.map((item) => (
                  <Cell key={item.name} fill={item.fill} />
                ))}
              </Pie>
              <ChartLegend content={<ChartLegendContent nameKey="name" />} />
            </PieChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card className="border-white/10 bg-white/5 shadow-2xl backdrop-blur-2xl xl:col-span-3">
        <CardHeader>
          <CardTitle>Trend Insights</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          <p>
            Revenue velocity is strongest in Q2, with teal segments
            outperforming baseline targets by double digits.
          </p>
          <p>
            Customer growth is stable and compounding; green trend lines
            indicate retention gains in mid-funnel cohorts.
          </p>
          <p>
            Service distribution suggests premium upsell potential where orange
            segments are currently underperforming.
          </p>
        </CardContent>
      </Card>
    </section>
  );
}
