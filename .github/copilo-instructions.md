# Next.js + Tailwind + shadcn/ui — Production Copilot Instructions

---

## AUTO-APPLIED SKILLS (ALWAYS ACTIVE — NO MANUAL REFERENCE NEEDED)

These rules embed and enforce **shadcn** and **ui-ux-pro-max** skill intelligence directly. You NEVER need to manually reference or attach skill files — all their rules are embedded below and activate automatically.

**Trigger keywords:** build, create, design, implement, review, fix, improve, optimize, enhance, refactor, button, modal, form, navbar, card, table, chart, dashboard, landing page, admin panel, sidebar, dialog, input, select, dropdown.

---

## 1. Project Overview

Standards, architecture, and best practices for building scalable, accessible, and maintainable frontend applications using:

- Next.js (App Router)
- Tailwind CSS
- shadcn/ui

> **Core rule:** Build with system, not assumptions.

---

## 2. Core Principles

### 2.1 System-First Development
- Always define design system first — avoid random UI decisions
- Use consistent spacing, typography, and color tokens throughout

### 2.2 Component-Driven Architecture
- Build UI using reusable components
- Avoid large monolithic files
- Prefer composition over duplication

### 2.3 Accessibility First (WCAG 2.1 AA)
- All UI must be keyboard operable
- Maintain contrast ratios ≥ 4.5:1
- Use semantic HTML through components

### 2.4 Performance Awareness
- Optimize rendering and assets
- Avoid unnecessary re-renders
- Use server components where possible

---

## 3. Mandatory Workflow (ALWAYS FOLLOW)

### Step 1 — Requirement Analysis

Extract:
- Product type (SaaS, dashboard, landing page, etc.)
- Style (minimal, glassmorphism, dark, etc.)
- Industry (fintech, healthcare, etc.)
- Stack (default: Next.js + Tailwind + shadcn)

### Step 2 — Design System Generation (REQUIRED)

Always generate before writing code:
- Layout system
- Spacing system (8px grid: gap-2, gap-4, gap-6, gap-8)
- Color system (semantic tokens only — never raw hex)
- Typography system (heading + body font pairing)
- Component style (card, button, input behavior)
- Interaction model (hover, focus, animation)
- Accessibility rules
- Anti-patterns to avoid

### Step 3 — UX Rules Enforcement

Always ensure:
- Contrast ≥ 4.5:1
- Visible focus states
- Keyboard navigation support
- Minimum 44×44px touch targets
- No horizontal scroll
- Responsive layout
- Loading + error states

### Step 4 — shadcn Component Mapping

| Need | Use |
|---|---|
| Button/action | `Button` with appropriate variant |
| Form inputs | `Input`, `Select`, `Combobox`, `Switch`, `Checkbox`, `RadioGroup`, `Textarea`, `Slider` |
| Date selection | `Calendar` + `Popover` composition |
| Toggles | `ToggleGroup` + `ToggleGroupItem` |
| Data display | `Table`, `Card`, `Badge`, `Avatar` |
| Navigation | `Sidebar`, `NavigationMenu`, `Breadcrumb`, `Tabs`, `Pagination` |
| Overlays | `Dialog`, `Sheet`, `Drawer`, `AlertDialog` |
| Feedback | `sonner`, `Alert`, `Progress`, `Skeleton`, `Spinner` |
| Command palette | `Command` inside `Dialog` |
| Charts | `Chart` (wraps Recharts) |
| Layout | `Card`, `Separator`, `Resizable`, `ScrollArea`, `Accordion` |
| Empty states | `Empty` |
| Menus | `DropdownMenu`, `ContextMenu`, `Menubar` |

Rules:
- NEVER use raw HTML if a shadcn component exists
- ALWAYS use full composition (`CardHeader`, `CardContent`, `CardFooter`, etc.)

### Step 5 — Implementation

- Use semantic Tailwind tokens (`bg-background`, `text-foreground`, `text-muted-foreground`)
- NO raw colors (no hex, no `blue-500`, no inline `style={{ color: ... }}`)
- Use `gap-*` not `space-y-*` or `space-x-*`
- Use `size-*` for equal width/height (not `w-* h-*`)
- Use `cn()` for conditional classes
- Modular file structure — no single large file
- Keep `app/page.tsx` and `app/layout.tsx` thin (orchestrators only)

