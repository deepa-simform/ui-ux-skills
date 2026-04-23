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
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import type { UserRow } from "./users-data";

const statusConfig = {
  active: {
    label: "Active",
    className:
      "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20",
  },
  inactive: {
    label: "Inactive",
    className:
      "bg-amber-500/10 text-amber-400 border-amber-500/20 hover:bg-amber-500/20",
  },
  suspended: {
    label: "Suspended",
    className:
      "bg-red-500/10 text-red-400 border-red-500/20 hover:bg-red-500/20",
  },
} as const;

const planConfig = {
  Free: "bg-muted/50 text-muted-foreground border-border",
  Pro: "bg-sky-500/10 text-sky-400 border-sky-500/20 hover:bg-sky-500/20",
  Enterprise:
    "bg-violet-500/10 text-violet-400 border-violet-500/20 hover:bg-violet-500/20",
} as const;

const roleColorClass: Record<UserRow["role"], string> = {
  Admin: "text-amber-400",
  Editor: "text-sky-400",
  Developer: "text-green-400",
  Viewer: "text-muted-foreground",
};

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

interface UsersTableProps {
  readonly users: UserRow[];
}

export function UsersTable({ users }: UsersTableProps) {
  return (
    <Card className="backdrop-blur-xl backdrop-saturate-150 bg-white/5 border border-white/10">
      <CardHeader>
        <CardTitle className="font-heading text-sm font-semibold text-foreground">
          All Users
        </CardTitle>
        <CardDescription className="text-xs">
          Full user list with role, plan, and activity
        </CardDescription>
      </CardHeader>
      <CardContent className="px-0 pb-0">
        <Table>
          <TableHeader>
            <TableRow className="border-b border-white/5 hover:bg-transparent">
              <TableHead className="text-xs text-muted-foreground font-medium px-6">
                User
              </TableHead>
              <TableHead className="text-xs text-muted-foreground font-medium hidden sm:table-cell">
                Role
              </TableHead>
              <TableHead className="text-xs text-muted-foreground font-medium hidden md:table-cell">
                Plan
              </TableHead>
              <TableHead className="text-xs text-muted-foreground font-medium">
                Status
              </TableHead>
              <TableHead className="text-xs text-muted-foreground font-medium hidden lg:table-cell">
                Joined
              </TableHead>
              <TableHead className="text-xs text-muted-foreground font-medium text-right pr-6 hidden sm:table-cell">
                Last Seen
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => {
              const status = statusConfig[user.status];
              const plan = planConfig[user.plan];
              return (
                <TableRow
                  key={user.id}
                  className="border-b border-white/5 hover:bg-white/5 transition-colors duration-150 cursor-pointer"
                >
                  <TableCell className="px-6 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar className="size-8 shrink-0">
                        <AvatarFallback className="bg-teal-500/20 text-teal-300 text-xs font-semibold">
                          {getInitials(user.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-foreground truncate">
                          {user.name}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          {user.email}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="py-3 hidden sm:table-cell">
                    <span
                      className={cn(
                        "text-xs font-medium",
                        roleColorClass[user.role],
                      )}
                    >
                      {user.role}
                    </span>
                  </TableCell>
                  <TableCell className="py-3 hidden md:table-cell">
                    <Badge variant="outline" className={cn("text-xs", plan)}>
                      {user.plan}
                    </Badge>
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
                    {user.joined}
                  </TableCell>
                  <TableCell className="py-3 pr-6 text-xs text-muted-foreground text-right hidden sm:table-cell">
                    {user.lastSeen}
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
