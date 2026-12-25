import {
  TOTAL_APPLICATIONS,
  TOTAL_GUIDES,
  TOTAL_PRODUCTS,
} from "@/content/site/counts";
import type { Locale } from "@/i18n/config";

type PageSeo = {
  title: string;
  description: string;
  keywords: string;
};

export const brandNameByLocale: Record<Locale, string> = {
  zh: "深圳市闽盛科技有限公司",
};

export const shortBrandByLocale: Record<Locale, string> = {
  zh: "闽盛科技",
};

export const homeSeoByLocale: Record<Locale, PageSeo> = {
  zh: {
    title: "深圳模切厂_电子辅料EVA泡棉双面胶定制 - 深圳市闽盛科技有限公司",
    description:
      "深圳市闽盛科技有限公司，深圳宝安源头模切厂，10台设备5条产线日产80万件，直供EVA泡棉、3M 1600T、3M VHB/9448A双面胶、导热胶、硅胶脚垫、PET保护膜与青稞纸垫片，3–5天打样、7天内交货。",
    keywords:
      "深圳模切厂,电子辅料模切,EVA泡棉模切,3M双面胶模切,深圳模切加工定制,深圳市闽盛科技有限公司",
  },
};

export const privacySeoByLocale: Record<Locale, PageSeo> = {
  zh: {
    title: "隐私政策 - 深圳市闽盛科技有限公司",
    description:
      "深圳市闽盛科技有限公司企业官网隐私政策，说明商务联系信息、CAD/PDF图纸与实物样品的保密范围、存储期限及客户查阅删除权利。",
    keywords: "深圳市闽盛科技有限公司,隐私政策,CAD图纸保密",
  },
};

export const productsSeoByLocale: Record<Locale, PageSeo> = {
  zh: {
    title: `全部 ${TOTAL_PRODUCTS} 款模切产品与双面胶目录`,
    description: `浏览深圳闽盛科技 8 大类共 ${TOTAL_PRODUCTS} 款模切产品：3M/tesa/DIC 双面胶、VHB 结构胶、EVA/PE/PU/EPDM 泡棉、硅胶垫与绝缘膜，支持来图定制与3–5天打样。`,
    keywords:
      "模切产品目录,3M双面胶,德莎tesa胶带,DIC双面胶,VHB结构胶,EVA泡棉模切,硅胶脚垫,青稞纸垫片",
  },
};

export const guidesSeoByLocale: Record<Locale, PageSeo> = {
  zh: {
    title: "电子辅料模切选型与对比指南 - 闽盛科技",
    description: `汇总 ${TOTAL_GUIDES} 篇模切选型：467MP/468MP、9495LE/4965、VHB、8853/8854 回流焊、青稞纸/麦拉片绝缘、泡棉与 CAD。`,
    keywords:
      "双面胶选型指南,3M 467MP与468MP区别,3M 9495LE与tesa 4965对比,VHB胶带选型,硅胶背胶底涂,模切CAD图纸",
  },
};

export const capabilitiesSeoByLocale: Record<Locale, PageSeo> = {
  zh: {
    title: "模切加工、复胶贴合与分切工艺实力 - 闽盛科技",
    description:
      "深圳宝安源头模切厂：10台设备5条产线日产80万件，自主完成半断全断模切、多轴复胶贴合、母卷分条与排废包装，3–5天打样、7天内交付。",
    keywords:
      "深圳模切加工,复胶贴合,母卷分条,半断排废模切,异形冲型定制,深圳市闽盛科技有限公司",
  },
};

export const aboutSeoByLocale: Record<Locale, PageSeo> = {
  zh: {
    title: "关于我们 - 深圳市闽盛科技有限公司 | 独立模切加工厂",
    description:
      "深圳市闽盛科技有限公司，深圳宝安独立精密模切厂（10台设备、5条产线、日产80万件），厂内四步品控与批次追溯，可随单提供上游原材 RoHS、REACH、TDS 与 SGS 报告。",
    keywords:
      "深圳市闽盛科技有限公司,关于闽盛科技,深圳宝安模切厂,模切品控流程,模切源头工厂",
  },
};

export const contactSeoByLocale: Record<Locale, PageSeo> = {
  zh: {
    title: "联系工厂与打样报价流程 - 闽盛科技",
    description:
      "直连深圳闽盛模切工厂：微信、电话或邮箱快速核价，CAD图纸严格保密，打样3–5天、大货7天内交付，常备料样试贴、来图按图核价，支持开具增值税发票。",
    keywords:
      "深圳模切厂联系方式,模切打样报价,来图模切报价,深圳宝安模切厂,深圳市闽盛科技有限公司",
  },
};

export const applicationsSeoByLocale: Record<Locale, PageSeo> = {
  zh: {
    title: "行业模切应用方案：电池、电子、密封、LED 散热与遮蔽 - 闽盛科技",
    description: `按 ${TOTAL_APPLICATIONS} 大行业工况匹配模切方案：锂电池青稞纸与麦拉绝缘、消费电子泡棉与 260°C 回流焊 FPC、户外 EPDM 密封、LED 导热散热、金属铭板背胶与高温烤漆遮蔽，支持3–5天来图打样。`,
    keywords:
      "锂电池绝缘模切,消费电子泡棉,FPC回流焊高温胶带,户外EPDM防水密封,LED导热双面胶,铭牌背胶高温遮蔽",
  },
};
