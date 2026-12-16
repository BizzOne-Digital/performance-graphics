/** Icon names an editor can choose. Rendered by components/ui/icon.tsx. */
export const ICON_NAMES = [
  "award", "building", "calendar", "check", "clipboard", "frame", "handshake", "home", "layers",
  "map-pin", "message", "palette", "printer", "shield", "store", "sun", "truck", "users", "wrench",
] as const;
export type IconName = (typeof ICON_NAMES)[number];
