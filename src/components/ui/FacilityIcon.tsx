import {
  CarFront,
  Coffee,
  Mountain,
  Plane,
  Sailboat,
  Shell,
  Sparkles,
  Sun,
  Trees,
  UtensilsCrossed,
  Wifi,
  type LucideIcon,
} from "lucide-react";

// نگاشت کلید آیکون ذخیره‌شده در بک‌اند به آیکون‌های Lucide
const ICONS: Record<string, LucideIcon> = {
  wifi: Wifi,
  coffee: Coffee,
  car: CarFront,
  plane: Plane,
  utensils: UtensilsCrossed,
  sailboat: Sailboat,
  mountain: Mountain,
  sun: Sun,
  trees: Trees,
  shell: Shell,
  sparkles: Sparkles,
};

export default function FacilityIcon({ name, className = "h-5 w-5" }: { name: string; className?: string }) {
  const Icon = ICONS[name] ?? Sparkles;

  return <Icon className={className} aria-hidden="true" />;
}
