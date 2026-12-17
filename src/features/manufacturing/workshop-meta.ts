import {
  Boxes,
  Building2,
  ClipboardCheck,
  Cog,
  Rows3,
  Warehouse,
  type LucideIcon,
} from "lucide-react";
import type { PhotoGroupId } from "@/types/manufacturing";

export type WorkshopStat = {
  value: string;
  unit: string;
  label: string;
  note?: string;
};

export const WORKSHOP_STAT_ICONS: readonly LucideIcon[] = [Cog, Rows3, Boxes];

export const WORKSHOP_PHOTO_GROUP_ICONS: Record<PhotoGroupId, LucideIcon> = {
  overview: Building2,
  line: Rows3,
  pack: ClipboardCheck,
  warehouse: Warehouse,
};

export function readWorkshopStats(value: unknown): WorkshopStat[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const row = item as Record<string, unknown>;
    if (
      typeof row.value !== "string" ||
      typeof row.unit !== "string" ||
      typeof row.label !== "string"
    ) {
      return [];
    }
    return [
      {
        value: row.value,
        unit: row.unit,
        label: row.label,
        note: typeof row.note === "string" ? row.note : undefined,
      },
    ];
  });
}
