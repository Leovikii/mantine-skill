---
name: mantine-skill
version: 0.1.0-dev.4
description: >-
  Design, implement, and audit Mantine-based UIs (WebUI and desktop/WebView GUIs
  such as Electron, Tauri, or Wails) with consistent layout, interaction patterns,
  theme tokens, and browser visual verification. Use whenever creating, modifying,
  or reviewing Mantine React interfaces.
---

# Mantine UI Skill (`0.1.0-dev.4`)

Design, build, and audit Mantine consoles, dashboards, settings panels, and desktop/WebView GUIs with consistent layout, tokens, and visual verification.

## Preflight Scope Check

1. **Require Mantine**: Check `package.json` for `@mantine/core` (unless the user is explicitly scaffolding a new Mantine project or migrating to Mantine).
2. **Unsupported stacks**: If the repo uses another UI library (e.g., Ant Design, MUI, shadcn/ui, Chakra, Element Plus) and is not migrating to Mantine, **stop and tell the user `mantine-skill` does not support that stack**. Only discuss framework-agnostic UX principles if the user explicitly asks.
3. **Target environments**: Applies to both browser **WebUIs** and **Mantine desktop/WebView GUIs** (Electron, Tauri, Wails). For desktop GUIs without a browser address bar, skip URL-tab sync and keep top-bar clearance for native window controls.

## Reference & Template Map

Load only what the current task needs:
- Full design, layout, interaction, motion, and a11y rules: [design-rules.md](./references/design-rules.md)
- Optional dark glassmorphism theme (Catppuccin Mocha): [theme-catppuccin.md](./references/theme-catppuccin.md)
- Starter Mantine theme & soft `light` variant resolver: [theme.ts](./templates/theme.ts)
- Base surface, sticky chrome, modal, and reduced-motion CSS: [tokens.css](./templates/tokens.css)
- Verified composite component skeletons (`AppModal`, `CardGrid`, `ActionBar`, `PresetNumber`, states): [patterns.tsx](./templates/patterns.tsx)

## Mode 1: Design & Build

1. **Check official Mantine docs first**
   - Read `https://mantine.dev/llms.txt`, then open only the specific component or hook doc you need (`llms-full.txt` only if still unclear).
   - Verify prop names, default behavior, keyboard/focus semantics, and theme APIs against the project's installed `@mantine/core` version in `package.json`.
   - Prefer official Mantine components, hooks, and `createTheme` `defaultProps` over custom wrappers or ad-hoc CSS.

2. **Outline structure before coding new pages or major refactors**
   - Briefly state (5–8 lines): page sections, responsive grid columns, reused standard patterns, and each action button's semantic variant tier.
   - Check the project's own `docs/design.md` (if present) for brand colors, navigation, and domain overrides.

3. **Build from verified tokens & skeletons**
   - Centralize colors, radii, and component defaults in `theme.ts` and `tokens.css` (see `./templates/`).
   - Reuse composite patterns (`AppModal`, `CardGrid`, `ActionBar`, `PresetNumber`) instead of re-implementing sticky headers, anchored modals, or inline preset inputs from scratch.

4. **Run visual & static self-check before handoff**
   - Run the project's typecheck and build (e.g., `tsc --noEmit && vite build`).
   - Open the rendered UI in a browser/WebView and inspect screenshots at both **desktop (~1280px)** and **mobile (375px)** viewports.
   - Check mobile (375px) specifically for wrapping rhythm, column alignment, isolated destructive card footers, touch spacing, and absence of floating gaps or 3-line staircase headers.
   - Verify interactive states: modal open/close (no empty-shell flash or height jump), disabled controls, validation errors, sticky headers/tabs on scroll, and zero console errors.
   - Fix obvious alignment, wrapping, contrast, or overflow issues before asking the user to review.

## Mode 2: Audit Existing Project

Use when asked to review, audit, or propose UI improvements for an existing Mantine project (read-only unless the user asks to apply fixes):

1. **Inspect codebase**: Read `package.json` (`@mantine/core` version), theme/CSS setup, shared UI components, and target pages.
2. **Check live rendering** (when a dev server is available): Inspect desktop and narrow viewports plus key modal/form/disabled states.
3. **Evaluate against rules**: Flag hardcoded colors, equal-height card hacks, nested or jumping modals, broken button semantic tiers, missing empty/loading/error states, alignment/overflow glitches, and a11y/reduced-motion gaps.
4. **Deliver a ranked optimization plan**: Group findings by priority (`P0` broken/a11y/layout bugs → `P1` consistency & interaction → `P2` polish), citing exact file paths and concrete Mantine-native fixes.

