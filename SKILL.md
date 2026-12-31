---
name: mantine-skill
description: >-
  Design, implement, and review Mantine web consoles, dashboards, settings pages,
  and admin UIs with consistent layout, interaction patterns, theme tokens, and
  browser visual verification. Use whenever building or modifying Mantine React
  components, themes, modals, forms, or conducting UI/UX reviews.
---

# Mantine Console Design & Implementation Skill

Use this skill to keep Mantine frontends visually consistent, accessible, and free of recurring layout or styling bugs.

## Reference & Template Map

Load only what the current task needs:
- Full design, layout, interaction, motion, and a11y rules: [design-rules.md](./references/design-rules.md)
- Optional dark glassmorphism theme (Catppuccin Mocha): [theme-catppuccin.md](./references/theme-catppuccin.md)
- Starter Mantine theme & soft `light` variant resolver: [theme.ts](./templates/theme.ts)
- Base surface, sticky chrome, modal, and reduced-motion CSS: [tokens.css](./templates/tokens.css)
- Verified composite component skeletons (`AppModal`, `CardGrid`, `ActionBar`, `PresetNumber`, states): [patterns.tsx](./templates/patterns.tsx)

## Workflow

1. **Check official Mantine docs first**
   - Read `https://mantine.dev/llms.txt`, then open only the specific component or hook doc you need (`llms-full.txt` only if still unclear).
   - Verify prop names, default behavior, keyboard/focus semantics, and theme APIs against the project's installed `@mantine/core` version in `package.json`.
   - Prefer official Mantine components, hooks, and `createTheme` `defaultProps` over custom wrappers or ad-hoc CSS.

2. **Outline structure before coding new pages or major refactors**
   - Before writing a full page, briefly state (5–8 lines): page sections, responsive grid columns, which standard patterns are reused, and each action button's semantic variant tier.
   - Check the project's own `docs/design.md` (if present) for brand colors, navigation, and domain overrides.

3. **Build from verified tokens & skeletons**
   - Centralize colors, radii, and component defaults in `theme.ts` and `tokens.css` (see `./templates/`).
   - Reuse composite patterns (`AppModal`, `CardGrid`, `ActionBar`, `PresetNumber`) instead of re-implementing sticky headers, anchored modals, or inline preset inputs from scratch.

4. **Run visual & static self-check before handoff**
   - Run the project's typecheck and build (e.g., `tsc --noEmit && vite build`).
   - Open the rendered app in a browser and inspect both **desktop (~1280px)** and **mobile (~390px)** viewports.
   - Verify interactive states: modal open/close (no empty-shell flash or height jump), disabled controls, validation errors, sticky headers/tabs on scroll, and zero console errors.
   - Fix obvious alignment, wrapping, contrast, or overflow issues before asking the user to review.

## Hard Rules & Anti-Patterns

- **No hardcoded colors in pages**: Do not write raw hex/rgba color values inside page components. Use Mantine semantic colors or CSS variables from `theme.ts` / `tokens.css`.
- **Natural-height card grids**: Multi-card `SimpleGrid` layouts must use `align-items: start` (`CardGrid`). Do not force equal row heights with spacers or per-page CSS hacks.
- **Single-layer modals only**: Never nest modals. Use vertically centered modals for short fixed confirmations, and top-anchored (`10vh` desktop / `4vh` mobile) internally scrolling modals for dynamic-height forms. Preserve content during exit transition (`AppModal`).
- **Four-tier button semantics**:
  - `filled` (primary): page/modal primary action or a required prerequisite next step.
  - `light` (primary): gentle CTA across multiple peer cards (never fill every card with `filled`).
  - `light` + `color="red"`: destructive entry buttons (only the final confirmation button uses `filled` red).
  - `subtle` + linear icon: secondary/view/low-frequency actions. Keep disabled `subtle` buttons transparent with dimmed text—never a harsh gray box.
- **Card footer placement**: Destructive action pinned **left** (isolated); normal and primary/most-frequent actions grouped **right** with the primary action rightmost. Omit the footer and divider when there are no actions.
- **Status-driven guidance boundaries**: Highlight only missing prerequisites, never optional preferences. When empty or blocked due to a missing prerequisite, provide a clear bordered/tinted jump button with an arrow icon (never a borderless `subtle` text link).
- **No unnecessary disclosure triangles**: Display concise key-value details directly instead of hiding them behind `<details>` triangles. Use an in-place toggle button with a rotating chevron only for genuinely long lists.
- **Form & numeric stability**: Use `align-items: start` on multi-column form grids so field errors do not pull sibling columns out of alignment. Use `font-variant-numeric: tabular-nums` for live/statistical numbers. Keep `Select` `checkIconPosition="right"`.
- **Copy & punctuation**: Never join UI labels with middle dots (`·`). Use separate columns, spacing, or a leading linear icon. Ranges use dashes (`–`), transitions use arrows (`→`).
- **Motion & accessibility**: Honor `prefers-reduced-motion: reduce`. Never add backdrop blur to scrolling cards (fixed chrome only). Never poll or trigger backend calls just to animate. Every interactive control needs keyboard access, visible focus outline, and a readable accessible name; never convey status by color alone.

## Feedback Loop

When a user review catches a repeatable layout, styling, or Mantine version bug, fix the project and distill the root cause into one concise rule in `SKILL.md` or an update in `templates/` so it does not recur.
