"use client";

import * as React from "react";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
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
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

interface PasswordErrors {
  currentPassword?: string;
  newPassword?: string;
  confirmPassword?: string;
}

function validatePasswordStrength(password: string): string | undefined {
  if (password.length < 8)
    return "Password must be at least 8 characters long.";
  if (!/[A-Z]/.test(password)) return "Include at least one uppercase letter.";
  if (!/[0-9]/.test(password)) return "Include at least one number.";
  return undefined;
}

export function SettingsPassword() {
  const [currentPassword, setCurrentPassword] = React.useState("");
  const [newPassword, setNewPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [showCurrent, setShowCurrent] = React.useState(false);
  const [showNew, setShowNew] = React.useState(false);
  const [errors, setErrors] = React.useState<PasswordErrors>({});

  function validate(): boolean {
    const errs: PasswordErrors = {};

    if (!currentPassword.trim())
      errs.currentPassword = "Current password is required.";

    const strengthError = validatePasswordStrength(newPassword);
    if (!newPassword.trim()) {
      errs.newPassword = "New password is required.";
    } else if (strengthError) {
      errs.newPassword = strengthError;
    } else if (newPassword === currentPassword) {
      errs.newPassword = "New password must differ from your current password.";
    }

    if (!confirmPassword.trim()) {
      errs.confirmPassword = "Please confirm your new password.";
    } else if (newPassword !== confirmPassword) {
      errs.confirmPassword = "Passwords do not match.";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setErrors({});
    toast.success("Password updated", {
      description: "Your password has been changed successfully.",
    });
  }

  return (
    <Card className="backdrop-blur-xl backdrop-saturate-150 bg-white/5 border border-white/10">
      <CardHeader>
        <CardTitle className="font-heading text-sm font-semibold text-foreground">
          Change Password
        </CardTitle>
        <CardDescription className="text-xs">
          Use a strong password with at least 8 characters, one uppercase
          letter, and one number.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} noValidate>
          <FieldGroup className="gap-5">
            {/* Current password */}
            <Field data-invalid={errors.currentPassword ? "true" : undefined}>
              <FieldLabel htmlFor="currentPassword">
                Current Password
              </FieldLabel>
              <div className="relative">
                <Input
                  id="currentPassword"
                  type={showCurrent ? "text" : "password"}
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Enter current password"
                  className="analytics-input pr-10"
                  aria-invalid={!!errors.currentPassword}
                  autoComplete="current-password"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-1 top-1/2 -translate-y-1/2 size-7 text-muted-foreground hover:text-foreground"
                  onClick={() => setShowCurrent((v) => !v)}
                  aria-label={showCurrent ? "Hide password" : "Show password"}
                >
                  {showCurrent ? (
                    <EyeOff className="size-3.5" aria-hidden="true" />
                  ) : (
                    <Eye className="size-3.5" aria-hidden="true" />
                  )}
                </Button>
              </div>
              {errors.currentPassword && (
                <FieldError>{errors.currentPassword}</FieldError>
              )}
            </Field>

            {/* New password */}
            <Field data-invalid={errors.newPassword ? "true" : undefined}>
              <FieldLabel htmlFor="newPassword">New Password</FieldLabel>
              <div className="relative">
                <Input
                  id="newPassword"
                  type={showNew ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Create a strong password"
                  className="analytics-input pr-10"
                  aria-invalid={!!errors.newPassword}
                  autoComplete="new-password"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-1 top-1/2 -translate-y-1/2 size-7 text-muted-foreground hover:text-foreground"
                  onClick={() => setShowNew((v) => !v)}
                  aria-label={showNew ? "Hide password" : "Show password"}
                >
                  {showNew ? (
                    <EyeOff className="size-3.5" aria-hidden="true" />
                  ) : (
                    <Eye className="size-3.5" aria-hidden="true" />
                  )}
                </Button>
              </div>
              {errors.newPassword && (
                <FieldError>{errors.newPassword}</FieldError>
              )}
            </Field>

            {/* Confirm new password */}
            <Field data-invalid={errors.confirmPassword ? "true" : undefined}>
              <FieldLabel htmlFor="confirmPassword">
                Confirm New Password
              </FieldLabel>
              <Input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter new password"
                className="analytics-input"
                aria-invalid={!!errors.confirmPassword}
                autoComplete="new-password"
              />
              {errors.confirmPassword && (
                <FieldError>{errors.confirmPassword}</FieldError>
              )}
            </Field>
          </FieldGroup>

          <div className="flex justify-end mt-6">
            <Button type="submit" size="sm">
              Update password
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
