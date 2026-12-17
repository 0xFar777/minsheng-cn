import type {
  DetailTemplate,
  ProductBase,
  ProductBrand,
  ProductGroupBase,
  ProductGroupId,
} from "@/types/product";

export const PRODUCT_GROUP_BASES: readonly ProductGroupBase[] = [
  { id: "die-cut-materials", sort: 1 },
  { id: "tissue-nonwoven-tapes", sort: 2 },
  { id: "transfer-tapes", sort: 3 },
  { id: "film-tapes", sort: 4 },
  { id: "foam-tapes", sort: 5 },
  { id: "vhb-tapes", sort: 6 },
  { id: "nano-gel-tapes", sort: 7 },
  { id: "functional-tapes", sort: 8 },
];

function buildProductPhotos(productId: string, count = 4): readonly string[] {
  return Array.from(
    { length: count },
    (_, idx) => `/media/products/${productId}/${idx + 1}.jpg`,
  );
}

type RawProductDef = {
  id: string;
  catalogNo: number;
  group: ProductGroupId;
  brand: ProductBrand;
  template: DetailTemplate;
  hasPhotos?: boolean;
  photoCount?: number;
};

const RAW_PRODUCTS: readonly RawProductDef[] = [
  // 1. Tissue / Non-Woven Double-Sided Tapes (8 models · Template A)
  {
    id: "3m-9448a",
    catalogNo: 1,
    group: "tissue-nonwoven-tapes",
    brand: "3M",
    template: "thin-tape",
    hasPhotos: true,
  },
  {
    id: "3m-9080a",
    catalogNo: 2,
    group: "tissue-nonwoven-tapes",
    brand: "3M",
    template: "thin-tape",
    hasPhotos: true,
  },
  {
    id: "3m-55236",
    catalogNo: 3,
    group: "tissue-nonwoven-tapes",
    brand: "3M",
    template: "thin-tape",
    hasPhotos: true,
  },
  {
    id: "tesa-8853",
    catalogNo: 14,
    group: "tissue-nonwoven-tapes",
    brand: "tesa",
    template: "thin-tape",
    hasPhotos: true,
  },
  {
    id: "tesa-8854",
    catalogNo: 15,
    group: "tissue-nonwoven-tapes",
    brand: "tesa",
    template: "thin-tape",
    hasPhotos: true,
  },
  {
    id: "dic-8800ch",
    catalogNo: 16,
    group: "tissue-nonwoven-tapes",
    brand: "DIC",
    template: "thin-tape",
    hasPhotos: true,
  },
  {
    id: "crown-ds511",
    catalogNo: 17,
    group: "tissue-nonwoven-tapes",
    brand: "crown",
    template: "thin-tape",
    hasPhotos: true,
  },
  {
    id: "crown-ds613",
    catalogNo: 18,
    group: "tissue-nonwoven-tapes",
    brand: "crown",
    template: "thin-tape",
    hasPhotos: true,
  },

  // 2. Carrierless Transfer Tapes (4 models · Template A)
  {
    id: "3m-467mp",
    catalogNo: 5,
    group: "transfer-tapes",
    brand: "3M",
    template: "thin-tape",
    hasPhotos: true,
  },
  {
    id: "3m-468mp",
    catalogNo: 6,
    group: "transfer-tapes",
    brand: "3M",
    template: "thin-tape",
    hasPhotos: true,
  },
  {
    id: "3m-9471le",
    catalogNo: 7,
    group: "transfer-tapes",
    brand: "3M",
    template: "thin-tape",
    hasPhotos: true,
  },
  {
    id: "3m-9472le",
    catalogNo: 10,
    group: "transfer-tapes",
    brand: "3M",
    template: "thin-tape",
    hasPhotos: true,
  },

  // 3. PET Film Double-Sided Tapes (4 models · Template A)
  {
    id: "3m-9495le",
    catalogNo: 8,
    group: "film-tapes",
    brand: "3M",
    template: "thin-tape",
    hasPhotos: true,
  },
  {
    id: "3m-9495mp",
    catalogNo: 9,
    group: "film-tapes",
    brand: "3M",
    template: "thin-tape",
    hasPhotos: true,
  },
  {
    id: "tesa-4965",
    catalogNo: 12,
    group: "film-tapes",
    brand: "tesa",
    template: "thin-tape",
    hasPhotos: true,
  },
  {
    id: "tesa-4972",
    catalogNo: 13,
    group: "film-tapes",
    brand: "tesa",
    template: "thin-tape",
    hasPhotos: true,
  },

  // 4. Finished Foam Double-Sided Tapes (3 models · Template C)
  {
    id: "tesa-4952",
    catalogNo: 11,
    group: "foam-tapes",
    brand: "tesa",
    template: "finished",
    hasPhotos: true,
  },
  {
    id: "3m-1600t",
    catalogNo: 29,
    group: "foam-tapes",
    brand: "3M",
    template: "finished",
    hasPhotos: true,
  },
  {
    id: "3m-4026",
    catalogNo: 30,
    group: "foam-tapes",
    brand: "3M",
    template: "finished",
    hasPhotos: true,
  },

  // 5. 3M VHB Structural Tapes (4 color series · Template C)
  {
    id: "3m-vhb-clear",
    catalogNo: 31,
    group: "vhb-tapes",
    brand: "3M",
    template: "finished",
    hasPhotos: true,
  },
  {
    id: "3m-vhb-white",
    catalogNo: 32,
    group: "vhb-tapes",
    brand: "3M",
    template: "finished",
    hasPhotos: true,
  },
  {
    id: "3m-vhb-gray",
    catalogNo: 33,
    group: "vhb-tapes",
    brand: "3M",
    template: "finished",
    hasPhotos: true,
  },
  {
    id: "3m-vhb-black",
    catalogNo: 34,
    group: "vhb-tapes",
    brand: "3M",
    template: "finished",
    hasPhotos: true,
  },

  // 6. Removable Nano Gel Tape (1 model · Template C)
  {
    id: "nano-gel-tape",
    catalogNo: 35,
    group: "nano-gel-tapes",
    brand: "die-cut",
    template: "finished",
    hasPhotos: true,
  },

  // 7. Thermal, High-Temp Masking & Protective Films (6 models · Template C)
  {
    id: "thermal-tape",
    catalogNo: 36,
    group: "functional-tapes",
    brand: "die-cut",
    template: "finished",
    hasPhotos: true,
  },
  {
    id: "pet-amber-high-temp-tape",
    catalogNo: 37,
    group: "functional-tapes",
    brand: "die-cut",
    template: "finished",
    hasPhotos: true,
  },
  {
    id: "pet-green-high-temp-tape",
    catalogNo: 38,
    group: "functional-tapes",
    brand: "die-cut",
    template: "finished",
    hasPhotos: true,
  },
  {
    id: "3m-8992",
    catalogNo: 39,
    group: "functional-tapes",
    brand: "3M",
    template: "finished",
    hasPhotos: true,
  },
  {
    id: "masking-tape",
    catalogNo: 40,
    group: "functional-tapes",
    brand: "die-cut",
    template: "finished",
    hasPhotos: true,
  },
  {
    id: "pet-protective-film",
    catalogNo: 41,
    group: "functional-tapes",
    brand: "die-cut",
    template: "finished",
    hasPhotos: true,
  },

  // 8. Foams, Silicone & Functional Die-Cut Materials (7 Template B + 1 Template C)
  {
    id: "eva-foam",
    catalogNo: 22,
    group: "die-cut-materials",
    brand: "die-cut",
    template: "substrate",
    hasPhotos: true,
  },
  {
    id: "pe-foam",
    catalogNo: 23,
    group: "die-cut-materials",
    brand: "die-cut",
    template: "substrate",
    hasPhotos: true,
  },
  {
    id: "pu-foam",
    catalogNo: 24,
    group: "die-cut-materials",
    brand: "die-cut",
    template: "substrate",
    hasPhotos: true,
  },
  {
    id: "epdm-foam",
    catalogNo: 25,
    group: "die-cut-materials",
    brand: "die-cut",
    template: "substrate",
    hasPhotos: true,
  },
  {
    id: "silicone-pad",
    catalogNo: 26,
    group: "die-cut-materials",
    brand: "die-cut",
    template: "substrate",
    hasPhotos: true,
  },
  {
    id: "fish-paper",
    catalogNo: 27,
    group: "die-cut-materials",
    brand: "die-cut",
    template: "substrate",
    hasPhotos: true,
  },
  {
    id: "mylar-pet-film",
    catalogNo: 28,
    group: "die-cut-materials",
    brand: "die-cut",
    template: "substrate",
    hasPhotos: true,
  },
  {
    id: "oil-absorbing-felt",
    catalogNo: 42,
    group: "die-cut-materials",
    brand: "die-cut",
    template: "finished",
    hasPhotos: true,
  },
];

