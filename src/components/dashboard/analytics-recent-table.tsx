import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import type { RecentTransaction } from "./analytics-data";

const statusConfig = {
  completed: {
    label: "Completed",
    className:
      "bg-emerald-500/12 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20",
  },
  pending: {
    label: "Pending",
    className:
      "bg-amber-500/12 text-amber-400 border-amber-500/20 hover:bg-amber-500/20",
  },
  failed: {
    label: "Failed",
    className:
      "bg-red-500/12 text-red-400 border-red-500/20 hover:bg-red-500/20",
  },
} as const;

interface AnalyticsRecentTableProps {
  readonly transactions: RecentTransaction[];
}

export function AnalyticsRecentTable({
  transactions,
}: AnalyticsRecentTableProps) {
  return (
    <Card className="backdrop-blur-xl backdrop-saturate-150 bg-white/5 border border-white/10">
      <CardHeader>
        <CardTitle className="font-heading text-sm font-semibold text-foreground">
          Recent Transactions
        </CardTitle>
        <CardDescription className="text-xs">
          Latest activity across all channels
        </CardDescription>
      </CardHeader>
      <CardContent className="px-0 pb-0">
        <Table>
          <TableHeader>
            <TableRow className="border-b border-white/5 hover:bg-transparent">
              <TableHead className="text-xs text-muted-foreground font-medium px-6">
                User
              </TableHead>
              <TableHead className="text-xs text-muted-foreground font-medium">
                Event
              </TableHead>
              <TableHead className="text-xs text-muted-foreground font-medium hidden md:table-cell">
                Channel
              </TableHead>
              <TableHead className="text-xs text-muted-foreground font-medium text-right">
                Amount
              </TableHead>
              <TableHead className="text-xs text-muted-foreground font-medium">
                Status
              </TableHead>
              <TableHead className="text-xs text-muted-foreground font-medium text-right pr-6 hidden sm:table-cell">
                Time
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map((tx) => {
              const status = statusConfig[tx.status];
              return (
                <TableRow
                  key={tx.id}
                  className="border-b border-white/5 hover:bg-white/3 transition-colors duration-150 cursor-pointer"
                >
                  <TableCell className="px-6 py-3">
                    <div>
                      <p className="text-xs font-medium text-foreground">
                        {tx.user}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {tx.email}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell className="py-3 text-xs text-muted-foreground">
                    {tx.event}
                  </TableCell>
                  <TableCell className="py-3 text-xs text-muted-foreground hidden md:table-cell">
                    {tx.channel}
                  </TableCell>
                  <TableCell className="py-3 text-xs font-medium text-foreground text-right tabular-nums">
                    {tx.amount > 0 ? `$${tx.amount.toLocaleString()}` : "—"}
                  </TableCell>
                  <TableCell className="py-3">
                    <Badge
                      variant="outline"
                      className={cn(
                        "text-[10px] font-medium px-2 py-0.5",
                        status.className,
                      )}
                    >
                      {status.label}
                    </Badge>
                  </TableCell>
                  <TableCell className="py-3 text-xs text-muted-foreground text-right pr-6 hidden sm:table-cell">
                    {tx.time}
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
