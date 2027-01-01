# Mantine UI Design Rules

Domain-neutral UI/UX specification for Mantine-based WebUIs and desktop/WebView GUIs (Electron, Tauri, Wails). Project-specific navigation, branding, and business rules belong in each project's own `docs/design.md`.

## 1. Layout & Navigation

- **Responsive shell**: Use Mantine `AppShell` (or equivalent CSS Grid shell), `NavLink`, `Tabs`, `Drawer`, and `Paper`.
  - Desktop: fixed left sidebar (~220 px), sticky top header, and main content area on the right (page title + primary action, optional top `Tabs`, content). In desktop GUIs with custom title bars, keep top-bar clearance for window controls.
  - Mobile / narrow window: collapse sidebar into a `Drawer` showing the exact same navigation order; close on selection and return focus to the menu button on cancel. Preserve focus, drafts, and scroll position on resize.
- **Content width & spacing**: Keep a consistent max content width (e.g. `1180px`) across pages to prevent horizontal jumping on route change. Use standard spacing steps (`4, 8, 12, 16, 24 px`), `sm` control size, and `md` radius.
- **Sidebar grouping**: Avoid heavy group headings and decorative dividers when a small number of top-level items can be naturally separated into 2–3 clusters using vertical whitespace (`12–16 px`). Nav items: `40 px` height, `14 px` text, `20 px` linear icons (`stroke={1.75}`).
- **Sticky page chrome**: Pin the page title row (with refresh and at most one module-level switch/action) and sub-tabs beneath the top header. Keep background and bottom border transparent at scroll top, and transition to frosted glass + hairline border when stuck (using `IntersectionObserver` + `data-stuck="true"`).
- **Tabs & routing**: Use underline `Tabs` with a 2 px sliding indicator and subtle content fade-in. Omit tabs when there is only one section or complementary panels that must be seen together. Persist page and tab in the URL when running in a browser (optional in desktop GUIs without an address bar); guard unsaved drafts before leaving.
- **No third-level navigation**: Create, edit, password change, and deployment flows use single-layer modals—never nested modals or deep sub-routes.

## 2. Page & Component Patterns

- **Overview / Dashboard**: Put primary values first and secondary details underneath. Wrap distinct quick-launch or sub-card groups inside a full-width `Paper` container card (title left, jump action right, recessed inner tiles) so they never visually blend into adjacent unheaded cards. Keep all multi-column detail grids at `align-items: start` so sparse cards do not stretch into empty voids. For capacity/progress rows inside summary cards, stack `[Label/Link ←→ Usage]` above a full-width `<Progress />` bar. Hide empty optional sections rather than showing blank shells.
- **Resource lists & 3-section cards**:
  - For tabbed resource pages, place the "Create" button at the top-right of the tab content area; keep only module-level switch/refresh in the page header. If a service switch applies to only one tab, render it as a top row card inside that tab rather than in the page-level header.
  - Multi-card lists and complementary 2-card settings pages use a 2-column grid on desktop (`cols={{ base: 1, lg: 2 }}`, `spacing="md"`, `align-items: start`) and 1 column on narrow screens. Full-width tables and logs remain single-column.
  - Standard 3-section `Paper` card: (1) top row with title + key status/metric (on narrow screens, tighten title + subtitle + metric into 2 clean rows—title on row 1, subtitle left + metric right on row 2—never a 3-line staircase), (2) middle section with semantic `Badge`s / progress / concise metadata, (3) footer bar with destructive action on the left and routine/primary actions grouped inside an inner left-wrapping flex container (`flex-wrap: wrap; justify-content: flex-start`), using `justify-content: space-between; flex-wrap: wrap-reverse` on the outer footer (omit footer if empty). Wide screens and 2-button cards stay single-row; narrow multi-button cards automatically keep routine actions on top and drop the destructive button onto its own bottom-left row, preserving physical separation without ragged wrapping or mid-row voids.
- **Global policy / settings forms**:
  - Display directly on the page in balanced semantic cards (avoid single-row fragmented cards, dumping unrelated domains into one card, or dedicating a whole tab to 1–2 toggles). When merging sparse related sections, use an asymmetric 2-column layout (primary card left, vertical `<Stack>` of compact cards right) sharing **one** unified bottom `ActionBar`.
  - Use 2-column `SimpleGrid` for paired short fields (`cols={{ base: 1, sm: 2 }}`); keep wide control groups (e.g. 7-day weekday `Chip`s) stacked vertically inside a 2-column card.
  - Disable dependent fields when their parent switch is off while preserving their values.
  - When dirty, show a sticky bottom floating `ActionBar` ("Unsaved changes", `Reset`, `Apply`). `Reset` needs no confirmation; `Apply` commits directly. Track non-sensitive cross-page drafts in memory and mark dirty nav/tabs with a subtle dot (never persist passwords or secrets across tabs).
- **Long technical lists**: Avoid `<details>` disclosure triangles. For variable-length technical lists (e.g., multiple IPv6 addresses or long package lists), collapse secondary entries behind an in-place text button with a rotating linear chevron (`aria-expanded`), always keeping the primary/first entry visible so rows never appear blank.
- **Preset + custom numeric inputs**:
  - For duration, percentage, or capacity fields with common presets, render a `Select` (`checkIconPosition="right"`) by default.
  - Selecting "Custom" (or loading a non-preset value) swaps in place to `<NumberInput hideControls />` with the unit and a dropdown trigger button in `rightSection` to switch back (using `defaultDropdownOpened`). Suppress validation errors while disabled.