## Hard Rules & Anti-Patterns

- **No hardcoded colors in pages**: Do not write raw hex/rgba color values inside page components. Use Mantine semantic colors or CSS variables from `theme.ts` / `tokens.css`.
- **Natural-height multi-column grids**: Every multi-column card or detail grid (`SimpleGrid`, CSS Grid) must use `align-items: start` (`CardGrid`). Do not force equal row heights or let a tall card stretch a sparse sibling into an empty void.
- **Clear visual grouping**: Never float a bare section heading + loose cards right above unheaded cards with the same spacing. Wrap distinct tile groups inside a full-width `Paper` container card (title left, jump action right, recessed inner tiles) so top-level sections have clear boundaries.
- **Tab-scoped controls & sparse tabs**: Never place a single-tab service switch in the module-level top header; render it as a top row card inside that tab. Avoid dedicating a whole tab to 1–2 toggles—merge related sparse panels into a balanced 2-column layout (e.g., main card left + stacked compact cards right) sharing one bottom `ActionBar`.
- **Single-layer modals only**: Never nest modals. Use vertically centered modals for short fixed confirmations, and top-anchored (`10vh` desktop / `4vh` mobile) internally scrolling modals for dynamic-height forms. Preserve content during exit transition (`AppModal`).
- **Four-tier button semantics**:
  - `filled` (primary): strictly for final commits/confirmations (`Apply`, `Confirm`, `Move here`) or a **single** blocking prerequisite CTA—never for page/section entry buttons (`+ New ...`) or repeated across peer cards, and never two `filled` buttons side-by-side.
  - `light` (primary): entry CTAs (`+ New ...`), multi-card primary actions (`Open`, `Deploy`), and active selection primary action.
  - `default`: secondary toolbar actions (`Copy`, `Cancel`, `Reset`, secondary `+ New ...`).
  - `subtle` + linear icon (three states inside cards/popovers): neutral gray (`dark.1`) for routine actions (`Edit`, `Inspect`), explicit `color="accent"` for active/enabled stateful toggles, and `color="red"` (borderless red text + icon, soft red hover) for destructive card entries—reserve `filled` red strictly for the final modal confirmation button. Keep disabled `subtle` buttons transparent with dimmed text.
- **Card footer placement & responsive wrapping**: Pin the destructive action **left** (isolated) and wrap all routine/primary actions in one inner flex group (`justify-content: flex-start` for clean internal wrapping) with the primary action rightmost; omit empty footers. Set the outer footer to `justify-content: space-between; flex-wrap: wrap-reverse`—no hardcoded breakpoint needed: desktop and 2-button cards stay single-row (destructive left, routine right), while narrow multi-button cards automatically place the routine group cleanly on top and isolate the destructive button on the bottom-left row without mid-row voids. Keep card headers with title + subtitle + metric to at most **2 clean rows** on mobile (title row, then subtitle left + metric right).
- **Status-driven guidance boundaries**: Highlight only missing prerequisites, never optional preferences. When empty or blocked due to a missing prerequisite, provide a clear bordered/tinted jump button with an arrow icon (never a borderless `subtle` text link).
- **No disclosure triangles**: Display concise key-value details directly instead of hiding them behind `<details>` triangles. Use an in-place text button with a rotating linear chevron (`aria-expanded`) only for genuinely long dynamic lists (e.g., multi-address or package lists), always keeping the primary/first item visible.
- **Form & numeric stability**: Use `align-items: start` on multi-column form grids so field errors do not pull sibling columns out of alignment. Use `font-variant-numeric: tabular-nums` for live/statistical numbers. Keep `Select` `checkIconPosition="right"`.
- **Copy & punctuation**: Never join UI labels with middle dots (`·`). Use separate columns, spacing, or a leading linear icon. Ranges use dashes (`–`), transitions use arrows (`→`).
- **Motion, bundle & accessibility**: Honor `prefers-reduced-motion: reduce`. Never add backdrop blur to scrolling cards (fixed chrome only). Never poll or trigger backend calls just to animate. For lean bundles, prefer per-component `@mantine/core/styles/*.css` imports over monolithic `styles.css` (verify visually that no dependent style is missing) and `lazy()`-load heavy top-level pages. Every interactive control needs keyboard access, visible focus outline, and a readable accessible name; never convey status by color alone.

## Feedback Loop

When a user review catches a repeatable layout, styling, or Mantine version bug, fix the project and distill the root cause into one concise rule in `SKILL.md` or an update in `templates/` so it does not recur.
