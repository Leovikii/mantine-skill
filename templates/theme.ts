import {
  createTheme,
  defaultVariantColorsResolver,
  rgba,
  DEFAULT_THEME,
  type MantineColorsTuple,
} from "@mantine/core";

function statusColor(
  [a, b, , d, e, , g, h, i, j]: MantineColorsTuple,
  color: string,
): MantineColorsTuple {
  return [a, b, color, d, e, color, g, h, i, j];
}

// Swap `primaryColor` and the `accent` tuple below to match your project's brand.
export const theme = createTheme({
  fontFamily: 'Inter, "Segoe UI", system-ui, sans-serif',
  primaryColor: "accent",
  primaryShade: 5,
  autoContrast: true,
  defaultRadius: "md",
  respectReducedMotion: true,
  variantColorResolver(input) {
    const base = defaultVariantColorsResolver(input);
    const { variant, color, theme } = input;
    if (
      !color ||
      variant !== "light" ||
      !["accent", "blue", "yellow", "green", "red", "gray"].includes(color)
    ) {
      return base;
    }
    const tint =
      color === "gray" ? theme.colors.dark[2] : theme.colors[color][5];
    return {
      ...base,
      background: rgba(tint, 0.14),
      hover: rgba(tint, 0.22),
      color: color === "gray" ? theme.colors.dark[1] : tint,
    };
  },
  components: {
    Select: { defaultProps: { checkIconPosition: "right" } },
    Chip: { defaultProps: { variant: "light" } },
    Alert: { defaultProps: { variant: "light" } },
    Paper: { defaultProps: { withBorder: true, radius: "md" } },
    Modal: {
      defaultProps: {
        centered: true,
        closeOnClickOutside: false,
        size: "md",
        overlayProps: { backgroundOpacity: 0.55, blur: 2 },
        transitionProps: {
          transition: {
            in: { opacity: 1, transform: "translateY(0) scale(1)" },
            out: { opacity: 0, transform: "translateY(8px) scale(0.98)" },
            transitionProperty: "transform, opacity",
          },
          duration: 180,
          exitDuration: 130,
          timingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
        },
      },
    },
    Button: { defaultProps: { size: "sm", radius: "md" } },
    Badge: {
      defaultProps: { variant: "light", radius: "sm", tt: "none", size: "lg" },
    },
  },
  colors: {
    green: statusColor(DEFAULT_THEME.colors.green, "#a6e3a1"),
    red: statusColor(DEFAULT_THEME.colors.red, "#f38ba8"),
    blue: statusColor(DEFAULT_THEME.colors.blue, "#89b4fa"),
    yellow: statusColor(DEFAULT_THEME.colors.yellow, "#f9e2af"),
    dark: [
      "#cdd6f4",
      "#bac2de",
      "#a6adc8",
      "#9399b2",
      "#585b70",
      "#45475a",
      "#313244",
      "#1e1e2e",
      "#181825",
      "#11111b",
    ],
    accent: [
      "#fff1fa",
      "#fce7f6",
      "#fbdff3",
      "#fad6ef",
      "#f7cbea",
      "#f5c2e7",
      "#ecaddc",
      "#df94cc",
      "#c574af",
      "#ac5294",
    ],
  },
});
