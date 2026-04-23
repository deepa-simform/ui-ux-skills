import {
  Clock,
  Eye,
  MousePointerClick,
  TrendingDown,
  TrendingUp,
  Users,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { AnalyticsPageKPI } from "./analytics-page-data";

const iconMap = {
  Eye,
  Users,
  MousePointerClick,
  Clock,
} as const;

interface AnalyticsPageKPIsProps {
  readonly kpis: AnalyticsPageKPI[];
}

export function AnalyticsPageKPIs({ kpis }: AnalyticsPageKPIsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {kpis.map((kpi) => {
        const Icon = iconMap[kpi.icon];
        const isPositive = kpi.change >= 0;
        // For bounce rate, a negative change (going down) is good
        const isGood = kpi.id === "bounce-rate" ? !isPositive : isPositive;
        const TrendIcon = isPositive ? TrendingUp : TrendingDown;

        return (
          <Card
            key={kpi.id}
            className="backdrop-blur-xl backdrop-saturate-150 bg-white/5 border border-white/10 cursor-pointer"
          >
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                {kpi.label}
              </CardTitle>
              <div
                className={cn(
                  "flex items-center justify-center rounded-lg size-8",
                  kpi.id === "bounceRate"
                    ? "bg-amber-500/15 text-amber-400 border border-amber-500/30"
                    : "bg-cyan-500/15 text-cyan-400 border border-cyan-500/30",
                )}
              >
                <Icon className="size-4" aria-hidden="true" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="font-heading text-2xl font-semibold text-foreground tracking-tight">
                {kpi.value}
              </p>
              <div className="flex items-center gap-1.5 mt-1.5">
                <TrendIcon
                  className={cn(
                    "size-3.5",
                    isGood ? "text-emerald-400" : "text-red-400",
                  )}
                  aria-hidden="true"
                />
                <span
                  className={cn(
                    "text-xs font-medium",
                    isGood ? "text-emerald-400" : "text-red-400",
                  )}
                >
                  {isPositive ? "+" : ""}
                  {kpi.change}%
                </span>
                <span className="text-xs text-muted-foreground">
                  {kpi.changeLabel}
                </span>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
