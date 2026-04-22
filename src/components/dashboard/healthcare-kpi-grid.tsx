import {
  ArrowDownRightIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
} from "lucide-react";

import type { HealthcareMetric } from "@/components/dashboard/types";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

type HealthcareKpiGridProps = {
  metrics: HealthcareMetric[];
};

function TrendBadge({
  trend,
  delta,
}: Pick<HealthcareMetric, "trend" | "delta">) {
  if (trend === "up") {
    return (
      <Badge variant="secondary" className="gap-1">
        <ArrowUpRightIcon aria-hidden="true" className="size-3.5" />
        {delta}
      </Badge>
    );
  }

  if (trend === "down") {
    return (
      <Badge variant="outline" className="gap-1 text-chart-2">
        <ArrowDownRightIcon aria-hidden="true" className="size-3.5" />
        {delta}
      </Badge>
    );
  }

  return (
    <Badge variant="outline" className="gap-1">
      <ArrowRightIcon aria-hidden="true" className="size-3.5" />
      {delta}
    </Badge>
  );
}

export function HealthcareKpiGrid({
  metrics,
}: Readonly<HealthcareKpiGridProps>) {
  return (
    <section
      aria-label="Healthcare KPI summary"
      className="grid gap-4 md:grid-cols-2 xl:grid-cols-4"
    >
      {metrics.map((metric) => (
        <Card key={metric.id} className="glass-panel border-white/15">
          <CardHeader className="gap-2 pb-2">
            <CardDescription className="text-xs uppercase tracking-[0.14em]">
              {metric.label}
            </CardDescription>
            <CardTitle className="text-3xl font-semibold tracking-tight">
              {metric.value}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <TrendBadge trend={metric.trend} delta={metric.delta} />
              <span
                className={cn(
                  "inline-flex items-center rounded-full px-2 py-1 text-xs font-medium",
                  metric.trend === "up" && "bg-chart-1/15 text-chart-1",
                  metric.trend === "down" && "bg-chart-2/15 text-chart-2",
                  metric.trend === "steady" &&
                    "bg-muted/60 text-muted-foreground",
                )}
              >
                vs previous period
              </span>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {metric.insight}
            </p>
          </CardContent>
        </Card>
      ))}
    </section>
  );
}
