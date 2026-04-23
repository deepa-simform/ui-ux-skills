import { SidebarProvider } from "@/components/ui/sidebar";
import { AnalyticsHeader } from "./analytics-header";
import {
  analyticsKPIs,
  deviceShares,
  pageViewData,
  topPages,
} from "./analytics-page-data";
import { AnalyticsPageCharts } from "./analytics-page-charts";
import { AnalyticsPageKPIs } from "./analytics-page-kpis";
import { AnalyticsTopPagesTable } from "./analytics-page-table";
import { AnalyticsSidebar } from "./analytics-sidebar";

export function AnalyticsPage() {
  return (
    <SidebarProvider className="h-screen overflow-hidden bg-slate-950">
      <AnalyticsSidebar />

      <main className="flex flex-1 flex-col min-w-0 overflow-y-auto">
        <AnalyticsHeader
          title="Analytics"
          subtitle="Traffic & engagement insights · Apr 22, 2026"
        />

        <div className="flex flex-col gap-5 px-6 py-6 pb-10">
          {/* KPI Row */}
          <AnalyticsPageKPIs kpis={analyticsKPIs} />

          {/* Charts Row */}
          <AnalyticsPageCharts
            pageViewData={pageViewData}
            deviceShares={deviceShares}
          />

          {/* Top Pages Table */}
          <AnalyticsTopPagesTable pages={topPages} />
        </div>
      </main>
    </SidebarProvider>
  );
}
