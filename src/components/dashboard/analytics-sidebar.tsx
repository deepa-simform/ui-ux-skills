"use client";

import { cn } from "@/lib/utils";
import {
  BarChart3,
  ChevronRight,
  LayoutDashboard,
  LogOut,
  Settings,
  TrendingUp,
  UserCircle2,
  Users,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/users", label: "Users", icon: Users },
  { href: "/revenue", label: "Revenue", icon: TrendingUp },
  { href: "/reports", label: "Reports", icon: UserCircle2 },
] as const;

export function AnalyticsSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar
      collapsible="none"
      className="backdrop-blur-xl backdrop-saturate-150 bg-white/5 border-r border-white/10 shrink-0"
    >
      {/* Logo */}
      <SidebarHeader className="px-2 py-1">
        <div className="flex items-center gap-2.5 px-2 py-2">
          <div className="bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 flex items-center justify-center rounded-lg size-8">
            <Zap className="size-4 text-teal-400" aria-hidden="true" />
          </div>
          <span className="font-heading text-sm font-semibold tracking-tight text-sidebar-foreground">
            NexusAI
          </span>
        </div>
      </SidebarHeader>

      <SidebarSeparator />

      {/* Navigation */}
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map(({ href, label, icon: Icon }) => {
                const isActive = pathname === href;
                return (
                  <SidebarMenuItem key={href}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      className={cn(
                        isActive && "bg-cyan-500/15 border border-cyan-500/22",
                      )}
                    >
                      <Link
                        href={href}
                        aria-current={isActive ? "page" : undefined}
                      >
                        <Icon aria-hidden="true" />
                        <span>{label}</span>
                        {isActive && (
                          <ChevronRight
                            className="ml-auto size-3.5 text-teal-400"
                            aria-hidden="true"
                          />
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarSeparator />

      {/* Footer: Settings + Profile */}
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <Link href="/settings">
                <Settings aria-hidden="true" />
                <span>Settings</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>

        <div className="flex items-center gap-3 rounded-lg px-2 py-2">
          <Avatar className="size-7">
            <AvatarFallback className="bg-teal-500/20 text-teal-300 text-xs font-semibold">
              AD
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-sidebar-foreground truncate">
              Admin User
            </p>
            <p className="text-xs text-sidebar-foreground/60 truncate">
              admin@nexus.ai
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="size-6 text-sidebar-foreground/60 hover:text-sidebar-foreground"
            aria-label="Sign out"
          >
            <LogOut className="size-3.5" aria-hidden="true" />
          </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
