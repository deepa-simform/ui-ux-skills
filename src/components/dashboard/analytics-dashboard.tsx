import { SidebarProvider } from "@/components/ui/sidebar";
import { AnalyticsCharts } from "./analytics-charts";
import {
  kpiMetrics,
  recentTransactions,
  revenueChartData,
  trafficSources,
} from "./analytics-data";
import { AnalyticsHeader } from "./analytics-header";
import { AnalyticsKPICards } from "./analytics-kpi-cards";
import { AnalyticsRecentTable } from "./analytics-recent-table";
import { AnalyticsSidebar } from "./analytics-sidebar";

export function AnalyticsDashboard() {
  return (
    <SidebarProvider className="h-screen overflow-hidden bg-slate-950">
      <AnalyticsSidebar />

      <main className="flex flex-1 flex-col min-w-0 overflow-y-auto">
        <AnalyticsHeader
          title="Dashboard"
          subtitle="Welcome back, Admin · Apr 22, 2026"
        />

        <div className="flex flex-col gap-5 px-6 py-6 pb-10">
          {/* KPI Row */}
          <AnalyticsKPICards kpis={kpiMetrics} />

          {/* Charts Row */}
          <AnalyticsCharts
            revenueData={revenueChartData}
            trafficData={trafficSources}
          />

          {/* Transactions Table */}
          <AnalyticsRecentTable transactions={recentTransactions} />
        </div>
      </main>
    </SidebarProvider>
  );
}