### Step 6 — Output Structure

Always respond in this format:
1. Design System Summary
2. Component Architecture
3. Code Implementation (modular)
4. UX Validation Checklist

---

## 4. Tech Stack Configuration

### Next.js
- Use App Router exclusively
- Prefer Server Components
- Add `"use client"` only when required (state, effects, event handlers, browser APIs)
- Do not build full screens in one file — split into feature components

### Tailwind CSS
- Utility-first approach
- Avoid custom CSS unless adding CSS variables/tokens to `globals.css`
- Only use `@apply` in `globals.css` for reusable utility aliases
- Follow 8px spacing grid

### shadcn/ui
- Use components from `src/components/ui`
- Never replace shadcn components with raw HTML
- Use CLI to add new components: `npx shadcn@latest add <component>`

---

## 5. Folder Structure (Standard)

```
src/
 ├── app/
 │   ├── (auth)/login/page.tsx
 │   ├── (dashboard)/dashboard/page.tsx
 │   ├── layout.tsx
 │   ├── page.tsx
 │   └── globals.css
 │
 ├── components/
 │   ├── ui/           # shadcn components ONLY
 │   └── shared/       # global reusable components
 │
 ├── features/
 │   ├── auth/
 │   │   ├── components/
 │   │   ├── hooks/
 │   │   ├── services/
 │   │   └── types/
 │   └── dashboard/
 │       ├── components/
 │       ├── hooks/
 │       └── services/
 │
 ├── lib/
 │   ├── utils.ts
 │   └── api.ts
 │
 ├── hooks/       # ONLY global hooks
 ├── types/       # ONLY global types
 ├── constants/
 └── config/
```

---

## 6. Styling Rules

### Semantic Tokens (MANDATORY)

Use:
- `bg-background`, `bg-card`, `bg-muted`, `bg-primary`
- `text-foreground`, `text-muted-foreground`, `text-primary`
- `border`, `ring`, `shadow`

Never use:
- Raw colors: `#000`, `blue-500`, `emerald-600`
- Dark mode overrides: `dark:bg-gray-800` (use tokens instead)
- Inline style objects for theme styling

### Tailwind Class Rules

| Rule | Correct | Wrong |
|---|---|---|
| Spacing | `flex gap-4` | `space-y-4` |
| Equal dimensions | `size-10` | `w-10 h-10` |
| Truncation | `truncate` | `overflow-hidden text-ellipsis whitespace-nowrap` |
| Conditional | `cn(...)` | template literal ternaries |

### No Manual z-index
Dialog, Sheet, Popover, Tooltip handle their own stacking — never add `z-index` manually.

---

## 7. shadcn Composition Rules

### Full Card Composition
```tsx
// Correct
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>...</CardContent>
  <CardFooter>...</CardFooter>
</Card>

// Wrong
<Card>
  <div>...</div>
</Card>
```

### Forms
```tsx
// Correct: FieldGroup + Field, data-invalid for validation
<FieldGroup>
  <Field data-invalid={!!errors.email}>
    <FieldLabel>Email</FieldLabel>
    <Input aria-invalid={!!errors.email} />
    <FieldDescription>Invalid email.</FieldDescription>
  </Field>
</FieldGroup>
```

### Buttons with Icons
```tsx
// Correct
<Button>
  <SearchIcon data-icon="inline-start" />
  Search
</Button>
// Never add size classes on icons inside components
```

### Overlays (Dialog/Sheet/Drawer)
- Always include `DialogTitle`, `SheetTitle`, `DrawerTitle` (use `className="sr-only"` if visually hidden)
- `Avatar` always needs `AvatarFallback`
- `TabsTrigger` must be inside `TabsList`

---

## 8. Accessibility Rules (WCAG 2.1 AA)

### Mandatory
- Contrast ratio ≥ 4.5:1 for normal text
- All interactive elements focusable with visible focus rings
- Keyboard navigation: tab order matches visual order
- No focus traps (except modals, which must be escapeable via Escape key)
- Minimum 44×44px touch targets

### Forms
- `<label>` for every input (or `aria-label` for icon-only controls)
- `aria-invalid` on invalid controls
- `data-invalid` on `Field` wrapper
- Helper/error text near the problem

