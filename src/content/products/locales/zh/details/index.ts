import { FOAM_VHB_TAPES_DETAILS_ZH } from "@/content/products/locales/zh/details/foam-vhb-tapes";
import { FUNCTIONAL_AND_FELT_DETAILS_ZH } from "@/content/products/locales/zh/details/functional-and-felt";
import { SUBSTRATES_DETAILS_ZH } from "@/content/products/locales/zh/details/substrates";
import { THIN_TAPES_3M_DETAILS_ZH } from "@/content/products/locales/zh/details/thin-tapes-3m";
import { THIN_TAPES_OTHERS_DETAILS_ZH } from "@/content/products/locales/zh/details/thin-tapes-others";
import type { ProductDetail } from "@/types/product";

export const PRODUCT_DETAILS_ZH: Record<string, ProductDetail> = {
  ...THIN_TAPES_3M_DETAILS_ZH,
  ...THIN_TAPES_OTHERS_DETAILS_ZH,
  ...SUBSTRATES_DETAILS_ZH,
  ...FOAM_VHB_TAPES_DETAILS_ZH,
  ...FUNCTIONAL_AND_FELT_DETAILS_ZH,
};
