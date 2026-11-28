import {
  Grid2x2,
  Layers,
  Landmark,
  Wrench,
  Zap,
  Building2,
  Home,
  Triangle,
  Award,
  Clock,
  HeartHandshake,
  BadgePercent,
  type LucideIcon,
} from "lucide-react";

// Map of icon-name strings (stored in DB) to Lucide components.
// "Monument" is mapped to Landmark since Lucide has no Monument export.
const map: Record<string, LucideIcon> = {
  Grid2x2,
  Layers,
  Monument: Landmark,
  Wrench,
  Zap,
  Building2,
  Home,
  Triangle,
  Award,
  Clock,
  HeartHandshake,
  BadgePercent,
  Landmark,
};

export function getIcon(name: string): LucideIcon {
  return map[name] ?? Grid2x2;
}
