"use client";

import * as React from "react";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const LANGUAGES = [
  { value: "en", label: "English" },
  { value: "es", label: "Spanish" },
  { value: "fr", label: "French" },
  { value: "de", label: "German" },
  { value: "ja", label: "Japanese" },
  { value: "pt", label: "Portuguese" },
] as const;

const TIMEZONES = [
  { value: "UTC", label: "UTC (Coordinated Universal Time)" },
  { value: "America/New_York", label: "Eastern Time — US & Canada" },
  { value: "America/Chicago", label: "Central Time — US & Canada" },
  { value: "America/Denver", label: "Mountain Time — US & Canada" },
  { value: "America/Los_Angeles", label: "Pacific Time — US & Canada" },
  { value: "Asia/Kolkata", label: "India Standard Time (IST)" },
  { value: "Europe/London", label: "Greenwich Mean Time (GMT)" },
  { value: "Europe/Paris", label: "Central European Time (CET)" },
] as const;

const DATE_FORMATS = [
  { value: "MM/DD/YYYY", label: "MM/DD/YYYY — e.g. 04/22/2026" },
  { value: "DD/MM/YYYY", label: "DD/MM/YYYY — e.g. 22/04/2026" },
  { value: "YYYY-MM-DD", label: "YYYY-MM-DD — e.g. 2026-04-22" },
] as const;

export function SettingsAccount() {
  const [language, setLanguage] = React.useState("en");
  const [timezone, setTimezone] = React.useState("Asia/Kolkata");
  const [dateFormat, setDateFormat] = React.useState("MM/DD/YYYY");

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    toast.success("Preferences saved", {
      description: "Your account preferences have been updated.",
    });
  }

  return (
    <div className="flex flex-col gap-5 max-w-2xl">
      {/* Preferences card */}
      <Card className="backdrop-blur-xl backdrop-saturate-150 bg-white/5 border border-white/10">
        <CardHeader>
          <CardTitle className="font-heading text-sm font-semibold text-foreground">
            Account Preferences
          </CardTitle>
          <CardDescription className="text-xs">
            Set your language, timezone, and date display format.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSave} noValidate>
            <FieldGroup className="gap-5">
              <Field>
                <FieldLabel htmlFor="language\">Language</FieldLabel>
                <Select value={language} onValueChange={setLanguage}>
                  <SelectTrigger
                    id="language"
                    className="backdrop-blur bg-white/5 border border-white/10 w-full"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {LANGUAGES.map((l) => (
                        <SelectItem key={l.value} value={l.value}>
                          {l.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>

              <Field>
                <FieldLabel htmlFor="timezone">Timezone</FieldLabel>
                <Select value={timezone} onValueChange={setTimezone}>
                  <SelectTrigger
                    id="timezone"
                    className="backdrop-blur bg-white/5 border border-white/10 w-full"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {TIMEZONES.map((tz) => (
                        <SelectItem key={tz.value} value={tz.value}>
                          {tz.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>

              <Field>
                <FieldLabel htmlFor="dateFormat">Date Format</FieldLabel>
                <Select value={dateFormat} onValueChange={setDateFormat}>
                  <SelectTrigger
                    id="dateFormat"
                    className="backdrop-blur bg-white/5 border border-white/10 w-full"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {DATE_FORMATS.map((df) => (
                        <SelectItem key={df.value} value={df.value}>
                          {df.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>
            </FieldGroup>

            <div className="flex justify-end mt-6">
              <Button type="submit" size="sm">
                Save preferences
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Danger zone */}
      <Card className="backdrop-blur-xl backdrop-saturate-150 bg-white/5 border border-destructive/30">
        <CardHeader>
          <CardTitle className="font-heading text-sm font-semibold text-destructive">
            Danger Zone
          </CardTitle>
          <CardDescription className="text-xs">
            Irreversible actions — proceed with caution.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <Separator className="mb-5 opacity-20" />
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-1">
              <span className="text-sm font-medium text-foreground">
                Delete Account
              </span>
              <span className="text-xs text-muted-foreground">
                Permanently delete your account and all associated data. This
                action cannot be undone.
              </span>
            </div>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" size="sm" className="shrink-0">
                  Delete account
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete your account?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will permanently delete your account, all workspaces,
                    analytics data, and billing history. There is no way to
                    recover this data.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                    onClick={() =>
                      toast.error("Account deletion requested", {
                        description:
                          "A confirmation email has been sent to your address.",
                      })
                    }
                  >
                    Yes, delete my account
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
