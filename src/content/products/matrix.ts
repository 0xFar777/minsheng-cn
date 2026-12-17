import type { BackingFormId, CompatStatus, SubstrateId } from "@/types/product";

const MATRIX_TAG_IDS = [
  "primer-required",
  "70c-shear",
  "corona-test",
  "light-medium-load",
  "ultra-thin-electronics",
  "high-temp-ul",
  "membrane-switch",
  "thick-high-voltage",
  "rough-hse",
  "flat-thin-ixpe",
  "ultra-thin-pp-pe",
  "ultra-thin-lse",
  "pet-anti-stretch",
  "pe-foam-flagship",
  "anti-bleed-lse",
  "low-oil-epdm",
  "7-1kv-voltage",
  "all-round-strong",
  "7-8kv-121c",
  "high-voltage-temp",
  "5mil-wet-out",
  "rough-xpe",
  "low-oil-short",
  "5mil-strong-lse",
  "textured-housing",
  "low-voc-100c",
  "strong-anti-stretch",
  "rail-auto-fr",
  "oem-epdm-pick",
  "ul969-100c",
  "red-liner-all-round",
  "ultra-thin-ul969",
  "lcd-ultra-thin-pet",
  "50um-260c",
  "fpc-high-temp",
  "fine-thin-pad",
  "oem-foam-pick",
  "260c-reflow",
  "high-temp-fpc",
  "clean-rework",
  "removable-light-load",
  "reworkable-foam",
  "ul969-rework",
  "one-piece-removal",
  "volume-cost-save",
  "cost-effective",
  "ambient-economy",
  "domestic-cost-save",
  "120c-domestic",
  "lse-economy",
  "120c-anti-bleed",
  "120c-covers-105c",
  "mid-high-temp-domestic",
] as const;

export type MatrixTagId = (typeof MATRIX_TAG_IDS)[number];

export type MatrixRelationCell = {
  status: CompatStatus;
  tagId?: MatrixTagId;
  backingFormId?: BackingFormId;
  altIds?: readonly string[];
};

type MatrixRowSpec = Record<SubstrateId, MatrixRelationCell>;

const ok = (
  backingFormId: BackingFormId,
  tagId?: MatrixTagId,
): MatrixRelationCell => ({
  status: "compatible",
  backingFormId,
  ...(tagId ? { tagId } : {}),
});

const no = (altIds: readonly string[]): MatrixRelationCell => ({
  status: "incompatible",
  altIds,
});

const primer = (): MatrixRelationCell => ({
  status: "primer-required",
  tagId: "primer-required",
});

/**
 * Single source of truth for the 16 Thin Tapes (Template A) × 7 Substrates (Template B)
 * bidirectional compatibility matrix, strictly aligned with the 38-product catalog:
 * EVA 10 / PE 8 / PU 9 / EPDM 3 / Silicone 0 direct (7 primer) / Fish Paper 16 / Mylar 16.
 */
