import type { Locale } from "@/i18n/config";
import type { ProductGroupId } from "@/types/product";

type FooterCategoryLink = {
  id: ProductGroupId;
  label: string;
};

type FooterProductLink = {
  id: string;
  label: string;
};

type FooterGuideLink = {
  slug: string;
  label: string;
};

export const footerCategoriesByLocale: Record<
  Locale,
  readonly FooterCategoryLink[]
> = {
  zh: [
    { id: "die-cut-materials", label: "泡棉、硅胶与功能模切件" },
    { id: "tissue-nonwoven-tapes", label: "棉纸 / 无纺布双面胶带" },
    { id: "transfer-tapes", label: "无基材转移胶" },
    { id: "film-tapes", label: "PET 薄膜双面胶" },
    { id: "foam-tapes", label: "泡棉双面胶" },
    { id: "vhb-tapes", label: "VHB 结构胶带" },
    { id: "nano-gel-tapes", label: "可移凝胶胶带" },
    { id: "functional-tapes", label: "高温、导热与保护膜" },
  ],
};

export const footerPopularProductsByLocale: Record<
  Locale,
  readonly FooterProductLink[]
> = {
  zh: [
    { id: "3m-9448a", label: "3M 9448A" },
    { id: "3m-467mp", label: "3M 467MP" },
    { id: "3m-9495le", label: "3M 9495LE" },
    { id: "tesa-4965", label: "tesa 4965" },
    { id: "dic-8800ch", label: "DIC 8800CH" },
    { id: "3m-vhb-black", label: "3M VHB 5952 系列（喷粉）" },
    { id: "eva-foam", label: "EVA 泡棉" },
    { id: "silicone-pad", label: "硅胶垫" },
    { id: "tesa-8853", label: "tesa 8853（260°C 回流焊）" },
    { id: "tesa-8854", label: "tesa 8854（100μm 无纺布）" },
    { id: "3m-8992", label: "3M 8992（204°C 高温绿胶）" },
    { id: "thermal-tape", label: "玻纤导热双面胶" },
  ],
};

export const footerGuidesByLocale: Record<Locale, readonly FooterGuideLink[]> =
  {
    zh: [
      { slug: "3m-467mp-vs-468mp", label: "3M 467MP vs 468MP 转移胶对比" },
      { slug: "3m-9495le-vs-tesa-4965", label: "3M 9495LE vs tesa 4965 对比" },
      { slug: "3m-9448a-vs-9080a", label: "3M 9448A vs 9080A 棉纸胶选型" },
      {
        slug: "3m-vhb-selection-guide",
        label: "3M VHB 4910/4950/4941/5952 选型",
      },
      {
        slug: "eva-vs-pe-vs-pu-vs-epdm-foam",
        label: "EVA / PE / PU / EPDM 泡棉对比",
      },
      {
        slug: "how-to-bond-silicone-rubber",
        label: "硅胶垫背胶与底涂选型指南",
      },
      { slug: "high-temp-masking-tapes-guide", label: "高温遮蔽胶带选型对比" },
      { slug: "3m-9471le-vs-9472le", label: "3M 9471LE vs 9472LE 选型对比" },
      {
        slug: "foam-double-sided-tapes-comparison",
        label: "泡棉双面胶带选型对比指南",
      },
      {
        slug: "die-cut-cad-drawing-delivery-guide",
        label: "模切 CAD 与交付形态指南",
      },
      { slug: "tesa-8853-vs-8854", label: "tesa 8853 vs 8854 回流焊对比" },
      {
        slug: "fish-paper-vs-mylar-pet-insulation",
        label: "青稞纸 vs 阻燃麦拉片选型",
      },
      {
        slug: "die-cut-masking-dots-powder-coating-pcb-guide",
        label: "高温遮蔽模切圆点指南",
      },
      {
        slug: "3m-tesa-tape-equivalents-cost-down-guide",
        label: "3M / tesa 同级替代与降本选型",
      },
    ],
  };
