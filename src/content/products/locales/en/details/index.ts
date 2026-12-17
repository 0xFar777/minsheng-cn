import { FOAM_VHB_TAPES_DETAILS_EN } from "@/content/products/locales/en/details/foam-vhb-tapes";
import { FUNCTIONAL_AND_FELT_DETAILS_EN } from "@/content/products/locales/en/details/functional-and-felt";
import { SUBSTRATES_DETAILS_EN } from "@/content/products/locales/en/details/substrates";
import { THIN_TAPES_3M_DETAILS_EN } from "@/content/products/locales/en/details/thin-tapes-3m";
import { THIN_TAPES_OTHERS_DETAILS_EN } from "@/content/products/locales/en/details/thin-tapes-others";
import type { ProductDetail } from "@/types/product";

export const PRODUCT_DETAILS_EN: Record<string, ProductDetail> = {
  ...THIN_TAPES_3M_DETAILS_EN,
  ...THIN_TAPES_OTHERS_DETAILS_EN,
  ...SUBSTRATES_DETAILS_EN,
  ...FOAM_VHB_TAPES_DETAILS_EN,
  ...FUNCTIONAL_AND_FELT_DETAILS_EN,
};
