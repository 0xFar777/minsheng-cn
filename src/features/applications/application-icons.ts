import {
  BatteryCharging,
  Cpu,
  Flame,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import type { ApplicationIconKey } from "@/types/application";

export const APPLICATION_ICONS: Record<ApplicationIconKey, LucideIcon> = {
  battery: BatteryCharging,
  electronics: Cpu,
  automotive: ShieldCheck,
  thermal: Flame,
};
