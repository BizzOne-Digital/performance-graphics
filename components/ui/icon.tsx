import {
  Award, Building2, CalendarDays, Check, ClipboardList, Frame, Handshake, House, Layers, MapPin, MessageSquare,
  Palette, Printer, ShieldCheck, Store, Sun, Truck, Users, Wrench, type LucideProps,
} from "lucide-react";
import type { IconName } from "@/lib/content/icons";

const icons: Record<IconName, React.ComponentType<LucideProps>> = {
  award: Award, building: Building2, calendar: CalendarDays, check: Check, clipboard: ClipboardList, frame: Frame,
  handshake: Handshake, home: House, layers: Layers, "map-pin": MapPin, message: MessageSquare, palette: Palette,
  printer: Printer, shield: ShieldCheck, store: Store, sun: Sun, truck: Truck, users: Users, wrench: Wrench,
};

export function Icon({ name, ...props }: LucideProps & { name: string }) {
  const Glyph = icons[name as IconName] ?? Check;
  return <Glyph aria-hidden strokeWidth={1.75} {...props} />;
}
