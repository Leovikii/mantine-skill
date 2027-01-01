---
name: mantine-skill
metadata:
  version: 0.1.0-dev.7
description: Design, build or audit React UIs using @mantine/core in browsers and desktop WebViews.
---

# Mantine UI

Confirm @mantine/core in the target package and resolve its installed version. For other stacks, report the scope limit unless scaffolding or migrating to Mantine. Check project design docs, theme and shared components first. Before adding or changing Mantine APIs, verify props, defaults and focus behavior in version-matched official docs (index https://mantine.dev/llms.txt). Use installed types and source offline or when versions differ.

## Workflow

- Offer accent choices only at project setup or during audits, unless already specified. For new unbranded projects offer Mocha Mauve (default) or Pink. In audits include keeping the current palette (default) and continue reviewing without waiting. Preserve existing colors unless the user requests a change. No runtime picker unless requested.
- Read the matching [design rules](references/design-rules.md) sections before design, implementation or review. Use Navigation for shells, Cards + Actions for lists, Forms + Dialogs for editors, Feedback for async states and motion. Cover all sections in a full audit.
- **Audit** stays read-only unless changes are requested. Trace shared components and user flows, including portals. Rank P0 (broken flows, accessibility, data loss), P1 (interaction, consistency), P2 (polish). Give file location, reproduction, impact, fix and acceptance check. Respect review gates.
- **Build** from existing components and theme defaults. For new pages or major changes, outline sections, responsive layout and action hierarchy first. Adapt only needed [patterns](templates/patterns.tsx) and [CSS](templates/tokens.css). Load [Catppuccin](references/theme-catppuccin.md) and [theme](templates/theme.ts) only for that palette or a dark theme starter.

## Invariants

- Use theme tokens, never page color literals. Give controls accessible names, visible focus and keyboard parity. Pair color with text or icons. Respect reduced motion.
- Fit one or two card columns to available width. Start-align card and form grids. Keep frequent actions visible and destructive actions separate. Reserve filled emphasis for a final commit or one blocking prerequisite.
- One active dialog, including drawers and global confirmations. Confirm only actual loss or irreversible effects. Keep editor content, dimensions and control positions stable during confirmation. Preserve drafts on failure or cancellation.

## Acceptance

After edits run project typecheck, build and relevant tests. For both audits and builds inspect affected screens in browser/WebView when available.

- Compare screenshots at ~1280 and 375 CSS px, plus changed breakpoint edges. Include long translated labels, supported color schemes and the smallest supported window. Check baselines, clipping, footer wrapping, sticky overlap on scroll and horizontal overflow.
- Exercise Tab/Shift+Tab, Enter/Space and Escape. Verify focus after dismissal, disabled controls and touch target spacing. Check contrast against rendered backgrounds (4.5:1 normal text, 3:1 large text and essential control indicators).
- Trace relevant loading → empty/data/error → retry and dirty → cancel/save/failure paths. Compare intermediate frames for jumps. Check console errors.
- For modal changes, test slow data and a failed save. Count active dialogs across portals, compare footer button bounds before and during confirmation, and verify the draft after cancelling. Test both short and overflowing content.

Report observed results separately from static findings and untested states. For design-only input cite the described interaction and propose checks without assuming file paths or runtime behavior.
