"use client";

import * as React from "react";
import {
  Maximize2,
  Minimize2,
  Monitor,
  Moon,
  SlidersHorizontal,
  Sun,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const THEMES = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
] as const;

const DENSITIES = [
  { value: "compact", label: "Compact", icon: Minimize2 },
  { value: "comfortable", label: "Comfortable", icon: SlidersHorizontal },
  { value: "spacious", label: "Spacious", icon: Maximize2 },
] as const;

export function SettingsAppearance() {
  const [theme, setTheme] = React.useState("dark");
  const [density, setDensity] = React.useState("comfortable");

  function handleThemeChange(value: string) {
    if (!value) return;
    setTheme(value);
    toast("Theme updated", {
      description: `Switched to ${value} mode.`,
    });
  }

  function handleDensityChange(value: string) {
    if (!value) return;
    setDensity(value);
    toast("Density updated", {
      description: `Interface density set to ${value}.`,
    });
  }

  return (
    <div className="flex flex-col gap-5 max-w-2xl">
      {/* Theme */}
      <Card className="backdrop-blur-xl backdrop-saturate-150 bg-white/5 border border-white/10">
        <CardHeader>
          <CardTitle className="font-heading text-sm font-semibold text-foreground">
            Theme
          </CardTitle>
          <CardDescription className="text-xs">
            Choose how NexusAI looks across all pages.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <ToggleGroup
            type="single"
            value={theme}
            onValueChange={handleThemeChange}
            className="gap-3"
            aria-label="Select theme"
          >
            {THEMES.map(({ value, label, icon: Icon }) => (
              <ToggleGroupItem
                key={value}
                value={value}
                aria-label={label}
                className="backdrop-blur-xl backdrop-saturate-150 bg-white/5 border border-white/10 flex flex-col gap-2 h-auto px-6 py-4 data-[state=on]:border-teal-500/40 data-[state=on]:bg-teal-500/10 data-[state=on]:text-teal-300"
              >
                <Icon className="size-5" aria-hidden="true" />
                <span className="text-xs font-medium">{label}</span>
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </CardContent>
      </Card>

      {/* Interface density */}
      <Card className="backdrop-blur-xl backdrop-saturate-150 bg-white/5 border border-white/10">
        <CardHeader>
          <CardTitle className="font-heading text-sm font-semibold text-foreground">
            Interface Density
          </CardTitle>
          <CardDescription className="text-xs">
            Adjust how much content fits on screen at once.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <ToggleGroup
            type="single"
            value={density}
            onValueChange={handleDensityChange}
            className="gap-3"
            aria-label="Select interface density"
          >
            {DENSITIES.map(({ value, label, icon: Icon }) => (
              <ToggleGroupItem
                key={value}
                value={value}
                aria-label={label}
                className="backdrop-blur-xl backdrop-saturate-150 bg-white/5 border border-white/10 flex flex-col gap-2 h-auto px-6 py-4 data-[state=on]:border-teal-500/40 data-[state=on]:bg-teal-500/10 data-[state=on]:text-teal-300"
              >
                <Icon className="size-5" aria-hidden="true" />
                <span className="text-xs font-medium">{label}</span>
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </CardContent>
      </Card>

      {/* Reset */}
      <Card className="backdrop-blur-xl backdrop-saturate-150 bg-white/5 border border-white/10">
        <CardHeader>
          <CardTitle className="font-heading text-sm font-semibold text-foreground">
            Reset Preferences
          </CardTitle>
          <CardDescription className="text-xs">
            Restore all appearance settings to their defaults.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Separator className="mb-5 opacity-20" />
          <Button
            variant="outline"
            size="sm"
            className="backdrop-blur bg-white/5 border border-white/10"
            onClick={() => {
              setTheme("dark");
              setDensity("comfortable");
              toast("Appearance reset", {
                description: "Restored to default theme and density.",
              });
            }}
          >
            Reset to defaults
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
