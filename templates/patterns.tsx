import {
  ActionIcon,
  Button,
  Center,
  Group,
  Loader,
  Modal,
  NumberInput,
  Portal,
  Select,
  SimpleGrid,
  Stack,
  Text,
  type ModalProps,
} from "@mantine/core";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/**
 * Single-layer modal that preserves content during exit transitions (prevents empty-shell flash)
 * and supports `anchored` top-offset scrolling for dynamic-height forms.
 */
export function AppModal(
  props: Pick<
    ModalProps,
    "title" | "children" | "size" | "opened" | "onClose" | "keepMounted"
  > & {
    anchored?: boolean;
    closeLabel?: string;
  },
) {
  const last = useRef<typeof props | null>(null);
  const { opened, onClose, closeLabel = "Close" } = props;
  useLayoutEffect(() => {
    if (opened) last.current = props;
  });
  const { anchored, title, children, size } = opened
    ? props
    : (last.current ?? props);

  return (
    <Modal
      opened={opened}
      keepMounted={props.keepMounted}
      keepMountedMode="display-none"
      onClose={onClose}
      onExitTransitionEnd={() => {
        last.current = null;
      }}
      attributes={{ content: { inert: !opened } }}
      title={title}
      size={size}
      centered={!anchored}
      yOffset={anchored ? "var(--top-offset)" : undefined}
      classNames={
        anchored
          ? { root: "anchored-modal", content: "stable-modal" }
          : undefined
      }
      closeButtonProps={{ "aria-label": closeLabel }}
    >
      {children}
    </Modal>
  );
}

/** Natural-height responsive 2-column card grid (pairs with `.card-grid` in tokens.css). */
export function CardGrid({ children }: { children: ReactNode }) {
  return (
    <SimpleGrid type="container" className="card-grid" cols={{ base: 1, "48em": 2 }}>
      {children}
    </SimpleGrid>
  );
}

/**
 * Card footer enforcing destructive-left, routine/primary-right on wide screens
 * and routine-top / isolated destructive-bottom-left on narrow screens via `wrap-reverse`
 * (paired with `.card-foot` / `.card-foot-actions` in tokens.css).
 */
export function CardFooter({
  destructive,
  actions,
}: {
  destructive?: ReactNode;
  actions?: ReactNode;
}) {
  if (!destructive && !actions) return null;
  return (
    <div className="card-foot">
      {destructive}
      {actions && <div className="card-foot-actions">{actions}</div>}
    </div>
  );
}

/** Sticky bottom floating bar for global policy pages with unsaved edits. */
export function ActionBar({
  label = "Unsaved changes",
  resetLabel = "Reset",
  applyLabel = "Apply",
  reset,
  apply,
  disabled,
  loading,
}: {
  label?: string;
  resetLabel?: string;
  applyLabel?: string;
  reset: () => void;
  apply: () => void;
  disabled?: boolean;
  loading?: boolean;
}) {
  return (
    <Portal target="#policy-actions">
      <Group className="action-bar" gap="xs">
        <Text role="status" size="sm" c="dimmed" mr="auto">
          {label}
        </Text>
        <Button variant="default" disabled={loading} onClick={reset}>
          {resetLabel}
        </Button>
        <Button disabled={disabled} loading={loading} onClick={apply}>
          {applyLabel}
        </Button>
      </Group>
    </Portal>
  );
}

/**
 * Inline preset Select that swaps in place to a clean NumberInput when "Custom"
 * (or a non-preset value) is active, keeping multi-column form grids aligned.
 */
export function PresetNumber({
  label,
  value,
  presets,
  unit,
  min = 1,
  max,
  disabled = false,
  error,
  customLabel = "Custom",
  choosePresetLabel = "Choose preset",
  formatPreset = (n) => `${n} ${unit}`,
  onChange,
}: {
  label: string;
  value: number;
  presets: number[];
  unit: string;
  min?: number;
  max: number;
  disabled?: boolean;
  error?: string;
  customLabel?: string;
  choosePresetLabel?: string;
  formatPreset?: (n: number) => string;
  onChange: (n: number) => void;
}) {
  const [custom, setCustom] = useState(false);
  const [choosing, setChoosing] = useState(false);
  const manual = custom || !presets.includes(value);

  if (manual && !choosing) {
    return (
      <NumberInput
        label={label}
        hideControls
        autoFocus={custom}
        rightSectionWidth={82}
        rightSection={
          <Group gap={4} wrap="nowrap">
            <Text size="xs" c="dimmed">
              {unit}
            </Text>
            <ActionIcon
              aria-label={choosePresetLabel}
              variant="subtle"
              disabled={disabled}
              onClick={() => setChoosing(true)}
            >
              ▾
            </ActionIcon>
          </Group>
        }
        allowDecimal={false}
        allowNegative={false}
        clampBehavior="none"
        min={min}
        max={max}
        disabled={disabled}
        value={Number.isFinite(value) ? value : ""}
        error={
          disabled
            ? undefined
            : !Number.isInteger(value) || value < min || value > max
              ? `Enter an integer (${min}–${max})`
              : error
        }
        onChange={(v) => {
          setCustom(true);
          onChange(v === "" ? NaN : Number(v));
        }}
      />
    );
  }

  return (
    <Select
      autoFocus={choosing}
      defaultDropdownOpened={choosing}
      onDropdownClose={() => setChoosing(false)}
      error={!manual && !disabled ? error : undefined}
      label={label}
      disabled={disabled}
      allowDeselect={false}
      value={manual ? "custom" : String(value)}
      data={[
        ...presets.map((n) => ({ value: String(n), label: formatPreset(n) })),
        { value: "custom", label: customLabel },
      ]}
      onChange={(v) => {
        if (!v) return;
        setChoosing(false);
        setCustom(v === "custom");
        if (v !== "custom") onChange(Number(v));
      }}
    />
  );
}

export function LoadingState({ label = "Loading..." }: { label?: string }) {
  return (
    <Center role="status" p="xl">
      <Loader size="sm" mr="xs" />
      {label}
    </Center>
  );
}

export function EmptyState({
  children = "No data",
  action,
}: {
  children?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <Stack align="center" p="lg">
      <Text c="dimmed" ta="center">
        {children}
      </Text>
      {action}
    </Stack>
  );
}
