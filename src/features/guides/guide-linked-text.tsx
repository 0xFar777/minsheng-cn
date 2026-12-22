import Link from "next/link";
import type { ReactNode } from "react";
import { localizeHref, type Locale } from "@/i18n/config";
import type { CompactProductLink } from "@/types/product";

const PRODUCT_INLINE_ALIASES: Readonly<Record<string, readonly string[]>> = {
  "3m-467mp": ["3M 467MP", "467MP"],
  "3m-468mp": ["3M 468MP", "468MP"],
  "3m-9495mp": ["3M 9495MP", "9495MP"],
  "3m-9495le": ["3M 9495LE", "9495LE"],
  "3m-9471le": ["3M 9471LE", "9471LE"],
  "3m-9472le": ["3M 9472LE", "9472LE"],
  "3m-9448a": ["3M 9448AB", "3M 9448A", "9448AB", "9448A"],
  "3m-9080a": ["3M 9080A", "9080A"],
  "3m-55236": ["3M 55236", "55236"],
  "3m-1600t": [
    "3M 1600T-08",
    "3M 1600TG",
    "3M 1600T",
    "1600T-08",
    "1600TG",
    "1600T",
  ],
  "3m-4026": ["3M 4026", "4026"],
  "3m-8992": ["3M 8992L", "3M 8992", "8992L", "8992"],
  "tesa-4965": ["tesa 4965", "4965"],
  "tesa-4972": ["tesa 4972", "4972"],
  "tesa-8853": ["tesa 8853", "8853"],
  "tesa-8854": ["tesa 8854", "8854"],
  "tesa-4952": ["tesa 4952", "4952"],
  "dic-8800ch": ["DIC #8800CH", "DIC 8800CH", "8800CH"],
  "crown-ds511": ["Crown DS511", "皇冠 DS511", "DS511"],
  "crown-ds613": ["Crown DS613", "皇冠 DS613", "DS613"],
  "3m-vhb-clear": [
    "3M VHB 4910",
    "VHB 4910",
    "VHB 透明",
    "4905 / 4910",
    "4905/4910",
    "4910",
  ],
  "3m-vhb-white": [
    "3M VHB 4950",
    "VHB 4950",
    "4920 / 4930 / 4950",
    "4920–4950",
    "4920-4950",
    "4930/4950",
    "VHB 白色",
    "4950",
  ],
  "3m-vhb-gray": [
    "3M VHB 4941",
    "VHB 4941",
    "4926 / 4936 / 4941 / 4956",
    "4926–4956",
    "4926-4956",
    "VHB 灰色",
    "4941",
  ],
  "3m-vhb-black": [
    "3M VHB 5952",
    "VHB 5952",
    "5915 / 5925 / 5952 / 5962",
    "5915P–5962P",
    "5915–5962",
    "5915-5962",
    "VHB 黑色",
    "5952",
  ],
  "eva-foam": ["EVA 泡棉", "EVA泡棉", "EVA"],
  "pe-foam": ["IXPE/XPE", "PE 泡棉", "IXPE"],
  "pu-foam": ["PU 泡棉", "PU 海绵"],
  "epdm-foam": ["EPDM 泡棉", "EPDM"],
  "silicone-pad": ["硅胶垫", "硅橡胶"],
  "fish-paper": ["青稞纸"],
  "mylar-pet-film": ["麦拉片"],
  "pet-amber-high-temp-tape": ["琥珀色 PET", "茶色 PET", "PET 琥珀"],
  "pet-green-high-temp-tape": ["绿色 PET", "绿膜"],
  "masking-tape": ["美纹纸"],
  "pet-protective-film": ["PET 保护膜"],
  "nano-gel-tape": ["纳米胶"],
};

type AliasCandidate = {
  alias: string;
  aliasLower: string;
  productId: string;
  href: string;
};

const ASCII_ALNUM_RE = /[A-Za-z0-9]/;

function hasSafeBoundaries(text: string, start: number, end: number): boolean {
  const firstChar = text[start];
  const lastChar = text[end - 1];
  if (firstChar && ASCII_ALNUM_RE.test(firstChar) && start > 0) {
    const prev = text[start - 1];
    if (prev && ASCII_ALNUM_RE.test(prev)) return false;
  }
  if (lastChar && ASCII_ALNUM_RE.test(lastChar) && end < text.length) {
    const next = text[end];
    if (next && ASCII_ALNUM_RE.test(next)) return false;
  }
  return true;
}

export function createGuideInlineLinker(
  relatedProducts: readonly Pick<CompactProductLink, "id" | "name">[],
  locale: Locale,
  maxLinks = 6,
): (text: string) => ReactNode {
  const candidates: AliasCandidate[] = [];
  const seenAliases = new Set<string>();

  for (const product of relatedProducts) {
    const href = localizeHref(locale, `/products/${product.id}`);
    const aliases = [
      product.name,
      ...(PRODUCT_INLINE_ALIASES[product.id] ?? []),
    ];
    for (const raw of aliases) {
      const alias = raw.trim();
      if (!alias || alias.length < 2) continue;
      const aliasLower = alias.toLowerCase();
      if (seenAliases.has(aliasLower)) continue;
      seenAliases.add(aliasLower);
      candidates.push({ alias, aliasLower, productId: product.id, href });
    }
  }

  candidates.sort((a, b) => b.alias.length - a.alias.length);
  const usedProductIds = new Set<string>();

  return function linkText(text: string): ReactNode {
    if (!text || candidates.length === 0 || usedProductIds.size >= maxLinks) {
      return text;
    }

    const lower = text.toLowerCase();
    const nodes: ReactNode[] = [];
    let cursor = 0;

    while (cursor < text.length && usedProductIds.size < maxLinks) {
      let bestStart = -1;
      let bestCandidate: AliasCandidate | null = null;

      for (const candidate of candidates) {
        if (usedProductIds.has(candidate.productId)) continue;
        let searchFrom = cursor;
        while (searchFrom < lower.length) {
          const idx = lower.indexOf(candidate.aliasLower, searchFrom);
          if (idx === -1) break;
          const end = idx + candidate.alias.length;
          if (hasSafeBoundaries(text, idx, end)) {
            if (
              bestStart === -1 ||
              idx < bestStart ||
              (idx === bestStart &&
                bestCandidate &&
                candidate.alias.length > bestCandidate.alias.length)
            ) {
              bestStart = idx;
              bestCandidate = candidate;
            }
            break;
          }
          searchFrom = idx + 1;
        }
      }

      if (bestStart === -1 || !bestCandidate) {
        break;
      }

      const end = bestStart + bestCandidate.alias.length;
      if (bestStart > cursor) {
        nodes.push(text.slice(cursor, bestStart));
      }
      usedProductIds.add(bestCandidate.productId);
      nodes.push(
        <Link
          key={`${bestCandidate.productId}-${bestStart}`}
          href={bestCandidate.href}
          className="font-medium text-accent-text underline decoration-accent/35 underline-offset-2 transition-colors hover:text-accent hover:decoration-accent"
        >
          {text.slice(bestStart, end)}
        </Link>,
      );
      cursor = end;
    }

    if (nodes.length === 0) return text;
    if (cursor < text.length) {
      nodes.push(text.slice(cursor));
    }
    return nodes;
  };
}
