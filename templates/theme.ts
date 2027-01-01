import {
  Button,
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

const accents = {
  mauve: [
    "#f6f0ff", "#eee3fe", "#e6d5fc", "#ddc6fb", "#d4b6f9",
    "#cba6f7", "#b890e9", "#a479d7", "#8e60bf", "#7748a6",
  ],
  pink: [
    "#fff1fa", "#fce7f6", "#fbdff3", "#fad6ef", "#f7cbea",
    "#f5c2e7", "#ecaddc", "#df94cc", "#c574af", "#ac5294",
  ],
} satisfies Record<string, MantineColorsTuple>;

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
    // Separate neutral subtle buttons (dark.1) from explicit active accent/red subtle buttons.
    if (
      variant === "subtle" &&
      (color === "accent" || color === "gray" || color === "red" || !color)
    ) {
      const tint =
        color === "red" || color === "accent"
          ? theme.colors[color][5]
          : theme.colors.dark[1];
      return {
        ...base,
        background: "transparent",
        hover: rgba(tint, 0.12),
        color: tint,
      };
    }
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
    Button: Button.extend({
      defaultProps: { size: "sm", radius: "md" },
      vars: (theme, props) => ({
        root:
          props.variant === "subtle" && !props.color
            ? {
                "--button-color": theme.colors.dark[1],
                "--button-hover": rgba(theme.colors.dark[1], 0.12),
              }
            : {},
      }),
    }),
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
    accent: accents.mauve,
  },
});
