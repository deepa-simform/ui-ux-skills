"use client";

import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar";
import { ChartsGrid } from "@/components/dashboard/charts-grid";
import { KpiCards } from "@/components/dashboard/kpi-cards";
import {
  SidebarInset,
  SidebarProvider,
  SidebarRail,
} from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";

export function DashboardScreen() {
  return (
    <main className="dark min-h-screen bg-black text-foreground">
      <div className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-20 left-10 h-72 w-72 rounded-full bg-teal-500/20 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute top-1/3 right-0 h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-orange-500/10 blur-3xl"
        />

        <TooltipProvider>
          <SidebarProvider defaultOpen>
            <DashboardSidebar />
            <SidebarRail />
            <SidebarInset className="bg-transparent">
              <DashboardHeader />
              <div className="space-y-6 px-4 py-6 md:px-6 lg:px-8">
                <KpiCards />
                <ChartsGrid />
              </div>
            </SidebarInset>
          </SidebarProvider>
        </TooltipProvider>
      </div>
    </main>
  );
}
