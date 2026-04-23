import { SidebarProvider } from "@/components/ui/sidebar";
import { AnalyticsHeader } from "./analytics-header";
import { roleShares, userGrowthData, userRows, usersKPIs } from "./users-data";
import { UsersCharts } from "./users-charts";
import { UsersKPIs } from "./users-kpis";
import { UsersTable } from "./users-table";
import { AnalyticsSidebar } from "./analytics-sidebar";

export function UsersPage() {
  return (
    <SidebarProvider className="h-screen overflow-hidden bg-slate-950">
      <AnalyticsSidebar />

      <main className="flex flex-1 flex-col min-w-0 overflow-y-auto">
        <AnalyticsHeader
          title="Users"
          subtitle="Manage and monitor your user base · Apr 22, 2026"
        />

        <div className="flex flex-col gap-5 px-6 py-6 pb-10">
          {/* KPI Row */}
          <UsersKPIs kpis={usersKPIs} />

          {/* Charts Row */}
          <UsersCharts growthData={userGrowthData} roleShares={roleShares} />

          {/* Users Table */}
          <UsersTable users={userRows} />
        </div>
      </main>
    </SidebarProvider>
  );
}
