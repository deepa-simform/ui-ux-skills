"use client";

import * as React from "react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import type { PayoutRow } from "./revenue-data";

const statusConfig = {
  paid: {
    label: "Paid",
    className:
      "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20",
  },
  pending: {
    label: "Pending",
    className:
      "bg-amber-500/10 text-amber-400 border-amber-500/20 hover:bg-amber-500/20",
  },
  failed: {
    label: "Failed",
    className:
      "bg-red-500/10 text-red-400 border-red-500/20 hover:bg-red-500/20",
  },
} as const;

interface RevenuePayoutsProps {
  readonly payouts: PayoutRow[];
}

export function RevenuePayouts({ payouts }: RevenuePayoutsProps) {
  const [statusFilter, setStatusFilter] = React.useState("all");

  const filtered =
    statusFilter === "all"
      ? payouts
      : payouts.filter((p) => p.status === statusFilter);

  return (
    <Card className="backdrop-blur-xl backdrop-saturate-150 bg-white/5 border border-white/10">
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div>
          <CardTitle className="font-heading text-sm font-semibold text-foreground">
            Payout History
          </CardTitle>
          <CardDescription className="text-xs mt-1">
            All processed and pending payouts
          </CardDescription>
        </div>

        {/* Status filter */}
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger
            size="sm"
            className="w-36 shrink-0 backdrop-blur bg-white/5 border border-white/10"
            aria-label="Filter by status"
          >
            <SelectValue placeholder="All statuses" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="all">All statuses</SelectItem>
              <SelectItem value="paid">Paid</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="failed">Failed</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </CardHeader>

      <CardContent className="px-0 pb-0">
        <Table>
          <TableHeader>
            <TableRow className="border-b border-white/5 hover:bg-transparent">
              <TableHead className="text-xs text-muted-foreground font-medium px-6">
                Date
              </TableHead>
              <TableHead className="text-xs text-muted-foreground font-medium text-right">
                Gross
              </TableHead>
              <TableHead className="text-xs text-muted-foreground font-medium text-right hidden md:table-cell">
                Fee
              </TableHead>
              <TableHead className="text-xs text-muted-foreground font-medium text-right">
                Net
              </TableHead>
              <TableHead className="text-xs text-muted-foreground font-medium">
                Status
              </TableHead>
              <TableHead className="text-xs text-muted-foreground font-medium hidden lg:table-cell">
                Method
              </TableHead>
              <TableHead className="text-xs text-muted-foreground font-medium hidden sm:table-cell pr-6">
                Reference
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="py-10 text-center text-sm text-muted-foreground"
                >
                  No payouts match the selected filter.
                </TableCell>
              </TableRow>
            )}
            {filtered.map((payout) => {
              const status = statusConfig[payout.status];
              return (
                <TableRow
                  key={payout.id}
                  className="border-b border-white/5 hover:bg-white/5 transition-colors duration-150 cursor-pointer"
                >
                  <TableCell className="px-6 py-3 text-xs font-medium text-foreground">
                    {payout.date}
                  </TableCell>
                  <TableCell className="py-3 text-xs font-medium text-foreground text-right tabular-nums">
                    ${payout.amount.toLocaleString()}
                  </TableCell>
                  <TableCell className="py-3 text-xs text-muted-foreground text-right tabular-nums hidden md:table-cell">
                    −${payout.fee.toLocaleString()}
                  </TableCell>
                  <TableCell className="py-3 text-xs font-semibold text-foreground text-right tabular-nums">
                    ${payout.net.toLocaleString()}
                  </TableCell>
                  <TableCell className="py-3">
                    <Badge
                      variant="outline"
                      className={cn("text-xs", status.className)}
                    >
                      {status.label}
                    </Badge>
                  </TableCell>
                  <TableCell className="py-3 text-xs text-muted-foreground hidden lg:table-cell">
                    {payout.method}
                  </TableCell>
                  <TableCell className="py-3 pr-6 hidden sm:table-cell">
                    <span className="font-mono text-xs text-muted-foreground">
                      {payout.reference}
                    </span>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