export const COMPATIBILITY_MATRIX_RELATIONS: Record<string, MatrixRowSpec> = {
  "3m-9448a": {
    "eva-foam": ok("single-double"),
    "pe-foam": no(["3m-9495le", "3m-9472le", "tesa-4965"]),
    "pu-foam": ok("single-double"),
    "epdm-foam": no(["tesa-4965", "3m-9495le"]),
    "silicone-pad": primer(),
    "fish-paper": ok("single-selective"),
    "mylar-pet-film": ok("single-selective"),
  },
  "3m-9080a": {
    "eva-foam": ok("single-double", "70c-shear"),
    "pe-foam": ok("single-double", "corona-test"),
    "pu-foam": ok("single-double"),
    "epdm-foam": no(["tesa-4965", "3m-9495le"]),
    "silicone-pad": no(["3m-9495le", "3m-467mp", "tesa-4965"]),
    "fish-paper": ok("single-selective"),
    "mylar-pet-film": ok("single-selective"),
  },
  "3m-55236": {
    "eva-foam": ok("single-double"),
    "pe-foam": ok("single-double", "light-medium-load"),
    "pu-foam": ok("single-double"),
    "epdm-foam": no(["tesa-4965", "3m-9495le"]),
    "silicone-pad": no(["3m-9495le", "3m-9448a", "tesa-4965"]),
    "fish-paper": ok("single-selective"),
    "mylar-pet-film": ok("single-selective"),
  },
  "3m-467mp": {
    "eva-foam": no(["3m-9448a", "3m-9495le", "tesa-4965"]),
    "pe-foam": no(["3m-9495le", "3m-9472le", "tesa-4965"]),
    "pu-foam": no(["dic-8800ch", "3m-9448a", "3m-9495le"]),
    "epdm-foam": no(["tesa-4965", "3m-9495le"]),
    "silicone-pad": primer(),
    "fish-paper": ok("single-only", "high-temp-ul"),
    "mylar-pet-film": ok("single-selective", "membrane-switch"),
  },
  "3m-468mp": {
    "eva-foam": no(["3m-9495le", "3m-9448a", "tesa-4965"]),
    "pe-foam": no(["3m-9495le", "3m-9472le", "tesa-4965"]),
    "pu-foam": no(["dic-8800ch", "3m-9448a", "3m-9495le"]),
    "epdm-foam": no(["tesa-4965", "3m-9495le"]),
    "silicone-pad": primer(),
    "fish-paper": ok("single-only", "thick-high-voltage"),
    "mylar-pet-film": ok("single-selective", "rough-hse"),
  },
  "3m-9471le": {
    "eva-foam": no(["3m-9495le", "3m-9472le", "3m-9448a"]),
    "pe-foam": ok("single-only", "flat-thin-ixpe"),
    "pu-foam": no(["dic-8800ch", "3m-9448a", "3m-9495le"]),
    "epdm-foam": no(["3m-9495le", "tesa-4965"]),
    "silicone-pad": no(["3m-9495le", "3m-9472le"]),
    "fish-paper": ok("single-only", "ultra-thin-pp-pe"),
    "mylar-pet-film": ok("single-selective", "ultra-thin-lse"),
  },
  "3m-9495le": {
    "eva-foam": ok("single-double", "pet-anti-stretch"),
    "pe-foam": ok("single-double", "pe-foam-flagship"),
    "pu-foam": ok("single-double", "anti-bleed-lse"),
    "epdm-foam": ok("single-only", "low-oil-epdm"),
    "silicone-pad": primer(),
    "fish-paper": ok("single-selective", "7-1kv-voltage"),
    "mylar-pet-film": ok("single-selective", "all-round-strong"),
  },
  "3m-9495mp": {
    "eva-foam": no(["3m-9495le", "3m-9448a", "tesa-4965"]),
    "pe-foam": no(["3m-9495le", "3m-9472le", "tesa-4965"]),
    "pu-foam": no(["dic-8800ch", "3m-9448a", "3m-9495le"]),
    "epdm-foam": no(["tesa-4965", "3m-9495le"]),
    "silicone-pad": no(["3m-467mp", "3m-468mp", "3m-9495le"]),
    "fish-paper": ok("single-only", "7-8kv-121c"),
    "mylar-pet-film": ok("single-selective", "high-voltage-temp"),
  },
  "3m-9472le": {
    "eva-foam": ok("single-double", "5mil-wet-out"),
    "pe-foam": ok("single-double", "rough-xpe"),
    "pu-foam": no(["3m-9495le", "dic-8800ch", "3m-9448a"]),
    "epdm-foam": ok("single-only", "low-oil-short"),
    "silicone-pad": primer(),
    "fish-paper": ok("single-only", "5mil-strong-lse"),
    "mylar-pet-film": ok("single-selective", "textured-housing"),
  },
  "tesa-4965": {
    "eva-foam": ok("single-double", "low-voc-100c"),
    "pe-foam": ok("single-double", "strong-anti-stretch"),
    "pu-foam": ok("single-double", "rail-auto-fr"),
    "epdm-foam": ok("single-only", "oem-epdm-pick"),
    "silicone-pad": primer(),
    "fish-paper": ok("single-only", "ul969-100c"),
    "mylar-pet-film": ok("single-selective", "red-liner-all-round"),
  },
  "tesa-4972": {
    "eva-foam": no(["tesa-4965", "3m-9495le", "3m-9448a"]),
    "pe-foam": no(["3m-9495le", "3m-9472le", "tesa-4965"]),
    "pu-foam": no(["dic-8800ch", "3m-9448a", "tesa-4965"]),
    "epdm-foam": no(["tesa-4965", "3m-9495le"]),
    "silicone-pad": no(["tesa-4965", "3m-9495le", "3m-467mp"]),
    "fish-paper": ok("single-only", "ultra-thin-ul969"),
    "mylar-pet-film": ok("single-selective", "lcd-ultra-thin-pet"),
  },
  "tesa-8853": {
    "eva-foam": no(["tesa-8854", "3m-9448a", "tesa-4965"]),
    "pe-foam": no(["3m-9495le", "3m-9471le", "tesa-4965"]),
    "pu-foam": no(["tesa-8854", "dic-8800ch", "3m-9448a"]),
    "epdm-foam": no(["tesa-4965", "3m-9495le"]),
    "silicone-pad": no(["3m-467mp", "3m-468mp"]),
    "fish-paper": ok("single-only", "50um-260c"),
    "mylar-pet-film": ok("single-only", "fpc-high-temp"),
  },
  "tesa-8854": {
    "eva-foam": ok("single-double", "fine-thin-pad"),
    "pe-foam": no(["3m-9495le", "tesa-4965", "3m-9472le"]),
    "pu-foam": ok("single-double", "oem-foam-pick"),
    "epdm-foam": no(["tesa-4965", "3m-9495le"]),
    "silicone-pad": no(["3m-467mp", "tesa-4965", "3m-9495le"]),
    "fish-paper": ok("single-only", "260c-reflow"),
    "mylar-pet-film": ok("single-selective", "high-temp-fpc"),
  },
  "dic-8800ch": {
    "eva-foam": ok("single-double", "clean-rework"),
    "pe-foam": ok("single-double", "removable-light-load"),
    "pu-foam": ok("single-double", "reworkable-foam"),
    "epdm-foam": no(["tesa-4965", "3m-9495le"]),
    "silicone-pad": no(["3m-9495le", "tesa-4965", "3m-9448a"]),
    "fish-paper": ok("single-only", "ul969-rework"),
    "mylar-pet-film": ok("single-selective", "one-piece-removal"),
  },
  "crown-ds511": {
    "eva-foam": ok("single-double", "volume-cost-save"),
    "pe-foam": no(["crown-ds613", "3m-9495le", "tesa-4965"]),
    "pu-foam": ok("single-double", "cost-effective"),
    "epdm-foam": no(["tesa-4965", "3m-9495le"]),
    "silicone-pad": no(["crown-ds613", "3m-9448a", "3m-9495le"]),
    "fish-paper": ok("single-only", "ambient-economy"),
    "mylar-pet-film": ok("single-selective", "domestic-cost-save"),
  },
  "crown-ds613": {
    "eva-foam": ok("single-double", "120c-domestic"),
    "pe-foam": ok("single-double", "lse-economy"),
    "pu-foam": ok("single-double", "120c-anti-bleed"),
    "epdm-foam": no(["tesa-4965", "3m-9495le"]),
    "silicone-pad": primer(),
    "fish-paper": ok("single-only", "120c-covers-105c"),
    "mylar-pet-film": ok("single-selective", "mid-high-temp-domestic"),
  },
};
