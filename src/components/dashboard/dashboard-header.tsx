"use client";

import { BellIcon, SearchIcon, SparklesIcon } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { SidebarTrigger } from "@/components/ui/sidebar";

export function DashboardHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-black/30 backdrop-blur-2xl">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-6">
        <div className="flex items-center gap-2">
          <SidebarTrigger className="border border-white/10 bg-white/5 hover:bg-white/10" />
          <p className="text-sm font-medium text-foreground">
            Analytics Overview
          </p>
        </div>

        <div className="flex w-full items-center gap-2 sm:w-auto">
          <div className="relative w-full sm:w-72">
            <SearchIcon className="pointer-events-none absolute top-2.5 left-2.5 size-4 text-muted-foreground" />
            <Input
              aria-label="Search dashboard"
              placeholder="Search reports"
              className="border-white/10 bg-white/5 pl-9 backdrop-blur-xl"
            />
          </div>

          <Button
            variant="outline"
            size="icon"
            className="border-white/10 bg-white/5 hover:bg-white/10"
          >
            <BellIcon />
            <span className="sr-only">Open notifications</span>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="gap-2 rounded-full border border-white/10 bg-white/5 px-2 hover:bg-white/10"
              >
                <Avatar size="sm">
                  <AvatarFallback>DU</AvatarFallback>
                </Avatar>
                <span className="hidden text-sm sm:inline">Deepa</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="w-44 border-white/10 bg-black/80 backdrop-blur-2xl"
            >
              <DropdownMenuItem>
                <SparklesIcon />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem>Preferences</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Sign out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