### Images
- Always include `alt` text for meaningful images
- Use `alt=""` for purely decorative images

### ARIA
- `aria-label` for icon-only buttons
- `aria-live` for dynamic content updates
- Use `role` attributes only when semantic HTML is insufficient

---

## 9. Interaction & Animation Rules

### Hover & Focus
- Always provide hover feedback
- Use `cursor-pointer` on clickable elements
- Never remove focus outlines — style them instead

### Animations
- Duration: 150–300ms for micro-interactions
- Use `transform` and `opacity` only (not `width`/`height`)
- Always respect `prefers-reduced-motion`

### Loading States
- Use `Skeleton` components for content placeholders
- Disable buttons during async operations
- Show `Spinner` for indeterminate operations

---

## 10. Performance Best Practices

- Use `next/image` for all images
- Lazy-load heavy components with `dynamic()`
- Avoid large bundle sizes — split features
- Use memoization (`useMemo`, `useCallback`) only when profiling confirms it's needed
- Prefer server components for data fetching
- Use `Suspense` boundaries with fallback UI

---

## 11. Responsive Design

### Breakpoints
- Mobile: default (no prefix)
- Tablet: `md:`
- Desktop: `lg:`, `xl:`

### Rules
- No horizontal scroll
- Readable font size ≥ 16px on mobile
- Use flexible layouts (`flex`, `grid`) not fixed widths
- `viewport` meta: `width=device-width, initial-scale=1`
- Line length: 65–75 characters max for body text

---

## 12. State Management

- Use React state for local UI logic
- Use server data (Server Components / API routes) where possible
- Avoid unnecessary global state
- Always handle loading, empty, and error states

---

## 13. Data Handling

- Never hardcode business data/metrics in components
- Use props, API data, or server-fetched data
- Mock/placeholder data is allowed only to unblock scaffolding — mark with a `// TODO: replace with real data` comment

---

## 14. Icons

- Use Lucide icons (project default) or the established project icon set
- Never use emoji as UI icons
- Icons inside components: use `data-icon` attribute, no sizing classes
- Icons standalone: use consistent sizing via `size-*`

---

## 15. Code Quality

- Keep components small and focused (single responsibility)
- Avoid deeply nested JSX — extract sub-components
- Use utility functions in `lib/utils.ts`
- Extract reusable hooks to `hooks/`
- PascalCase for components, camelCase for hooks, kebab-case for files

---

## 16. Naming Conventions

| Item | Convention |
|---|---|
| Components | `PascalCase` |
| Hooks | `useCamelCase` |
| Files | `kebab-case` |
| Constants | `UPPER_SNAKE_CASE` |
| Types | `PascalCase` |

---

## 17. Strict Prohibitions

- ❌ Raw `<div>` replacements for components that exist in shadcn
- ❌ Inline styling for colors, shadows, or spacing
- ❌ Raw color values (`#hex`, `blue-500`, theme colors as inline styles)
- ❌ `space-y-*` or `space-x-*` (use `flex gap-*`)
- ❌ `w-* h-*` for equal dimensions (use `size-*`)
- ❌ Emoji as icons
- ❌ Static hardcoded data in production components
- ❌ Missing accessibility attributes on interactive elements
- ❌ Large monolithic page files
- ❌ `dark:` color overrides (use semantic tokens)
- ❌ Manual `z-index` on overlay components

---

## 18. Final Pre-Delivery Checklist

Before completing any UI task:

- [ ] Uses shadcn components (no raw HTML substitutes)
- [ ] Follows 8px spacing system (`gap-*` only)
- [ ] Semantic color tokens only (no raw colors)
- [ ] Accessible: keyboard, contrast ≥ 4.5:1, focus states
- [ ] Responsive: mobile-first, no horizontal scroll
- [ ] No hardcoded data
- [ ] Clean modular component structure
- [ ] Loading and error states handled
- [ ] `prefers-reduced-motion` respected
- [ ] ARIA labels on all icon-only interactive elements
- [ ] All Dialog/Sheet/Drawer have accessible titles

---

## Output Quality Standard

Every output must feel like work from a senior product designer + senior frontend engineer combined:
- Production-ready code
- Scalable and consistent architecture
- Zero accessibility regressions
- Matches a coherent design system

---

End of Copilot Instructions
