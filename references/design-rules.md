# Mantine design rules

Use project tokens first. Dimensions below are CSS px defaults. Use 4/8/12/16/24 for icon gaps, control gaps, rows, card padding and sections respectively. Start with 14px body, 16px semibold card titles and 22px page titles. Keep small text legible at 200% zoom.

## Navigation

- Start AppShell with a 220px sidebar and centered 1180px content cap. Use 40px NavLink rows, 20px line icons and whitespace between groups. Pin heading and underline Tabs below the measured header, clear of window controls. Reserve scroll padding for sticky bars.
- Narrow Drawer mirrors navigation order. Close on selection, restore trigger focus on cancel. Preserve drafts, focus and scroll on resize.
- Sync browser routes and tabs with history. Guard dirty exits including Back. Skip URL sync in addressless WebViews.
- Keep module controls in the header and tab actions inside their tab. Merge sparse settings into related cards with one save bar. Omit redundant tabs.

## Cards

- CardGrid switches at 48em container width. Adjust for two usable cards plus gap. Test with the sidebar open. Avoid auto-fill creating a third column, equal-height spacers and page-level breakpoints inside narrow panels.
- Group related tiles in a titled Paper. Lead with values, put usage above full-width Progress. Hide empty optional groups. Keep tables and logs full width.
- Let grid children shrink and wrap long data. On narrow cards put title first, then subtitle opposite metric. Align icons with first lines and controls by baseline. Right-align numeric columns with tabular digits.
- CardFooter places danger left and routine actions right, primary last. Use outer wrap-reverse and a start-wrapping inner action group. Keep two buttons inline when they fit. At 375px check that longer groups wrap above isolated danger without clipping. Omit empty footers and dividers.
- Show short details directly. For long lists keep the first item visible and toggle the rest with an aria-expanded chevron button.

## Actions

- `filled` for one final commit or blocking prerequisite, red only for final destructive confirmation. Never emphasize optional preferences.
- `light` for creation, peer card actions and selection. Give resolvable blockers a tinted arrow action. Otherwise explain scope and cause inline.
- `default` for secondary toolbar actions, Cancel and Reset.
- `subtle` with line icon for inline actions. Neutral for routine, accent for active toggles, red for destructive entry. Keep disabled backgrounds transparent.
- Start with sm controls (32–36px high) and 16–18px icons for fine pointers. For coarse pointers aim for 44×44px targets using padding or associated labels. Keep Switch tracks compact. Check a narrow mouse window and wide touchscreen for overlapping targets.
- Use consistent verbs through confirmation and feedback. Name what changes or survives. Remove repeated titles and obvious instructions. Keep data copyable. Use spacing instead of middle dots, – for ranges and → for transitions.

## Forms

- Use one column until two short fields and their labels fit. Stack long Chip groups. Group related switches in one Paper with labels left and controls aligned right. Associate descriptions and errors with inputs.
- Keep errors beside fields without shifting siblings. Disable dependent fields and suppress their errors while retaining values.
- Select checks on right. Swap custom or non-preset values inline to NumberInput with unit and a way back to presets.
- Show sticky Reset/Apply while dirty. Mount #policy-actions in the scroll container for ActionBar. Mark dirty tabs. Keep non-sensitive drafts in memory only, never carry secrets across tabs.
- Apply reversible edits directly. Disable Apply when clean, invalid or offline. Lock during save and prevent duplicate requests. Clear the saved draft only on success. Mark stale data and offer reload or keep draft on conflict.

## Dialogs

- Center short standalone confirmations (sm). For dynamic forms (md/lg) use AppModal anchored. Desktop top offset 10vh, max height 80dvh. At ≤600px use 4vh and 92dvh. Keep title and close on one row. Scroll only the body, leaving footer actions reachable.
- Match Skeleton rows to expected fields. Avoid a tall loading shell collapsing into a short form. Size edit and preview independently. Preserve each scroll position, share save/close semantics and make switching modes non-destructive.
- Route close, Escape, backdrop and navigation through the same loss check. Reserve footer space for inline confirmation. Keep fields mounted but inert during confirmation. Focus the safe action. Cancel restores focus, draft and scroll. Verify button positions before and during confirmation.
- Escape closes an open dropdown first, then cancels pending confirmation before dismissing the editor. Trap focus, preserve content through exit, then restore the opener or nearest surviving control. Close a Drawer before launching a Modal.

## Feedback

- Distinguish loading, empty, missing (—) and failed requests. Offer retry on failure. Keep notifications clear of sticky actions and prevent transparent layers intercepting clicks.
- Update repeated notices in place. Allow 3–5s for brief success messages. Keep actionable errors visible until resolved or dismissed. Mirror hover hints on focus.
- Use interruptible opacity/transform transitions. Hover 80–120ms, tab/switch 120–160ms, modal enter/exit 180/130ms. Reduced motion shows the final state immediately. Blur only fixed chrome. Avoid idle loops and requests for animation.
- When trimming bundles, lazy-load heavy pages and verify transitive component styles in production before replacing the full CSS import.
