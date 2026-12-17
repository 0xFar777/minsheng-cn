import { FOAM_VHB_TAPES_DETAILS_TH } from "@/content/products/locales/th/details/foam-vhb-tapes";
import { FUNCTIONAL_AND_FELT_DETAILS_TH } from "@/content/products/locales/th/details/functional-and-felt";
import { SUBSTRATES_DETAILS_TH } from "@/content/products/locales/th/details/substrates";
import { THIN_TAPES_3M_DETAILS_TH } from "@/content/products/locales/th/details/thin-tapes-3m";
import { THIN_TAPES_OTHERS_DETAILS_TH } from "@/content/products/locales/th/details/thin-tapes-others";
import type { ProductDetail } from "@/types/product";

export const PRODUCT_DETAILS_TH: Record<string, ProductDetail> = {
  ...THIN_TAPES_3M_DETAILS_TH,
  ...THIN_TAPES_OTHERS_DETAILS_TH,
  ...SUBSTRATES_DETAILS_TH,
  ...FOAM_VHB_TAPES_DETAILS_TH,
  ...FUNCTIONAL_AND_FELT_DETAILS_TH,
};
