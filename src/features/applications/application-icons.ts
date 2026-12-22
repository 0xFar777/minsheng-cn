import {
  BatteryCharging,
  Car,
  Cpu,
  Flame,
  Tag,
  type LucideIcon,
} from "lucide-react";
import type { ApplicationIconKey } from "@/types/application";

export const APPLICATION_ICONS: Record<ApplicationIconKey, LucideIcon> = {
  battery: BatteryCharging,
  electronics: Cpu,
  automotive: Car,
  thermal: Flame,
  masking: Tag,
};
