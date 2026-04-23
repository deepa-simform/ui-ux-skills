import { Bell, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface AnalyticsHeaderProps {
  readonly title: string;
  readonly subtitle?: string;
}

export function AnalyticsHeader({ title, subtitle }: AnalyticsHeaderProps) {
  return (
    <header className="flex items-center justify-between gap-4 px-6 py-4 border-b border-white/5">
      <div>
        <h1 className="font-heading text-xl font-semibold text-foreground tracking-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>
        )}
      </div>

      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="relative hidden md:block">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none"
            aria-hidden="true"
          />
          <Input
            type="search"
            placeholder="Search..."
            className="w-56 pl-9 backdrop-blur bg-white/5 border border-white/10 text-sm"
            aria-label="Search dashboard"
          />
        </div>

        {/* Notifications */}
        <Button
          variant="ghost"
          size="icon"
          className="relative text-muted-foreground hover:text-foreground"
          aria-label="View 3 notifications"
        >
          <Bell className="size-4" aria-hidden="true" />
          <Badge
            className="absolute -top-1 -right-1 size-4 p-0 flex items-center justify-center text-[9px] bg-teal-500 text-black border-0 font-bold"
            aria-hidden="true"
          >
            3
          </Badge>
        </Button>
      </div>
    </header>
  );
}