export const PRODUCT_BASES: readonly ProductBase[] = RAW_PRODUCTS.map(
  ({ hasPhotos, photoCount, ...rest }, idx) => ({
    ...rest,
    sort: idx + 1,
    images: hasPhotos ? buildProductPhotos(rest.id, photoCount) : [],
  }),
);

export const HERO_HOT_PRODUCT_SPECS: ReadonlyArray<{
  id: string;
  photoIndex: number;
}> = [
  { id: "eva-foam", photoIndex: 0 },
  { id: "3m-1600t", photoIndex: 0 },
  { id: "3m-vhb-white", photoIndex: 0 },
  { id: "fish-paper", photoIndex: 0 },
  { id: "3m-9448a", photoIndex: 0 },
];

export const HOME_FEATURED_PRODUCT_IDS: readonly string[] = [
  "eva-foam",
  "pe-foam",
  "fish-paper",
  "3m-9448a",
  "3m-9080a",
  "3m-55236",
  "3m-467mp",
  "3m-9495le",
  "3m-9495mp",
  "3m-1600t",
  "3m-vhb-black",
  "masking-tape",
  "crown-ds613",
  "tesa-4965",
  "tesa-4972",
  "pet-protective-film",
];

const PRODUCT_BY_ID = new Map<string, ProductBase>(
  PRODUCT_BASES.map((p) => [p.id, p]),
);

const GROUP_BY_ID = new Map<ProductGroupId, ProductGroupBase>(
  PRODUCT_GROUP_BASES.map((g) => [g.id, g]),
);

export function getProductBase(id: string): ProductBase | undefined {
  return PRODUCT_BY_ID.get(id);
}

export function getProductGroupBase(
  id: ProductGroupId,
): ProductGroupBase | undefined {
  return GROUP_BY_ID.get(id);
}

export function getProductIds(): readonly string[] {
  return PRODUCT_BASES.map((p) => p.id);
}

export function getProductGroupIds(): readonly ProductGroupId[] {
  return PRODUCT_GROUP_BASES.map((g) => g.id);
}

export function isProductGroupId(value: string): value is ProductGroupId {
  return GROUP_BY_ID.has(value as ProductGroupId);
}
