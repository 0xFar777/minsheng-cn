import type { ApplicationBase } from "@/types/application";

export const APPLICATION_BASES: readonly ApplicationBase[] = [
  {
    slug: "battery-pack-insulation",
    sort: 1,
    iconKey: "battery",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    coverImage: "/media/products/fish-paper/1.jpg",
    coverQuadProductIds: [
      "fish-paper",
      "mylar-pet-film",
      "pet-amber-high-temp-tape",
      "eva-foam",
    ],
    relatedProductIds: [
      "fish-paper",
      "mylar-pet-film",
      "pet-amber-high-temp-tape",
      "eva-foam",
      "pe-foam",
      "3m-9495le",
      "3m-467mp",
      "3m-9495mp",
    ],
    relatedGuideSlugs: [
      "eva-vs-pe-vs-pu-vs-epdm-foam",
      "3m-467mp-vs-468mp",
      "die-cut-cad-drawing-delivery-guide",
    ],
  },
  {
    slug: "electronics-cushioning-fpc",
    sort: 2,
    iconKey: "electronics",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    coverImage: "/media/products/silicone-pad/1.jpg",
    coverQuadProductIds: [
      "eva-foam",
      "pu-foam",
      "silicone-pad",
      "tesa-8853",
    ],
    relatedProductIds: [
      "eva-foam",
      "pu-foam",
      "silicone-pad",
      "tesa-8853",
      "tesa-8854",
      "tesa-4972",
      "pet-protective-film",
      "3m-9448a",
    ],
    relatedGuideSlugs: [
      "how-to-bond-silicone-rubber",
      "eva-vs-pe-vs-pu-vs-epdm-foam",
      "3m-9448a-vs-9080a",
    ],
  },
  {
    slug: "automotive-outdoor-sealing",
    sort: 3,
    iconKey: "automotive",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    coverImage: "/media/products/epdm-foam/1.jpg",
    coverQuadProductIds: [
      "epdm-foam",
      "3m-vhb-black",
      "3m-9495le",
      "tesa-4965",
    ],
    relatedProductIds: [
      "epdm-foam",
      "pe-foam",
      "tesa-4965",
      "3m-9495le",
      "3m-vhb-black",
      "3m-vhb-gray",
      "tesa-4952",
      "3m-1600t",
    ],
    relatedGuideSlugs: [
      "3m-9495le-vs-tesa-4965",
      "3m-vhb-selection-guide",
      "foam-double-sided-tapes-comparison",
    ],
  },
  {
    slug: "led-thermal-nameplate-masking",
    sort: 4,
    iconKey: "thermal",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    coverImage: "/media/products/thermal-tape/1.jpg",
    coverQuadProductIds: [
      "thermal-tape",
      "3m-467mp",
      "pet-green-high-temp-tape",
      "3m-8992",
    ],
    relatedProductIds: [
      "thermal-tape",
      "3m-467mp",
      "3m-468mp",
      "3m-9448a",
      "pet-green-high-temp-tape",
      "3m-8992",
      "masking-tape",
      "3m-9472le",
    ],
    relatedGuideSlugs: [
      "high-temp-masking-tapes-guide",
      "3m-467mp-vs-468mp",
      "3m-9471le-vs-9472le",
    ],
  },
];

const APPLICATION_BY_SLUG = new Map<string, ApplicationBase>(
  APPLICATION_BASES.map((app) => [app.slug, app]),
);

export function getApplicationIds(): readonly string[] {
  return APPLICATION_BASES.map((app) => app.slug);
}

export function getApplicationBase(slug: string): ApplicationBase | undefined {
  return APPLICATION_BY_SLUG.get(slug);
}
