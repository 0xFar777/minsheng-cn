import { TOTAL_GUIDES } from "@/content/site/counts";
import type { GuideBase } from "@/types/guide";

export const GUIDE_BASES: readonly GuideBase[] = [
  {
    slug: "3m-467mp-vs-468mp",
    sort: 1,
    topic: "comparison",
    publishedAt: "2026-12-15",
    updatedAt: "2026-12-22",
    coverImage: "/media/products/3m-467mp/1.jpg",
    coverPair: {
      leftProductId: "3m-467mp",
      rightProductId: "3m-468mp",
      badge: "VS",
    },
    relatedProductIds: [
      "3m-467mp",
      "3m-468mp",
      "3m-9495mp",
      "3m-9472le",
      "3m-9471le",
    ],
    relatedGuideSlugs: [
      "3m-9471le-vs-9472le",
      "die-cut-cad-drawing-delivery-guide",
    ],
  },
  {
    slug: "3m-9495le-vs-tesa-4965",
    sort: 2,
    topic: "comparison",
    publishedAt: "2026-12-15",
    updatedAt: "2026-12-22",
    coverImage: "/media/products/3m-9495le/1.jpg",
    coverPair: {
      leftProductId: "3m-9495le",
      rightProductId: "tesa-4965",
      badge: "VS",
    },
    relatedProductIds: [
      "3m-9495le",
      "tesa-4965",
      "3m-9472le",
      "3m-9495mp",
      "epdm-foam",
    ],
    relatedGuideSlugs: ["3m-9471le-vs-9472le", "eva-vs-pe-vs-pu-vs-epdm-foam"],
  },
  {
    slug: "how-to-bond-silicone-rubber",
    sort: 3,
    topic: "bonding",
    publishedAt: "2026-12-15",
    updatedAt: "2026-12-22",
    coverImage: "/media/products/silicone-pad/1.jpg",
    coverPair: {
      leftProductId: "silicone-pad",
      rightProductId: "3m-9448a",
      badge: "+",
    },
    relatedProductIds: [
      "silicone-pad",
      "3m-9448a",
      "3m-9495le",
      "3m-9472le",
      "tesa-4965",
      "3m-467mp",
      "3m-468mp",
      "crown-ds613",
    ],
    relatedGuideSlugs: ["3m-467mp-vs-468mp", "3m-9495le-vs-tesa-4965"],
  },
  {
    slug: "3m-9448a-vs-9080a",
    sort: 4,
    topic: "comparison",
    publishedAt: "2026-12-15",
    updatedAt: "2026-12-22",
    coverImage: "/media/products/3m-9448a/1.jpg",
    coverPair: {
      leftProductId: "3m-9448a",
      rightProductId: "3m-9080a",
      badge: "VS",
    },
    relatedProductIds: [
      "3m-9448a",
      "3m-9080a",
      "3m-55236",
      "crown-ds511",
      "crown-ds613",
      "3m-9495le",
      "tesa-8853",
      "tesa-8854",
    ],
    relatedGuideSlugs: ["3m-9495le-vs-tesa-4965", "tesa-8853-vs-8854"],
  },
  {
    slug: "3m-vhb-selection-guide",
    sort: 5,
    topic: "comparison",
    publishedAt: "2026-12-15",
    updatedAt: "2026-12-22",
    coverImage: "/media/products/3m-vhb-white/1.jpg",
    coverQuad: {
      productIds: [
        "3m-vhb-white",
        "3m-vhb-gray",
        "3m-vhb-black",
        "3m-vhb-clear",
      ],
      badge: "VS",
    },
    relatedProductIds: [
      "3m-vhb-clear",
      "3m-vhb-white",
      "3m-vhb-gray",
      "3m-vhb-black",
      "3m-9495le",
      "3m-1600t",
      "nano-gel-tape",
    ],
    relatedGuideSlugs: [
      "foam-double-sided-tapes-comparison",
      "die-cut-cad-drawing-delivery-guide",
    ],
  },
  {
    slug: "eva-vs-pe-vs-pu-vs-epdm-foam",
    sort: 6,
    topic: "bonding",
    publishedAt: "2026-12-15",
    updatedAt: "2026-12-22",
    coverImage: "/media/products/eva-foam/1.jpg",
    coverQuad: {
      productIds: ["eva-foam", "pe-foam", "pu-foam", "epdm-foam"],
      badge: "VS",
    },
    relatedProductIds: [
      "eva-foam",
      "pe-foam",
      "pu-foam",
      "epdm-foam",
      "3m-9448a",
      "3m-9495le",
      "tesa-4965",
      "dic-8800ch",
      "oil-absorbing-felt",
    ],
    relatedGuideSlugs: [
      "3m-9495le-vs-tesa-4965",
      "die-cut-cad-drawing-delivery-guide",
    ],
  },
  {
    slug: "3m-9471le-vs-9472le",
    sort: 7,
    topic: "comparison",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-22",
    coverImage: "/media/products/3m-9471le/1.jpg",
    coverPair: {
      leftProductId: "3m-9471le",
      rightProductId: "3m-9472le",
      badge: "VS",
    },
    relatedProductIds: [
      "3m-9471le",
      "3m-9472le",
      "3m-9495le",
      "3m-468mp",
      "pe-foam",
      "epdm-foam",
    ],
    relatedGuideSlugs: ["3m-9495le-vs-tesa-4965", "3m-467mp-vs-468mp"],
  },
  {
    slug: "high-temp-masking-tapes-guide",
    sort: 8,
    topic: "comparison",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-22",
    coverImage: "/media/products/pet-green-high-temp-tape/1.jpg",
    coverQuad: {
      productIds: [
        "pet-amber-high-temp-tape",
        "pet-green-high-temp-tape",
        "3m-8992",
        "masking-tape",
      ],
      badge: "VS",
    },
    relatedProductIds: [
      "pet-amber-high-temp-tape",
      "pet-green-high-temp-tape",
      "3m-8992",
      "masking-tape",
      "pet-protective-film",
      "thermal-tape",
    ],
    relatedGuideSlugs: [
      "tesa-8853-vs-8854",
      "die-cut-cad-drawing-delivery-guide",
    ],
  },
  {
    slug: "foam-double-sided-tapes-comparison",
    sort: 9,
    topic: "comparison",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-22",
    coverImage: "/media/products/3m-1600t/1.jpg",
    coverQuad: {
      productIds: ["3m-1600t", "tesa-4952", "3m-4026", "3m-vhb-white"],
      badge: "VS",
    },
    relatedProductIds: [
      "3m-1600t",
      "tesa-4952",
      "3m-4026",
      "3m-vhb-white",
      "3m-vhb-gray",
      "3m-vhb-black",
    ],
    relatedGuideSlugs: [
      "3m-vhb-selection-guide",
      "eva-vs-pe-vs-pu-vs-epdm-foam",
    ],
  },
  {
    slug: "die-cut-cad-drawing-delivery-guide",
    sort: 10,
    topic: "converting",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-22",
    coverImage: "/media/products/3m-9448a/1.jpg",
    coverQuad: {
      productIds: [
        "3m-9448a",
        "eva-foam",
        "mylar-pet-film",
        "pet-protective-film",
      ],
      badge: "+",
    },
    relatedProductIds: [
      "3m-9448a",
      "eva-foam",
      "mylar-pet-film",
      "pet-protective-film",
      "3m-467mp",
      "fish-paper",
      "oil-absorbing-felt",
      "tesa-8853",
      "3m-9471le",
      "3m-8992",
    ],
    relatedGuideSlugs: [
      "eva-vs-pe-vs-pu-vs-epdm-foam",
      "fish-paper-vs-mylar-pet-insulation",
    ],
  },
  {
    slug: "tesa-8853-vs-8854",
    sort: 11,
    topic: "comparison",
    publishedAt: "2026-12-21",
    updatedAt: "2026-12-22",
    coverImage: "/media/products/tesa-8853/1.jpg",
    coverPair: {
      leftProductId: "tesa-8853",
      rightProductId: "tesa-8854",
      badge: "VS",
    },
    relatedProductIds: [
      "tesa-8853",
      "tesa-8854",
      "tesa-4972",
      "tesa-4965",
      "3m-9495le",
      "3m-9448a",
    ],
    relatedGuideSlugs: ["3m-9448a-vs-9080a", "3m-9495le-vs-tesa-4965"],
  },
  {
    slug: "fish-paper-vs-mylar-pet-insulation",
    sort: 12,
    topic: "comparison",
    publishedAt: "2026-12-21",
    updatedAt: "2026-12-22",
    coverImage: "/media/products/fish-paper/1.jpg",
    coverPair: {
      leftProductId: "fish-paper",
      rightProductId: "mylar-pet-film",
      badge: "VS",
    },
    relatedProductIds: [
      "fish-paper",
      "mylar-pet-film",
      "3m-9495le",
      "3m-9495mp",
      "3m-468mp",
      "tesa-4965",
      "tesa-4972",
      "pet-amber-high-temp-tape",
    ],
    relatedGuideSlugs: [
      "3m-467mp-vs-468mp",
      "die-cut-cad-drawing-delivery-guide",
    ],
  },
];

const GUIDE_BY_SLUG = new Map<string, GuideBase>(
  GUIDE_BASES.map((guide) => [guide.slug, guide]),
);

if (GUIDE_BASES.length !== TOTAL_GUIDES) {
  throw new Error(
    `TOTAL_GUIDES (${TOTAL_GUIDES}) does not match GUIDE_BASES.length (${GUIDE_BASES.length})`,
  );
}

export function getGuideIds(): readonly string[] {
  return GUIDE_BASES.map((guide) => guide.slug);
}

export function getGuideBase(slug: string): GuideBase | undefined {
  return GUIDE_BY_SLUG.get(slug);
}
