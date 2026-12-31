# Optional Theme: Dark Glassmorphism (Catppuccin Mocha)

Use this reference when a project wants a refined dark console aesthetic. If a project uses its own brand palette or light mode, keep the **material principles** below and swap only the palette tokens in `templates/theme.ts` and `templates/tokens.css`.

## Palette (Catppuccin Mocha · Pink Accent)

| Role | Token / Hex | Usage |
| --- | --- | --- |
| Background | Base `#1E1E2E`, Mantle `#181825`, Crust `#11111B` | Main canvas, sidebar, modal overlay / contrast foreground |
| Surface | Panel `#252538`, Surface 0 `#313244`, Surface 1 `#45475A`, Surface 2 `#585B70` | Cards, hover, dividers |
| Text | Text `#CDD6F4`, Subtext 1 `#BAC2DE`, Subtext 0 `#A6ADC8` | Body, muted labels, secondary values |
| Accent | Pink `#F5C2E7` (`rose.5`) | Primary buttons, active nav/tab, focus outline |
| Status | Green `#A6E3A1`, Yellow `#F9E2AF`, Red `#F38BA8`, Blue `#89B4FA` | Healthy, warning, danger, info |

To adapt for another brand, replace the `rose` tuple in `theme.ts` and `--accent` in `tokens.css` while preserving the neutral `dark` ramp and semantic status colors.

## Surface & Material Language

- **Ambient canvas**: Layer two subtle static radial glows (accent ~5–6%, blue ~4%) over `Base`. Never animate the background.
- **Frosted fixed chrome**: Top header, stuck page-heading bar, and sticky bottom `ActionBar` share `color-mix(in srgb, var(--base) 82%, transparent)` + `backdrop-filter: blur(12px)` + `1px solid var(--edge)`. Never put `backdrop-filter` on scrolling cards.
- **Cards & overlays**: `Paper`, `Modal`, `Drawer`, `Menu.Dropdown`, `Select.Dropdown`, and `Notification` share `var(--panel)` fill, `1px solid var(--edge)` (`rgba(205, 214, 244, 0.085)`), a `1px` top inner highlight (`inset 0 1px #ffffff0a`), and soft ambient shadow (`0 6px 18px #11111b29`). Cards use `12px` radius; small popovers use `10px`. Hover subtly brightens the card border.
- **Recessed inputs**: `TextInput`, `NumberInput`, `PasswordInput`, and `Select` use a slightly darker recessed fill (`#191925`) with subtle inner shadow and a soft accent focus ring (`0 0 0 3px` at ~12% opacity).
- **Soft `light` badges & alerts**: Override `variantColorResolver` in `theme.ts` so `variant="light"` renders a 14% tinted background (22% hover) with the matching bright semantic text color—avoiding muddy dark blocks or harsh white-on-black contrast.
- **Semantic icon capsules**: Pair card/module heading icons with a `26×26` `9px`-radius capsule tinted at `color-mix(in srgb, currentColor 13%, transparent)`.
- **Tabular numerals**: Apply `font-variant-numeric: tabular-nums` globally on `body` so live percentages, counters, and metrics never jitter. Scale inline metric units down (~`0.6em`, `opacity: 0.78`).
