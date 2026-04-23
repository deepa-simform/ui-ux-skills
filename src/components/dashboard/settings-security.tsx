"use client";

import * as React from "react";
import { Laptop, ShieldCheck, Smartphone, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { activeSessions, type ActiveSession } from "./settings-data";
import { SettingsPassword } from "./settings-password";

const DEVICE_ICON: Record<string, React.ReactNode> = {
  MacBook: (
    <Laptop className="size-4 text-muted-foreground" aria-hidden="true" />
  ),
  iPhone: (
    <Smartphone className="size-4 text-muted-foreground" aria-hidden="true" />
  ),
  Windows: (
    <Laptop className="size-4 text-muted-foreground" aria-hidden="true" />
  ),
};

function getDeviceIcon(device: string) {
  const key = Object.keys(DEVICE_ICON).find((k) => device.startsWith(k));
  return key ? (
    DEVICE_ICON[key]
  ) : (
    <Laptop className="size-4 text-muted-foreground" aria-hidden="true" />
  );
}

export function SettingsSecurity() {
  const [twoFaEnabled, setTwoFaEnabled] = React.useState(false);
  const [sessions, setSessions] =
    React.useState<ActiveSession[]>(activeSessions);

  function revokeSession(id: string) {
    setSessions((prev) => prev.filter((s) => s.id !== id));
    toast.success("Session revoked", {
      description: "That device has been signed out.",
    });
  }

  function handleTwoFaToggle(val: boolean) {
    setTwoFaEnabled(val);
    toast(
      val
        ? "Two-factor authentication enabled"
        : "Two-factor authentication disabled",
      {
        description: val
          ? "Your account is now more secure."
          : "2FA has been turned off.",
      },
    );
  }

  return (
    <div className="flex flex-col gap-5 max-w-2xl">
      {/* Two-Factor Auth */}
      <Card className="analytics-glass-card">
        <CardHeader>
          <CardTitle className="font-heading text-sm font-semibold text-foreground">
            Two-Factor Authentication
          </CardTitle>
          <CardDescription className="text-xs">
            Add an extra layer of protection with an authenticator app or SMS
            code.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 flex items-center justify-center rounded-lg size-9 shrink-0">
                <ShieldCheck className="size-4" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-sm font-medium text-foreground">
                  Authenticator App
                </span>
                <span className="text-xs text-muted-foreground">
                  {twoFaEnabled
                    ? "2FA is active — your account is protected."
                    : "Scan a QR code with Google Authenticator or Authy."}
                </span>
              </div>
            </div>
            <Switch
              checked={twoFaEnabled}
              onCheckedChange={handleTwoFaToggle}
              aria-label="Toggle two-factor authentication"
              className="shrink-0"
            />
          </div>
        </CardContent>
      </Card>

      {/* Password change */}
      <SettingsPassword />

      {/* Active sessions */}
      <Card className="backdrop-blur-xl backdrop-saturate-150 bg-white/5 border border-white/10\">
        <CardHeader>
          <CardTitle className="font-heading text-sm font-semibold text-foreground">
            Active Sessions
          </CardTitle>
          <CardDescription className="text-xs">
            Devices currently signed in to your account. Revoke any session you
            don't recognise.
          </CardDescription>
        </CardHeader>

        <CardContent className="px-0 pb-0">
          <Table>
            <TableHeader>
              <TableRow className="border-b border-white/5 hover:bg-transparent">
                <TableHead className="text-xs text-muted-foreground font-medium px-6">
                  Device
                </TableHead>
                <TableHead className="text-xs text-muted-foreground font-medium hidden sm:table-cell">
                  Location
                </TableHead>
                <TableHead className="text-xs text-muted-foreground font-medium hidden md:table-cell">
                  Last active
                </TableHead>
                <TableHead className="text-xs text-muted-foreground font-medium pr-6 text-right">
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sessions.map((session) => (
                <TableRow
                  key={session.id}
                  className="border-b border-white/5 hover:bg-white/5 transition-colors duration-150"
                >
                  <TableCell className="px-6 py-3">
                    <div className="flex items-center gap-2.5">
                      {getDeviceIcon(session.device)}
                      <div className="flex flex-col gap-0.5">
                        <span className="text-xs font-medium text-foreground">
                          {session.device}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {session.browser}
                        </span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="py-3 text-xs text-muted-foreground hidden sm:table-cell">
                    {session.location}
                  </TableCell>
                  <TableCell className="py-3 text-xs text-muted-foreground hidden md:table-cell">
                    {session.lastActive}
                  </TableCell>
                  <TableCell className="py-3 pr-6 text-right">
                    {session.current ? (
                      <Badge
                        variant="outline"
                        className="text-xs bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                      >
                        Current
                      </Badge>
                    ) : (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-7 text-muted-foreground hover:text-destructive"
                        onClick={() => revokeSession(session.id)}
                        aria-label={`Revoke session for ${session.device}`}
                      >
                        <Trash2 className="size-3.5" aria-hidden="true" />
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}

              {sessions.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={4}
                    className="py-8 text-center text-sm text-muted-foreground"
                  >
                    No active sessions found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>

          {sessions.filter((s) => !s.current).length > 0 && (
            <>
              <Separator className="opacity-10" />
              <div className="px-6 py-4 flex justify-end">
                <Button
                  variant="outline"
                  size="sm"
                  className="text-destructive hover:text-destructive border-destructive/30 hover:border-destructive/50 backdrop-blur bg-white/5 border"
                  onClick={() => {
                    setSessions((prev) => prev.filter((s) => s.current));
                    toast.success("All other sessions revoked", {
                      description:
                        "Every device except this one has been signed out.",
                    });
                  }}
                >
                  Revoke all other sessions
                </Button>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
