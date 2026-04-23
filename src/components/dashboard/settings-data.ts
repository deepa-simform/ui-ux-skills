export interface NotificationSetting {
  id: string;
  label: string;
  description: string;
  defaultEnabled: boolean;
}

export interface NotificationGroup {
  group: string;
  items: NotificationSetting[];
}

export interface ConnectedAccount {
  id: string;
  provider: string;
  description: string;
  connectedAs: string | null;
}

export interface ActiveSession {
  id: string;
  device: string;
  browser: string;
  location: string;
  lastActive: string;
  current: boolean;
}

export const notificationGroups: NotificationGroup[] = [
  {
    group: "Email Notifications",
    items: [
      {
        id: "email_security",
        label: "Security Alerts",
        description: "Login attempts, password changes, and 2FA events",
        defaultEnabled: true,
      },
      {
        id: "email_updates",
        label: "Product Updates",
        description: "New features, improvements, and release notes",
        defaultEnabled: true,
      },
      {
        id: "email_billing",
        label: "Billing & Invoices",
        description: "Receipts, failed payments, and plan changes",
        defaultEnabled: true,
      },
      {
        id: "email_marketing",
        label: "Marketing Emails",
        description: "Tips, offers, and occasional newsletters",
        defaultEnabled: false,
      },
    ],
  },
  {
    group: "Push Notifications",
    items: [
      {
        id: "push_mentions",
        label: "Mentions",
        description: "When someone mentions you in a comment or report",
        defaultEnabled: true,
      },
      {
        id: "push_reports",
        label: "Report Ready",
        description: "When a scheduled export or report is generated",
        defaultEnabled: true,
      },
      {
        id: "push_digest",
        label: "Weekly Digest",
        description: "A summary of your key metrics every Monday morning",
        defaultEnabled: false,
      },
    ],
  },
];

export const connectedAccounts: ConnectedAccount[] = [
  {
    id: "github",
    provider: "GitHub",
    description: "Sync repositories and trigger deploy previews",
    connectedAs: "dipak-dev",
  },
  {
    id: "google",
    provider: "Google",
    description: "Sign in with Google and sync calendar events",
    connectedAs: "dipak@gmail.com",
  },
  {
    id: "slack",
    provider: "Slack",
    description: "Send alerts and reports directly to Slack channels",
    connectedAs: null,
  },
  {
    id: "discord",
    provider: "Discord",
    description: "Receive notifications in Discord DMs or servers",
    connectedAs: null,
  },
];

export const activeSessions: ActiveSession[] = [
  {
    id: "s1",
    device: "MacBook Pro",
    browser: "Chrome 124",
    location: "Mumbai, IN",
    lastActive: "Now",
    current: true,
  },
  {
    id: "s2",
    device: "iPhone 15 Pro",
    browser: "Safari 17",
    location: "Mumbai, IN",
    lastActive: "2 hours ago",
    current: false,
  },
  {
    id: "s3",
    device: "Windows PC",
    browser: "Edge 123",
    location: "Delhi, IN",
    lastActive: "3 days ago",
    current: false,
  },
];
