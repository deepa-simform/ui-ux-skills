---
name: shadcn
description: "Combined UI/UX design intelligence + shadcn/ui implementation enforcer for ANY web UI task. Use when building/creating/designing/implementing/reviewing/fixing/improving/optimizing/enhancing/refactoring pages, dashboards, admin panels, landing pages, forms, charts, cards, tables, sidebars, dialogs, inputs, selects, dropdowns, navbars, modals, or buttons. Enforces shadcn-first composition, semantic tokens only (no raw hex/themed inline styles), size-* over w-* h-*, gap-* over space-*, accessibility rules, Next.js modular architecture, and global CSS variable placement in tailwindCssFile."
user-invocable: false
allowed-tools: Bash(npx shadcn@latest *), Bash(pnpm dlx shadcn@latest *), Bash(bunx --bun shadcn@latest *)
---

# shadcn/ui

A framework for building ui, components and design systems. Components are added as source code to the user's project via the CLI.

This skill is the default UI implementation guardrail. Use it for every visual task unless the request is explicitly non-UI.

## Mandatory Companion Skill

When this skill is active, also apply UI/UX rules from `ui-ux-pro-max` at `/Users/deepa/Documents/ui-ux-skills/.claude/skills/ui-ux-pro-max/SKILL.md`.

Priority order when rules overlap:

1. Accessibility and semantic correctness
2. shadcn composition and token rules
3. UI/UX style/system recommendations

If a design choice conflicts with shadcn correctness, keep shadcn correctness and choose the closest design alternative.

## Always-Use Triggers

Auto-apply this skill for requests containing any of these intents/keywords:

- Intents: build, create, design, implement, review, fix, improve, optimize, enhance, refactor
- UI keywords: button, modal, form, navbar, card, table, chart, dashboard, landing page, admin panel, SaaS, sidebar, dialog, input, select, dropdown, calendar, date picker, calender

> **IMPORTANT:** Run all CLI commands using the project's package runner: `npx shadcn@latest`, `pnpm dlx shadcn@latest`, or `bunx --bun shadcn@latest` — based on the project's `packageManager`. Examples below use `npx shadcn@latest` but substitute the correct runner for the project.

## Current Project Context

```json
!`npx shadcn@latest info --json`
```

The JSON above contains the project config and installed components. Use `npx shadcn@latest docs <component>` to get documentation and example URLs for any component.

## Principles

1. **Use existing components first.** Use `npx shadcn@latest search` to check registries before writing custom UI. Check community registries too.
2. **Compose, don't reinvent.** Settings page = Tabs + Card + form controls. Dashboard = Sidebar + Card + Chart + Table.
3. **Use built-in variants before custom styles.** `variant="outline"`, `size="sm"`, etc.
4. **Use semantic colors.** `bg-primary`, `text-muted-foreground` — never raw values like `bg-blue-500`.
5. **Token-first styling only.** Put reusable CSS variables/tokens in the configured global stylesheet (`tailwindCssFile`) and consume them through semantic classes.
6. **Follow framework architecture.** In Next.js App Router, keep `app/*` files thin and compose pages from feature components.
7. **Always use shadcn components — no custom HTML replacements.** Every standard UI structure must use the corresponding shadcn primitive:
   - Navigation/sidebar → `Sidebar`, `SidebarProvider`, `SidebarMenu`, `SidebarMenuButton`
   /* Lines omitted for brevity */
   - Never substitute with plain `<aside>`, `<nav>`, `<ul>`, `<table>`, `<dialog>`, or other raw HTML when a shadcn component exists.

## Critical Rules

These rules are **always enforced**. Each links to a file with Incorrect/Correct code pairs.

### Styling & Tailwind → [styling.md](./rules/styling.md)

