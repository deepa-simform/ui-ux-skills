import { ArrowDownRightIcon, ArrowUpRightIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { metrics } from "@/components/dashboard/constants";

export function KpiCards() {
  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => (
        <Card
          key={metric.title}
          className="border-white/10 bg-white/5 shadow-2xl backdrop-blur-2xl transition-colors hover:bg-white/10"
        >
          <CardHeader className="flex-row items-start justify-between space-y-0">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {metric.title}
            </CardTitle>
            <Badge
              variant="outline"
              className={
                metric.trend === "up"
                  ? "border-emerald-400/40 text-emerald-300"
                  : "border-orange-400/40 text-orange-300"
              }
            >
              {metric.trend === "up" ? (
                <ArrowUpRightIcon />
              ) : (
                <ArrowDownRightIcon />
              )}
              {metric.delta}
            </Badge>
          </CardHeader>
          <CardContent className="space-y-1">
            <p className="text-3xl font-semibold tracking-tight text-foreground">
              {metric.value}
            </p>
            <p className="text-xs text-muted-foreground">{metric.note}</p>
          </CardContent>
        </Card>
      ))}
    </section>
  );
}
