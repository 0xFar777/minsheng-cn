import { FOAM_VHB_TAPES_DETAILS_ZH_TW } from "@/content/products/locales/zh-tw/details/foam-vhb-tapes";
import { FUNCTIONAL_AND_FELT_DETAILS_ZH_TW } from "@/content/products/locales/zh-tw/details/functional-and-felt";
import { SUBSTRATES_DETAILS_ZH_TW } from "@/content/products/locales/zh-tw/details/substrates";
import { THIN_TAPES_3M_DETAILS_ZH_TW } from "@/content/products/locales/zh-tw/details/thin-tapes-3m";
import { THIN_TAPES_OTHERS_DETAILS_ZH_TW } from "@/content/products/locales/zh-tw/details/thin-tapes-others";
import type { ProductDetail } from "@/types/product";

export const PRODUCT_DETAILS_ZH_TW: Record<string, ProductDetail> = {
  ...THIN_TAPES_3M_DETAILS_ZH_TW,
  ...THIN_TAPES_OTHERS_DETAILS_ZH_TW,
  ...SUBSTRATES_DETAILS_ZH_TW,
  ...FOAM_VHB_TAPES_DETAILS_ZH_TW,
  ...FUNCTIONAL_AND_FELT_DETAILS_ZH_TW,
};
