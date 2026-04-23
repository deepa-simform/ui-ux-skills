"use client";

import * as React from "react";
import { Globe, Hash, MessageCircle } from "lucide-react";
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
import { connectedAccounts, type ConnectedAccount } from "./settings-data";

const PROVIDER_ICON: Record<string, React.ReactNode> = {
  Google: <Globe className="size-5" aria-hidden="true" />,
  Slack: <Hash className="size-5" aria-hidden="true" />,
  Discord: <MessageCircle className="size-5" aria-hidden="true" />,
};

export function SettingsConnections() {
  const [accounts, setAccounts] =
    React.useState<ConnectedAccount[]>(connectedAccounts);

  function toggle(id: string) {
    setAccounts((prev) =>
      prev.map((a) => {
        if (a.id !== id) return a;
        const connected = a.connectedAs !== null;
        toast(
          connected ? `${a.provider} disconnected` : `${a.provider} connected`,
          {
            description: connected
              ? "The integration has been removed."
              : "Your account is now linked.",
          },
        );
        return {
          ...a,
          connectedAs: connected ? null : `demo@${a.id}.com`,
        };
      }),
    );
  }

  return (
    <div className="flex flex-col gap-5 max-w-2xl">
      <Card className="backdrop-blur-xl backdrop-saturate-150 bg-white/5 border border-white/10">
        <CardHeader>
          <CardTitle className="font-heading text-sm font-semibold text-foreground">
            Connected Accounts
          </CardTitle>
          <CardDescription className="text-xs">
            Link third-party services to enable integrations and single sign-on.
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-0">
          {accounts.map((account, index) => (
            <React.Fragment key={account.id}>
              {index > 0 && <Separator className="opacity-10" />}

              <div className="flex items-center justify-between gap-4 py-4">
                <div className="flex items-center gap-3">
                  <div className="bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 flex items-center justify-center rounded-lg size-10 shrink-0">
                    {PROVIDER_ICON[account.provider] ?? (
                      <Globe className="size-5" aria-hidden="true" />
                    )}
                  </div>

                  <div className="flex flex-col gap-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-foreground">
                        {account.provider}
                      </span>
                      {account.connectedAs && (
                        <Badge
                          variant="outline"
                          className="text-xs bg-emerald-500/10 text-emerald-400 border-emerald-500/20 py-0"
                        >
                          Connected
                        </Badge>
                      )}
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {account.connectedAs
                        ? `Linked as ${account.connectedAs}`
                        : account.description}
                    </span>
                  </div>
                </div>

                <Button
                  variant={account.connectedAs ? "outline" : "default"}
                  size="sm"
                  className={
                    account.connectedAs
                      ? "analytics-input text-destructive hover:text-destructive border-destructive/30 hover:border-destructive/50 shrink-0"
                      : "shrink-0"
                  }
                  onClick={() => toggle(account.id)}
                >
                  {account.connectedAs ? "Disconnect" : "Connect"}
                </Button>
              </div>
            </React.Fragment>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