- **Blocked states**: Group blockers by type with semantic `Badge`s for affected objects/paths. When resolvable inside the UI, provide a bordered or tinted jump button with a right arrow icon (never `variant="subtle"`). When unresolvable, state the exact scope/reason directly. Never hide blocker info behind hover-only tooltips.

## 3. Feedback, Modals & Stability

- **Toasts (`Notification` + `Transition`)**: Fixed bottom-right (`320px` desktop, `16px` side margins on mobile), automatically shifted up when a sticky bottom `ActionBar` is visible. Short messages stay 3 s, long messages 5 s. Slide in 16 px + fade (200 ms), slide out 16 px + fade (160 ms); update in place on rapid actions.
- **Modals**:
  - Size by content: `sm` / `md` / `lg`. Title left, close button right on the same row; never repeat the title in the body; footer buttons aligned right.
  - Fixed-height short confirmations stay vertically centered. Dynamic-height forms and blocker dialogs anchor near the top (`10vh` desktop / `4vh` mobile) with `max-height: 80dvh` (`92dvh` mobile) and internal body scroll only.
  - Keep rendered content and position stable during the exit transition (`onExitTransitionEnd` cleanup) to prevent empty-shell flashes.
  - Destructive confirmations default-focus the safe non-destructive button ("Back" or "Cancel").

## 4. Hierarchy, Copy & Button Semantics

- **Status-driven guidance**: Highlight only the single clear next prerequisite step; return to calm styling once completed. Observe three restraint boundaries:
  1. Never highlight optional preferences (only missing prerequisites).
  2. Never put multiple `filled` buttons on peer cards or side-by-side in one toolbar; use `light` for entry CTAs and multi-card actions, and `default` for secondary actions.
  3. Destructive entries inside cards/popovers use borderless `subtle` + `color="red"` (with soft red hover) so they do not overpower primary actions; reserve `filled` red strictly for the final confirmation button inside modals.
- **Four-tier button variants**:
  - `filled` (primary): final commits/confirmations (`Apply`, `Confirm`, `Move here`) or a single blocking prerequisite CTA.
  - `light` (primary): page/section entry CTAs (`+ New ...`), multi-card primary actions (`Open`, `Deploy`), and active selection primary action.
  - `default`: secondary toolbar actions (`Copy`, `New folder`, `Cancel`, `Reset`).
  - `subtle` + linear icon: card/popover inline actions in three distinct states—neutral (`dark.1`, uncolored/gray) for routine actions, `color="accent"` (`accent.5`) for enabled/active stateful toggles, and `color="red"` for destructive entries. Disabled `subtle` buttons remain transparent without a background box.
- **Concise copy**: Nouns for titles, verbs for actions, units with values (`42 °C`, `30 min`). Use consistent verbs across button label, confirmation button, `aria-label`, and success toast (never call "unlink/unshare" "delete data"). Omit redundant subtitles, permanent tutorial banners, and decorative badges.

## 5. Motion & Performance

| Interaction | Behavior | Target Duration |
| --- | --- | --- |
| Hover, focus, press | Background & border transition | 80–120 ms |
| Switch, checkbox, tab switch | Thumb / indicator movement | 120–160 ms |
| Modal | Subtle rise/scale + fade | Enter 180 ms, exit 130 ms |
| Menu, drawer, section expand | Fade + short slide | 160–220 ms |
| Data refresh, progress | Smooth bar / value update | 120–200 ms |

- Input, focus, and clicks respond immediately; rapid transitions interrupt smoothly without queueing.
- Prefer `transform` and `opacity`. Stop animations when finished or hidden; never run idle animation loops.
- Respect `prefers-reduced-motion: reduce` globally while keeping text, focus, progress, and final state intact.
- Apply `backdrop-filter: blur(...)` only to fixed chrome (header, sticky title, bottom bar), never to scrolling cards.
- **Bundle & CSS hygiene**: For production bundles, prefer importing `@mantine/core/styles/baseline.css`, `default-css-variables.css`, `global.css`, and only the component stylesheets actually used instead of the monolithic `@mantine/core/styles.css`, and `lazy()`-load heavy top-level pages. Verify with full-page screenshots that no transitive component style is missing.

## 6. Alignment, Keyboard & State Acceptance

- **Alignment**: Align titles, labels, headers, and inputs along shared column baselines; right-align numeric table columns; align icons to the first line of their heading. Disable text selection (`user-select: none`) on interactive chrome (headers, nav, tabs, buttons, switches, menus) while keeping selectable data (IDs, paths, IPs, logs, errors) copyable.
- **Keyboard & a11y**: Full Tab/Shift+Tab order, focus trapping in modals, `Esc` to dismiss without losing focus origin, `Enter`/`Space` parity with mouse clicks, hover tooltips mirrored for keyboard focus, and non-color indicators for every status.
- **Mobile visual verification (375 px)**: Inspect every modified page at 375 px width via screenshots, verifying wrapping rhythm, column alignment, isolated destructive card footers, touch target spacing, and zero horizontal overflow or floating gaps.
- **State checklist**:
  - **Loading & empty**: Show explicit loading indicator on initial fetch, clear empty state (with prerequisite CTA if applicable), and `—` for missing values.
  - **Editing & saving**: Disable submit when clean or invalid; place errors next to fields; show loading state to prevent double submits; clear draft on success and preserve input on failure.
  - **Offline & conflict**: Mark stale data and disable writes while offline; detect concurrent updates on save and let the user reload or keep their draft.