- **`className` for layout, not styling.** Never override component colors or typography.
- **No `space-x-*` or `space-y-*`.** Use `flex` with `gap-*`. For vertical stacks, `flex flex-col gap-*`.
- **Use `size-*` when width and height are equal.** `size-10` not `w-10 h-10`.
- **Use `truncate` shorthand.** Not `overflow-hidden text-ellipsis whitespace-nowrap`.
- **No manual `dark:` color overrides.** Use semantic tokens (`bg-background`, `text-muted-foreground`).
- **Use `cn()` for conditional classes.** Don't write manual template literal ternaries.
- **No manual `z-index` on overlay components.** Dialog, Sheet, Popover, etc. handle their own stacking.
- **No inline style objects for theme styling.** Do not set colors/gradients/shadows via `style={{ ... }}` when the value can live in tokens/utilities.
- **Prefer Tailwind classes in components over custom CSS.** Write styles as Tailwind utility classes directly on JSX elements. Only add CSS to `tailwindCssFile` (`src/app/globals.css`) for CSS custom properties/variables, global theme tokens, or reusable utility aliases — and always use `@apply` for those utility aliases rather than raw CSS declarations. Never add one-off, component-scoped CSS rules to the global file.
- **Equal-size elements always use `size-*`.** Includes icons, avatars, badges, status dots, and decorative circles.

### Data & Content Rules (MANDATORY)

- **No static mock data in final UI implementations.** Prefer props, server/API data, or repository-backed sources.
- **Temporary placeholder data is allowed only when required to unblock UI scaffolding** and must be clearly marked with a replacement path.
- **Do not hardcode business metrics in production-facing components** unless explicitly requested by the user.

### Next.js + React Architecture (MANDATORY)

- **Do not build full screens in one file by default.** Split into reusable feature components and compose from the route file.
- **Keep route files thin.** `app/page.tsx` and `app/layout.tsx` should orchestrate structure, not contain large UI implementations.
- **Use the existing project structure.** Place feature UI under `src/components/<feature>/` and keep shared primitives in `src/components/ui/`.
- **Respect RSC boundaries.** Add `"use client"` only to files that require state, effects, event handlers, or browser APIs.
- **Prefer pure component patterns.** Move static config/data arrays and helper renderers outside component bodies.
- **React correctness rules.** Use immutable props (`Readonly<Props>` where applicable), stable keys, semantic HTML, and accessible labels/titles.

### Forms & Inputs → [forms.md](./rules/forms.md)

- **Forms use `FieldGroup` + `Field`.** Never use raw `div` with `space-y-*` or `grid gap-*` for form layout.
- **`InputGroup` uses `InputGroupInput`/`InputGroupTextarea`.** Never raw `Input`/`Textarea` inside `InputGroup`.
- **Buttons inside inputs use `InputGroup` + `InputGroupAddon`.**
- **Option sets (2–7 choices) use `ToggleGroup`.** Don't loop `Button` with manual active state.
- **`FieldSet` + `FieldLegend` for grouping related checkboxes/radios.** Don't use a `div` with a heading.
- **Field validation uses `data-invalid` + `aria-invalid`.** `data-invalid` on `Field`, `aria-invalid` on the control. For disabled: `data-disabled` on `Field`, `disabled` on the control.

### Component Structure → [composition.md](./rules/composition.md)

- **Items always inside their Group.** `SelectItem` → `SelectGroup`. `DropdownMenuItem` → `DropdownMenuGroup`. `CommandItem` → `CommandGroup`.
- **Use `asChild` (radix) or `render` (base) for custom triggers.** Check `base` field from `npx shadcn@latest info`. → [base-vs-radix.md](./rules/base-vs-radix.md)
- **Dialog, Sheet, and Drawer always need a Title.** `DialogTitle`, `SheetTitle`, `DrawerTitle` required for accessibility. Use `className="sr-only"` if visually hidden.
- **Use full Card composition.** `CardHeader`/`CardTitle`/`CardDescription`/`CardContent`/`CardFooter`. Don't dump everything in `CardContent`.
- **Button has no `isPending`/`isLoading`.** Compose with `Spinner` + `data-icon` + `disabled`.
- **`TabsTrigger` must be inside `TabsList`.** Never render triggers directly in `Tabs`.
- **`Avatar` always needs `AvatarFallback`.** For when the image fails to load.

