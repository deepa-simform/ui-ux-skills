import { SidebarProvider } from "@/components/ui/sidebar";
import { AnalyticsHeader } from "./analytics-header";
import {
  payoutRows,
  planRevenueData,
  revenueKPIs,
  revenueTrendData,
} from "./revenue-data";
import { RevenueCharts } from "./revenue-charts";
import { RevenueFilters } from "./revenue-filters";
import { RevenueKPIs } from "./revenue-kpis";
import { RevenuePayouts } from "./revenue-payouts";
import { AnalyticsSidebar } from "./analytics-sidebar";

export function RevenuePage() {
  return (
    <SidebarProvider className="h-screen overflow-hidden bg-slate-950">
      <AnalyticsSidebar />

      <main className="flex flex-1 flex-col min-w-0 overflow-y-auto">
        <AnalyticsHeader
          title="Revenue"
          subtitle="Subscription, one-time &amp; payout analytics · Apr 22, 2026"
        />

        <div className="flex flex-col gap-5 px-6 py-6 pb-10">
          {/* KPI Cards */}
          <RevenueKPIs kpis={revenueKPIs} />

          {/* Filters — period tabs + date range + export */}
          <RevenueFilters />

          {/* Charts — trend + plan breakdown */}
          <RevenueCharts
            trendData={revenueTrendData}
            planData={planRevenueData}
          />

          {/* Payout history table */}
          <RevenuePayouts payouts={payoutRows} />
        </div>
      </main>
    </SidebarProvider>
  );
}
