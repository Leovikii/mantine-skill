# Optional Catppuccin Mocha

Use [theme.ts](../templates/theme.ts) with a dark MantineProvider and load [tokens.css](../templates/tokens.css) after Mantine styles.

- In `theme.ts`, choose `accent: accents.mauve` (#CBA6F7) or `accent: accents.pink` (#F5C2E7). Optional secondary highlights are Lavender (#B4BEFE) and Maroon (#EBA0AC) respectively. Keep status colors and dark surfaces unchanged.
- Use `accent` for primary actions, active navigation, tab indicators and selected controls. CSS follows shade 5 for focus rings, icon capsules and ambient glow.
- Use static glows, recessed inputs with a 3px focus ring, 12px panels, 10px popovers and 26px tinted icon capsules. Set data-stuck on the heading ancestor when pinned.
- Keep fixed chrome at 82% base with 12px blur and a hairline edge. For Mantine `light` variants use 14% tint, 22% on hover. Keep the foreground opaque.
- Check contrast for light variants, focus rings and muted labels against actual surfaces. For dual themes scope dark CSS and adapt the variant resolver per scheme.
