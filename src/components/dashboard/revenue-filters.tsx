"use client";

import * as React from "react";
import { CalendarIcon, Download, FileJson, FileText } from "lucide-react";
import type { DateRange } from "react-day-picker";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

function formatDateRange(range: DateRange | undefined): string {
  if (!range?.from) return "Pick a date range";
  const fmt = (d: Date) =>
    d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  if (!range.to) return fmt(range.from);
  return `${fmt(range.from)} – ${fmt(range.to)}`;
}

export function RevenueFilters() {
  const [period, setPeriod] = React.useState("monthly");
  const [dateRange, setDateRange] = React.useState<DateRange | undefined>();
  const [calOpen, setCalOpen] = React.useState(false);

  function handleExport(format: string) {
    toast(`Exporting as ${format}…`, {
      description: "Your file will be ready shortly.",
    });
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      {/* Period selector */}
      <Tabs value={period} onValueChange={setPeriod}>
        <TabsList className="backdrop-blur-xl backdrop-saturate-150 bg-white/5 border border-white/10">
          <TabsTrigger value="monthly">Monthly</TabsTrigger>
          <TabsTrigger value="quarterly">Quarterly</TabsTrigger>
          <TabsTrigger value="yearly">Yearly</TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Right controls */}
      <div className="flex flex-wrap items-center gap-2">
        {/* Date range picker */}
        <Popover open={calOpen} onOpenChange={setCalOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="gap-2 text-sm font-normal backdrop-blur bg-white/5 border border-white/10"
              aria-label="Select date range"
            >
              <CalendarIcon
                className="size-4 text-muted-foreground"
                aria-hidden="true"
              />
              <span className="hidden sm:inline">
                {formatDateRange(dateRange)}
              </span>
              <span className="sm:hidden">Date range</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="end">
            <Calendar
              mode="range"
              selected={dateRange}
              onSelect={setDateRange}
              numberOfMonths={2}
              autoFocus
            />
          </PopoverContent>
        </Popover>

        {/* Export dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="gap-2 backdrop-blur bg-white/5 border border-white/10"
            >
              <Download className="size-4" aria-hidden="true" />
              Export
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-44">
            <DropdownMenuItem onSelect={() => handleExport("CSV")}>
              <FileText className="size-4" aria-hidden="true" />
              Export as CSV
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => handleExport("PDF")}>
              <FileText className="size-4" aria-hidden="true" />
              Export as PDF
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={() => handleExport("JSON")}>
              <FileJson className="size-4" aria-hidden="true" />
              Export as JSON
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
