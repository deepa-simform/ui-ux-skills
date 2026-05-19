"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChartNoAxesCombinedIcon,
  CogIcon,
  LayoutDashboardIcon,
  ShoppingCartIcon,
  TrendingUpIcon,
  UsersIcon,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";
import { navItems, type NavItem } from "@/components/dashboard/constants";

function NavIcon({ icon }: Pick<NavItem, "icon">) {
  if (icon === "dashboard") return <LayoutDashboardIcon />;
  if (icon === "orders") return <ShoppingCartIcon />;
  if (icon === "growth") return <TrendingUpIcon />;
  if (icon === "customers") return <UsersIcon />;
  return <CogIcon />;
}

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon" variant="floating" className="border-0">
      <SidebarHeader>
        <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2 backdrop-blur-xl">
          <div>
            <p className="text-xs uppercase tracking-widest text-teal-300">
              Pulse OS
            </p>
            <p className="text-sm font-semibold text-foreground">
              Admin Analytics
            </p>
          </div>
          <ChartNoAxesCombinedIcon className="text-teal-300" />
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarMenu>
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton
                    isActive={isActive}
                    tooltip={item.label}
                    asChild
                  >
                    <Link href={item.href}>
                      <NavIcon icon={item.icon} />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                  {item.badge ? (
                    <SidebarMenuBadge>
                      <Badge
                        variant="outline"
                        className="border-teal-400/30 text-teal-200"
                      >
                        {item.badge}
                      </Badge>
                    </SidebarMenuBadge>
                  ) : null}
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-muted-foreground backdrop-blur-xl">
          Premium glass dashboard mode enabled.
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
