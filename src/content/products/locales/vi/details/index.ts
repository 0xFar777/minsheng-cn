import { FOAM_VHB_TAPES_DETAILS_VI } from "@/content/products/locales/vi/details/foam-vhb-tapes";
import { FUNCTIONAL_AND_FELT_DETAILS_VI } from "@/content/products/locales/vi/details/functional-and-felt";
import { SUBSTRATES_DETAILS_VI } from "@/content/products/locales/vi/details/substrates";
import { THIN_TAPES_3M_DETAILS_VI } from "@/content/products/locales/vi/details/thin-tapes-3m";
import { THIN_TAPES_OTHERS_DETAILS_VI } from "@/content/products/locales/vi/details/thin-tapes-others";
import type { ProductDetail } from "@/types/product";

export const PRODUCT_DETAILS_VI: Record<string, ProductDetail> = {
  ...THIN_TAPES_3M_DETAILS_VI,
  ...THIN_TAPES_OTHERS_DETAILS_VI,
  ...SUBSTRATES_DETAILS_VI,
  ...FOAM_VHB_TAPES_DETAILS_VI,
  ...FUNCTIONAL_AND_FELT_DETAILS_VI,
};