### Use Components, Not Custom Markup → [composition.md](./rules/composition.md)

- **Use existing components before custom markup.** Check if a component exists before writing a styled `div`.
- **Callouts use `Alert`.** Don't build custom styled divs.
- **Empty states use `Empty`.** Don't build custom empty state markup.
- **Toast via `sonner`.** Use `toast()` from `sonner`.
- **Use `Separator`** instead of `<hr>` or `<div className="border-t">`.
- **Use `Skeleton`** for loading placeholders. No custom `animate-pulse` divs.
- **Use `Badge`** instead of custom styled spans.

### Icons → [icons.md](./rules/icons.md)

- **Icons in `Button` use `data-icon`.** `data-icon="inline-start"` or `data-icon="inline-end"` on the icon.
- **No sizing classes on icons inside components.** Components handle icon sizing via CSS. No `size-4` or `w-4 h-4`.
- **Pass icons as objects, not string keys.** `icon={CheckIcon}`, not a string lookup.

### CLI

- **Never decode or fetch preset codes manually.** Pass them directly to `npx shadcn@latest apply --preset <code>` for existing projects, or `npx shadcn@latest init --preset <code>` when initializing.

## Key Patterns

These are the most common patterns that differentiate correct shadcn/ui code. For edge cases, see the linked rule files above.

```tsx
// Form layout: FieldGroup + Field, not div + Label.
<FieldGroup>
  <Field>
    /* ... */
  </Field>
</FieldGroup>

// Validation: data-invalid on Field, aria-invalid on the control.
<Field data-invalid>
  <FieldLabel>Email</FieldLabel>
  {/* ... */}
  <FieldDescription>Invalid email.</FieldDescription>
</Field>

// Icons in buttons: data-icon, no sizing classes.
<Button>
  <SearchIcon data-icon="inline-start" />
  Search
</Button>

// Spacing: gap-*, not space-y-*.
<div className="flex flex-col gap-4">  // correct
<div className="space-y-4">           // wrong

// Equal dimensions: size-*, not w-* h-*.
<Avatar className="size-10">   // correct
<Avatar className="w-10 h-10"> // wrong

// Status colors: Badge variants or semantic tokens, not raw colors.
<Badge variant="secondary">+20.1%</Badge>    // correct
<span className="text-emerald-600">+20.1%</span> // wrong
```

## Component Selection

| Need                       | Use                                                                                                 |
| -------------------------- | --------------------------------------------------------------------------------------------------- |
| Button/action              | `Button` with appropriate variant                                                                   |
| Form inputs                | `Input`, `Select`, `Combobox`, `Switch`, `Checkbox`, `RadioGroup`, `Textarea`, `InputOTP`, `Slider` |
| Date selection             | `Calendar` (and date-picker composition using `Popover` + `Button` + `Calendar`)                    |
| Toggle between 2–5 options | `ToggleGroup` + `ToggleGroupItem`                                                                   |
| Data display               | `Table`, `Card`, `Badge`, `Avatar`                                                                  |
| Navigation                 | `Sidebar`, `NavigationMenu`, `Breadcrumb`, `Tabs`, `Pagination`                                     |
| Overlays                   | `Dialog` (modal), `Sheet` (side panel), `Drawer` (bottom sheet), `AlertDialog` (confirmation)       |
| Feedback                   | `sonner` (toast), `Alert`, `Progress`, `Skeleton`, `Spinner`                                        |
| Command palette            | `Command` inside `Dialog`                                                                           |
| Charts                     | `Chart` (wraps Recharts)                                                                            |
| Layout                     | `Card`, `Separator`, `Resizable`, `ScrollArea`, `Accordion`, `Collapsible`                          |
| Empty states               | `Empty`                                                                                             |
| Menus                      | `DropdownMenu`, `ContextMenu`, `Menubar`                                                            |
