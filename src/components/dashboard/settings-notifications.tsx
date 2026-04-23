"use client";

import * as React from "react";
import { toast } from "sonner";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { notificationGroups } from "./settings-data";

type EnabledMap = Record<string, boolean>;

function buildDefaults(): EnabledMap {
  return Object.fromEntries(
    notificationGroups
      .flatMap((g) => g.items)
      .map((item) => [item.id, item.defaultEnabled]),
  );
}

export function SettingsNotifications() {
  const [enabled, setEnabled] = React.useState<EnabledMap>(buildDefaults);

  function toggle(id: string, value: boolean) {
    setEnabled((prev) => ({ ...prev, [id]: value }));
    toast(value ? "Notification enabled" : "Notification disabled", {
      description: notificationGroups
        .flatMap((g) => g.items)
        .find((i) => i.id === id)?.label,
    });
  }

  return (
    <div className="flex flex-col gap-5 max-w-2xl">
      {notificationGroups.map((group, groupIndex) => (
        <Card
          key={group.group}
          className="backdrop-blur-xl backdrop-saturate-150 bg-white/5 border border-white/10"
        >
          <CardHeader>
            <CardTitle className="font-heading text-sm font-semibold text-foreground">
              {group.group}
            </CardTitle>
            <CardDescription className="text-xs">
              {groupIndex === 0
                ? "Control what gets delivered to your inbox."
                : "Control what triggers a browser or device notification."}
            </CardDescription>
          </CardHeader>

          <CardContent className="flex flex-col gap-0">
            {group.items.map((item, index) => (
              <React.Fragment key={item.id}>
                {index > 0 && <Separator className="opacity-10" />}

                <div className="flex items-start justify-between gap-4 py-4">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-medium text-foreground">
                      {item.label}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {item.description}
                    </span>
                  </div>
                  <Switch
                    checked={enabled[item.id] ?? item.defaultEnabled}
                    onCheckedChange={(val) => toggle(item.id, val)}
                    aria-label={`Toggle ${item.label}`}
                    className="shrink-0 mt-0.5"
                  />
                </div>
              </React.Fragment>
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
