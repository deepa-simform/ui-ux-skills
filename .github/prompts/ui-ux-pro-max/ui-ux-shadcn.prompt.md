---
name: ui-ux-shadcn-pro-orchestrator
description: >
  Run UI generation in strict sequence so output is both trend-driven and
  shadcn-correct: (1) ui-ux-pro-max for design system and UX decisions,
  then (2) shadcn for implementation constraints and component composition.
  Enforce: no static mock data in final UI, no inline style-based theming,
  and global CSS token updates only in tailwindCssFile.
argument-hint: >
  UI request or target page/component, e.g. "admin dashboard", "landing page",
  "calendar redesign", or current selection.
agent: agent
---

# UI/UX Pro + shadcn Sequential Orchestrator

Use this prompt format for all UI work so the model first decides the design system,
then implements with strict shadcn rules.

## Task Overview

Apply two skills in order on the user request provided as `$ARGS`.
Complete Step 1 fully before starting Step 2.

---

## Step 1 — ui-ux-pro-max (Design First)

Use skill: `/Users/deepa/Documents/ui-ux-skills/.claude/skills/ui-ux-pro-max/SKILL.md`

Required output from Step 1:

1. Product context: type, audience, tone, stack.
2. Selected design direction: style, palette direction, typography, spacing rhythm.
3. UX guardrails: accessibility, responsiveness, motion, hierarchy.
4. Design-system decisions for each requested section/component.

Hard rules in Step 1:

- Choose one coherent visual direction (do not mix incompatible styles).
- Prefer modern trends aligned to product intent, not generic templates.
- Include light and dark mode behavior.
- Define token intent (primary, accent, muted, border, surface) before implementation.

After Step 1, produce a concise "Design Decisions" list that Step 2 must implement.

---

## Step 2 — shadcn (Implementation Enforcement)

Use skill: `/Users/deepa/Documents/ui-ux-skills/.agents/skills/shadcn/SKILL.md`

Implement Step 1 decisions with shadcn/ui rules.

Required implementation constraints:

- Use shadcn components first; do not create custom markup when a shadcn component exists.
- Semantic tokens only (no raw hex in component files).
- `size-*` for equal width/height (never paired `w-* h-*`).
- `gap-*` with flex layouts (never `space-*`).
- `cn()` for conditional class names.
- No inline themed style objects (`style={{ color/background/... }}`) for theming.
- Any reusable token/theme/CSS updates go in global `tailwindCssFile` only.
- Keep route files thin and compose from `src/components/<feature>/`.

Data rules (critical):

- No static mock dashboard data in final production implementation.
- Use one of: props-driven data, server-fetched data, API data, or clearly typed placeholders behind TODO markers only when real data source is unavailable.
- If temporary placeholders are unavoidable, isolate them and label as temporary with clear replacement path.

Calendar + existing UI alignment rules:

- When redesigning calendar/date-picker flows, align calendar, button, input, popover, card, and table surfaces to the same token/radius/spacing system.
- Use shadcn composition for date-pickers (`Popover` + trigger `Button` + `Calendar`).
- Validate keyboard, focus, contrast, and responsive behavior for calendar interactions.

---

## Output Format

For each step, produce:

1. Changed code (full changed sections, not only summaries).
2. Short change log: what changed, what was skipped, and why.

When both steps are complete, provide:

- A one-paragraph summary.
- A final checklist confirmation:
  - UI/UX decisions applied
  - shadcn composition valid
  - no static mock data in final implementation
  - no inline themed styles
  - global CSS updates only in tailwindCssFile
  - accessibility checks completed
