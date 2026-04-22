import { ActivityIcon, CalendarDaysIcon, ShieldCheckIcon } from "lucide-react";

import type { HealthcareAnalyticsData } from "@/components/dashboard/types";
import { HealthcareCharts } from "@/components/dashboard/healthcare-charts";
import { HealthcareKpiGrid } from "@/components/dashboard/healthcare-kpi-grid";
import { HealthcareQueueTable } from "@/components/dashboard/healthcare-queue-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

type HealthcareDashboardProps = {
  data: HealthcareAnalyticsData;
};

export function HealthcareDashboard({
  data,
}: Readonly<HealthcareDashboardProps>) {
  return (
    <main className="liquid-glass-bg min-h-screen p-4 md:p-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-5">
        <Card className="glass-panel border-white/20">
          <CardContent className="flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between">
            <div className="flex min-w-0 flex-col gap-2">
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="gap-1">
                  <ActivityIcon aria-hidden="true" className="size-3.5" />
                  Healthcare Intelligence
                </Badge>
                <Badge variant="outline" className="gap-1">
                  <ShieldCheckIcon aria-hidden="true" className="size-3.5" />
                  HIPAA-aware
                </Badge>
              </div>
              <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
                Healthcare Analytics Dashboard
              </h1>
              <p className="text-sm text-muted-foreground md:text-base">
                Continuous monitoring for patient flow, occupancy, and queue
                risk.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button variant="outline" className="glass-chip">
                <CalendarDaysIcon aria-hidden="true" data-icon="inline-start" />
                {data.periodLabel}
              </Button>
              <Button className="glass-chip">Export Snapshot</Button>
            </div>
          </CardContent>
        </Card>

        <HealthcareKpiGrid metrics={data.metrics} />

        <Separator className="bg-white/15" />

        <HealthcareCharts
          capacityTrend={data.capacityTrend}
          departmentOccupancy={data.departmentOccupancy}
        />
        <HealthcareQueueTable queue={data.queue} />
        <p className="px-1 text-xs text-muted-foreground">
          Last synced: {new Date(data.lastSyncedAt).toLocaleString()}
        </p>
      </div>
    </main>
  );
}
