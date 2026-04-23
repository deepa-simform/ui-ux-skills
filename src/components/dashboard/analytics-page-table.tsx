import { TrendingDown, TrendingUp } from "lucide-react";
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
import type { TopPage } from "./analytics-page-data";

function bounceRateClass(rate: number) {
  if (rate < 30)
    return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20";
  if (rate < 45)
    return "bg-amber-500/10 text-amber-400 border-amber-500/20 hover:bg-amber-500/20";
  return "bg-red-500/10 text-red-400 border-red-500/20 hover:bg-red-500/20";
}

interface AnalyticsTopPagesTableProps {
  readonly pages: TopPage[];
}

export function AnalyticsTopPagesTable({ pages }: AnalyticsTopPagesTableProps) {
  return (
    <Card className="backdrop-blur-xl backdrop-saturate-150 bg-white/5 border border-white/10">
      <CardHeader>
        <CardTitle className="font-heading text-sm font-semibold text-foreground">
          Top Pages
        </CardTitle>
        <CardDescription className="text-xs">
          Most visited pages this month
        </CardDescription>
      </CardHeader>
      <CardContent className="px-0 pb-0">
        <Table>
          <TableHeader>
            <TableRow className="border-b border-white/5 hover:bg-transparent">
              <TableHead className="text-xs text-muted-foreground font-medium px-6">
                Page
              </TableHead>
              <TableHead className="text-xs text-muted-foreground font-medium text-right">
                Views
              </TableHead>
              <TableHead className="text-xs text-muted-foreground font-medium text-right hidden md:table-cell">
                Unique Visitors
              </TableHead>
              <TableHead className="text-xs text-muted-foreground font-medium text-right hidden md:table-cell">
                Bounce Rate
              </TableHead>
              <TableHead className="text-xs text-muted-foreground font-medium text-right hidden sm:table-cell">
                Avg Duration
              </TableHead>
              <TableHead className="text-xs text-muted-foreground font-medium text-right pr-6">
                Change
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pages.map((page) => {
              const isPositive = page.change >= 0;
              const TrendIcon = isPositive ? TrendingUp : TrendingDown;

              return (
                <TableRow
                  key={page.id}
                  className="border-b border-white/5 hover:bg-white/5 transition-colors duration-150 cursor-pointer"
                >
                  <TableCell className="px-6 py-3">
                    <span className="font-mono text-xs font-medium text-foreground">
                      {page.path}
                    </span>
                  </TableCell>
                  <TableCell className="py-3 text-xs font-medium text-foreground text-right tabular-nums">
                    {page.views.toLocaleString()}
                  </TableCell>
                  <TableCell className="py-3 text-xs text-muted-foreground text-right tabular-nums hidden md:table-cell">
                    {page.uniqueVisitors.toLocaleString()}
                  </TableCell>
                  <TableCell className="py-3 text-right hidden md:table-cell">
                    <Badge
                      variant="outline"
                      className={cn(
                        "text-xs tabular-nums",
                        bounceRateClass(page.bounceRate),
                      )}
                    >
                      {page.bounceRate}%
                    </Badge>
                  </TableCell>
                  <TableCell className="py-3 text-xs text-muted-foreground text-right hidden sm:table-cell">
                    {page.avgDuration}
                  </TableCell>
                  <TableCell className="py-3 pr-6 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <TrendIcon
                        className={cn(
                          "size-3",
                          isPositive ? "text-emerald-400" : "text-red-400",
                        )}
                        aria-hidden="true"
                      />
                      <span
                        className={cn(
                          "text-xs font-medium tabular-nums",
                          isPositive ? "text-emerald-400" : "text-red-400",
                        )}
                      >
                        {isPositive ? "+" : ""}
                        {page.change}%
                      </span>
                    </div>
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
