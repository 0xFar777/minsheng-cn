import type { TFunction } from "i18next";
import { getCompanyName } from "@/content/site/company";
import type { Locale } from "@/i18n/config";
import type { LocalizedProduct, ProductDetail } from "@/types/product";

export type FactoryBindingVariant =
  | "ThinTape"
  | "Silicone"
  | "Substrate"
  | "FinishedOem"
  | "FinishedCustom";

export function getFactoryBindingVariant(
  product: Pick<LocalizedProduct, "template" | "id" | "brand">,
): FactoryBindingVariant {
  if (product.template === "thin-tape") return "ThinTape";
  if (product.id === "silicone-pad") return "Silicone";
  if (product.template === "substrate") return "Substrate";
  if (product.brand !== "die-cut") return "FinishedOem";
  return "FinishedCustom";
}

export function formatProductHeading(
  product: Pick<LocalizedProduct, "brand">,
  detail: Pick<ProductDetail, "title">,
  t: TFunction<"common">,
): string {
  if (product.brand !== "die-cut") {
    return t("productDetail.oemHeadingFormat", { title: detail.title });
  }
  return detail.title;
}

export function buildHeroConverterLine(
  product: Pick<LocalizedProduct, "template" | "id" | "brand" | "name">,
  locale: Locale,
  t: TFunction<"common">,
): string {
  const variant = getFactoryBindingVariant(product);
  return t(`productDetail.heroConverterLine${variant}`, {
    company: getCompanyName(locale),
    name: product.name,
  });
}
