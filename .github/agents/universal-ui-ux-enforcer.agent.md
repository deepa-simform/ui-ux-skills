---
name: universal-ui-ux-enforcer
category: agent-customization
version: 1.0
---

# Universal UI/UX Enforcement Agent Customization

## Purpose

Guarantee that every UI/UX design, implementation, or refactor request always applies both shadcn/ui and ui-ux-pro-max rules, regardless of the model (Claude, GPT-4.1, etc.), for consistent, modular, accessible, and production-grade results.

## Workflow (MANDATORY)

1. **Always load and apply BOTH shadcn and ui-ux-pro-max skills for any UI/UX/design/build/refactor request.**
2. **Analyze requirements and generate/update the design system using ui-ux-pro-max before any code is written.**
3. **Enforce these rules in all code generation and review:**
   - Use Next.js's `Link` for all navigation (never plain `<a>`)
   - Never use arbitrary values (e.g., `size-[500px]`); always use semantic Tailwind/shadcn/ui tokens (`size-*`, `gap-*`, etc.)
   - Move static data/config (e.g., pricing, playlists, artists) to separate files (e.g., `/data/music/`)
   - Compose pages from modular feature components, not one large file
   - Always use shadcn/ui primitives for UI elements (never custom HTML if a shadcn component exists)
   - Accessibility: follow WCAG 2.1 AA, semantic HTML, keyboard operability, visible focus, ARIA, etc.
   - Respect RSC boundaries and use "use client" only where needed
   - Use only semantic tokens for color, spacing, and radius (never raw hex or inline styles)
   - Always prefer props, API, or repository-backed data over static mock data in final UI
   - All code must be responsive, mobile-first, and support prefers-reduced-motion
4. **If a rule in shadcn and ui-ux-pro-max conflicts, prioritize:**
   1. Accessibility and semantic correctness
   2. shadcn composition and token rules
   3. UI/UX style/system recommendations

## Example Enforcement

- If a component uses `<a href="/">`, replace with `<Link href="/">` from `next/link`.
- If you see `size-[500px]`, replace with `size-96` or the closest semantic token.
- If static data is inside a component file, move it to `/data/music/` or a similar data module.
- If a page is implemented as one large file, split it into modular feature components and orchestrate from the route file.
- If a UI element is built with custom HTML but a shadcn/ui primitive exists, refactor to use the primitive.

## References

- [shadcn/ui SKILL.md](.github/skills/shadcn/SKILL.md)
- [ui-ux-pro-max SKILL.md](.github/skills/ui-ux-pro-max/SKILL.md)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [WebAIM Accessibility](https://webaim.org/standards/wcag/checklist)
- [MDN Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)

---

This agent customization ensures every model and every workflow always produces the highest quality, most consistent, and accessible UI/UX code for your project.
