"use client";

import * as React from "react";
import { toast } from "sonner";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

interface ProfileErrors {
  displayName?: string;
  email?: string;
}

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function SettingsProfile() {
  const [displayName, setDisplayName] = React.useState("Admin User");
  const [email, setEmail] = React.useState("admin@nexus.ai");
  const [bio, setBio] = React.useState("");
  const [errors, setErrors] = React.useState<ProfileErrors>({});

  function validate(): boolean {
    const errs: ProfileErrors = {};
    if (!displayName.trim()) errs.displayName = "Display name is required.";
    if (!email.trim()) {
      errs.email = "Email address is required.";
    } else if (!isValidEmail(email)) {
      errs.email = "Enter a valid email address.";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    toast.success("Profile updated", {
      description: "Your profile changes have been saved.",
    });
  }

  return (
    <div className="flex flex-col gap-5 max-w-2xl">
      <Card className="analytics-glass-card">
        <CardHeader>
          <CardTitle className="font-heading text-sm font-semibold text-foreground">
            Profile Information
          </CardTitle>
          <CardDescription className="text-xs">
            Update your display name, email, and public bio.
          </CardDescription>
        </CardHeader>

        <CardContent>
          {/* Avatar row */}
          <div className="flex items-center gap-4 mb-6">
            <Avatar className="size-16">
              <AvatarFallback className="bg-teal-500/20 text-teal-300 text-lg font-semibold">
                {getInitials(displayName || "AU")}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col gap-1.5">
              <Button
                variant="outline"
                size="sm"
                type="button"
                className="analytics-input w-fit"
              >
                Upload photo
              </Button>
              <span className="text-xs text-muted-foreground">
                JPG, GIF or PNG · Max 2 MB
              </span>
            </div>
          </div>

          <Separator className="mb-6 opacity-20" />

          <form onSubmit={handleSave} noValidate>
            <FieldGroup className="gap-5">
              <Field data-invalid={errors.displayName ? "true" : undefined}>
                <FieldLabel htmlFor="displayName">Display Name</FieldLabel>
                <Input
                  id="displayName"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Your full name"
                  className="analytics-input"
                  aria-invalid={!!errors.displayName}
                />
                {errors.displayName && (
                  <FieldError>{errors.displayName}</FieldError>
                )}
              </Field>

              <Field data-invalid={errors.email ? "true" : undefined}>
                <FieldLabel htmlFor="profile-email">Email Address</FieldLabel>
                <Input
                  id="profile-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="analytics-input"
                  aria-invalid={!!errors.email}
                />
                {errors.email && <FieldError>{errors.email}</FieldError>}
              </Field>

              <Field>
                <FieldLabel htmlFor="bio">Bio</FieldLabel>
                <Textarea
                  id="bio"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Tell your team a bit about yourself…"
                  className="analytics-input resize-none"
                  rows={3}
                  maxLength={200}
                />
                <FieldDescription>
                  {bio.length}/200 characters · Shown on your public profile.
                </FieldDescription>
              </Field>
            </FieldGroup>

            <div className="flex justify-end mt-6">
              <Button type="submit" size="sm">
                Save changes
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
