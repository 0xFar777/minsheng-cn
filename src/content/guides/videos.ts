import type { ResolvedGuideVideo } from "@/types/guide";

const UPLOAD_DATE = "2026-12-31T14:00:00+08:00";

// 国内站 14 篇带视频选型指南全量登记（MP4 托管于腾讯云 COS + CDN：NEXT_PUBLIC_VIDEO_CDN_BASE + videoPath）。
const GUIDE_VIDEOS: Record<string, ResolvedGuideVideo> = {
  "3m-467mp-vs-468mp": {
    id: "guide-video",
    videoPath: "/guides/videos/3m-467mp-vs-468mp.mp4",
    posterImage: "/media/guides/videos/3m-467mp-vs-468mp.jpg",
    durationIso: "PT43S",
    durationLabel: "0:43",
    uploadDate: UPLOAD_DATE,
    inLanguage: "zh-CN",
    title: "43 秒看懂 3M 467MP vs 468MP 选型差异",
    summary:
      "同款 3M 200MP 胶系，从厚度间隙、粗面浸润、90° 钢板剥离力、击穿电压、耐温剪切到模切排废 6 维对比。",
    chapters: [
      {
        startSeconds: 0,
        endSeconds: 4,
        label: "同款 3M 200MP 胶，为何厚薄差这么多",
      },
      {
        startSeconds: 4,
        endSeconds: 31,
        label: "6 维参数对比：2 mil vs 5 mil",
      },
      {
        startSeconds: 31,
        endSeconds: 34,
        label: "两种例外工况：改用 9472LE / 9495MP",
      },
      {
        startSeconds: 34,
        endSeconds: 39,
        label: "选型结论：按表面纹理与间隙选",
      },
    ],
  },
  "3m-9495le-vs-tesa-4965": {
    id: "guide-video",
    videoPath: "/guides/videos/3m-9495le-vs-tesa-4965.mp4",
    posterImage: "/media/guides/videos/3m-9495le-vs-tesa-4965.jpg",
    durationIso: "PT43S",
    durationLabel: "0:43",
    uploadDate: UPLOAD_DATE,
    inLanguage: "zh-CN",
    title: "43 秒看懂 3M 9495LE vs tesa 4965 选型差异",
    summary:
      "围绕 PP 塑料剥离力、EPDM 耐油性、长短期耐温、安规认证、总厚结构与底纸排废 6 项核心指标快速决策。",
    chapters: [
      {
        startSeconds: 0,
        endSeconds: 4,
        label: "双面胶选错一款，贴上去直接翘边",
      },
      {
        startSeconds: 4,
        endSeconds: 31,
        label: "6 维工程对比：9495LE vs 4965",
      },
      {
        startSeconds: 31,
        endSeconds: 34,
        label: "进阶替代：3M 9472LE / 9495MP",
      },
      {
        startSeconds: 34,
        endSeconds: 39,
        label: "选型结论：按基材与耐温对号入座",
      },
    ],
  },
  "how-to-bond-silicone-rubber": {
    id: "guide-video",
    videoPath: "/guides/videos/how-to-bond-silicone-rubber.mp4",
    posterImage: "/media/guides/videos/how-to-bond-silicone-rubber.jpg",
    durationIso: "PT43S",
    durationLabel: "0:43",
    uploadDate: UPLOAD_DATE,
    inLanguage: "zh-CN",
    title: "43 秒看懂硅胶背胶两条工艺路线怎么选",
    summary:
      "拆解有机硅处理剂+丙烯酸双面胶与硅胶/丙烯酸 AB 双面胶在预处理步骤、基材适配、耐温上限、洁净室与成本上的差异。",
    chapters: [
      {
        startSeconds: 0,
        endSeconds: 4,
        label: "普通双面胶贴硅胶为何几小时脱落",
      },
      {
        startSeconds: 4,
        endSeconds: 31,
        label: "6 维工艺对比：底涂+丙烯酸 vs AB 胶",
      },
      {
        startSeconds: 31,
        endSeconds: 34,
        label: "两种边界工况：高温双硅胶与 PP/EPDM",
      },
      {
        startSeconds: 34,
        endSeconds: 39,
        label: "硅胶背胶方案怎么选",
      },
    ],
  },
  "3m-9448a-vs-9080a": {
    id: "guide-video",
    videoPath: "/guides/videos/3m-9448a-vs-9080a.mp4",
    posterImage: "/media/guides/videos/3m-9448a-vs-9080a.jpg",
    durationIso: "PT43S",
    durationLabel: "0:43",
    uploadDate: UPLOAD_DATE,
    inLanguage: "zh-CN",
    title: "43 秒看懂 3M 9448A vs 9080A（同厚 0.15 mm 棉纸胶）",
    summary:
      "对比 70°C 静剪持粘、连续耐温、最低施工温度、轻度低表面能抓附力、黑色遮光款及 9080HL 混淆防坑。",
    chapters: [
      {
        startSeconds: 0,
        endSeconds: 4,
        label: "都是 0.15 mm 棉纸胶，为何一款会滑落",
      },
      {
        startSeconds: 4,
        endSeconds: 31,
        label: "6 维参数对比：9448A vs 9080A",
      },
      {
        startSeconds: 31,
        endSeconds: 34,
        label: "更薄或降本备选：3M 55236 / 皇冠 DS613",
      },
      {
        startSeconds: 34,
        endSeconds: 39,
        label: "选型结论：按温升、持粘与颜色选",
      },
    ],
  },
  "3m-vhb-selection-guide": {
    id: "guide-video",
    videoPath: "/guides/videos/3m-vhb-selection-guide.mp4",
    posterImage: "/media/guides/videos/3m-vhb-selection-guide.jpg",
    durationIso: "PT40S",
    durationLabel: "0:40",
    uploadDate: UPLOAD_DATE,
    inLanguage: "zh-CN",
    title: "40 秒看懂 3M VHB 4 大系列选型总览",
    summary:
      "透（4910）、白（4950）、灰（4941）、黑（5952）按密度、剥离/正拉强度、耐 PVC、耐喷粉烤漆与施工温度速选。",
    chapters: [
      {
        startSeconds: 0,
        endSeconds: 4,
        label: "VHB 透/白/灰/黑不只是换个颜色",
      },
      {
        startSeconds: 4,
        endSeconds: 17,
        label: "4910 透明与 4950 白色高强系列",
      },
      {
        startSeconds: 17,
        endSeconds: 30,
        label: "4941 灰色防 PVC 与 5952 黑色喷粉系列",
      },
      {
        startSeconds: 30,
        endSeconds: 36,
        label: "4 大系列一页速查选型总表",
      },
    ],
  },
  "eva-vs-pe-vs-pu-vs-epdm-foam": {
    id: "guide-video",
    videoPath: "/guides/videos/eva-vs-pe-vs-pu-vs-epdm-foam.mp4",
    posterImage: "/media/guides/videos/eva-vs-pe-vs-pu-vs-epdm-foam.jpg",
    durationIso: "PT40S",
    durationLabel: "0:40",
    uploadDate: UPLOAD_DATE,
    inLanguage: "zh-CN",
    title: "40 秒看懂 EVA / PE (IXPE) / PU / EPDM 4 大泡棉",
    summary:
      "按开闭孔结构、厚度范围、连续耐温上限、防水/防尘/耐候分工与推荐背胶搭配，一次选对工业泡棉垫片。",
    chapters: [
      {
        startSeconds: 0,
        endSeconds: 4,
        label: "4 种常见工业泡棉，选错直接返工",
      },
      {
        startSeconds: 4,
        endSeconds: 17,
        label: "EVA 缓冲与 PE (IXPE) 防水泡棉",
      },
      {
        startSeconds: 17,
        endSeconds: 30,
        label: "PU 开孔海绵与 EPDM 户外耐候泡棉",
      },
      {
        startSeconds: 30,
        endSeconds: 36,
        label: "4 大工业泡棉一页速查总表",
      },
    ],
  },
  "3m-9471le-vs-9472le": {
    id: "guide-video",
    videoPath: "/guides/videos/3m-9471le-vs-9472le.mp4",
    posterImage: "/media/guides/videos/3m-9471le-vs-9472le.jpg",
    durationIso: "PT43S",
    durationLabel: "0:43",
    uploadDate: UPLOAD_DATE,
    inLanguage: "zh-CN",
    title: "43 秒看懂 3M 9471LE vs 9472LE 选型差异",
    summary:
      "同一张 300LSE 离型纸，2 mil 与 5 mil 在厚度间隙、90° PP/钢板剥离力、粗面润湿、细窄排废与测厚防混上的区别。",
    chapters: [
      {
        startSeconds: 0,
        endSeconds: 4,
        label: "同一张 300LSE 底纸，粘力差近一倍",
      },
      {
        startSeconds: 4,
        endSeconds: 31,
        label: "6 维参数对比：2 mil vs 5 mil",
      },
      {
        startSeconds: 31,
        endSeconds: 34,
        label: "需要抗拉伸或更高温：9495LE / 468MP",
      },
      {
        startSeconds: 34,
        endSeconds: 39,
        label: "选型结论：按表面粗细与间隙选",
      },
    ],
  },
  "high-temp-masking-tapes-guide": {
    id: "guide-video",
    videoPath: "/guides/videos/high-temp-masking-tapes-guide.mp4",
    posterImage: "/media/guides/videos/high-temp-masking-tapes-guide.jpg",
    durationIso: "PT40S",
    durationLabel: "0:40",
    uploadDate: UPLOAD_DATE,
    inLanguage: "zh-CN",
    title: "40 秒看懂 4 大高温遮蔽胶带怎么选（80–220°C）",
    summary:
      "对比绿色 PET、3M 8992 / 8992L、茶色 PET 与无硅美纹纸在耐温区间、胶系（有机硅 vs 橡胶）与禁区边界上的核心差异。",
    chapters: [
      {
        startSeconds: 0,
        endSeconds: 4,
        label: "4 款高温遮蔽胶带，选错胶系直接毁漆",
      },
      {
        startSeconds: 4,
        endSeconds: 17,
        label: "绿色 PET 与 3M 8992 / 8992L 喷粉阳极款",
      },
      {
        startSeconds: 17,
        endSeconds: 30,
        label: "茶色 PET 绝缘与无硅美纹纸喷漆款",
      },
      {
        startSeconds: 30,
        endSeconds: 36,
        label: "4 大高温遮蔽胶带速查总表",
      },
    ],
  },
  "foam-double-sided-tapes-comparison": {
    id: "guide-video",
    videoPath: "/guides/videos/foam-double-sided-tapes-comparison.mp4",
    posterImage: "/media/guides/videos/foam-double-sided-tapes-comparison.jpg",
    durationIso: "PT33S",
    durationLabel: "0:33",
    uploadDate: UPLOAD_DATE,
    inLanguage: "zh-CN",
    title: "33 秒看懂 3 款泡棉双面胶（闭孔 PE vs 开孔 PU）",
    summary:
      "对比 3M 1600T、tesa 4952 与 3M 4026 在泡棉基材、耐水耐候、耐温上限、防潮镜认证与静剪降额上的差异。",
    chapters: [
      {
        startSeconds: 0,
        endSeconds: 4,
        label: "闭孔 PE 与开孔 PU 泡棉胶别混用",
      },
      {
        startSeconds: 4,
        endSeconds: 17,
        label: "3M 1600T 与 tesa 4952 闭孔防水系列",
      },
      {
        startSeconds: 17,
        endSeconds: 23,
        label: "3M 4026 开孔 PU 高温室内款",
      },
      {
        startSeconds: 23,
        endSeconds: 29,
        label: "3 款泡棉双面胶速查选型总表",
      },
    ],
  },
  "die-cut-cad-drawing-delivery-guide": {
    id: "guide-video",
    videoPath: "/guides/videos/die-cut-cad-drawing-delivery-guide.mp4",
    posterImage: "/media/guides/videos/die-cut-cad-drawing-delivery-guide.jpg",
    durationIso: "PT45S",
    durationLabel: "0:45",
    uploadDate: UPLOAD_DATE,
    inLanguage: "zh-CN",
    title: "45 秒看懂 4 种模切交付形态与 1:1 图纸规范",
    summary:
      "按产线贴装方式速选卷装半断、拉耳/背划片装、全断散件与精密分条，并列出送图打样前必查的 4 条车间红线。",
    chapters: [
      {
        startSeconds: 0,
        endSeconds: 4,
        label: "4 种模切交付形态，选对产线提效",
      },
      {
        startSeconds: 4,
        endSeconds: 30,
        label: "卷装 / 片装 / 全断散件 / 精密分条详解",
      },
      {
        startSeconds: 30,
        endSeconds: 35,
        label: "送图打样前必查的 4 条车间红线",
      },
      {
        startSeconds: 35,
        endSeconds: 41,
        label: "4 种模切交付形态一页速查总表",
      },
    ],
  },
  "tesa-8853-vs-8854": {
    id: "guide-video",
    videoPath: "/guides/videos/tesa-8853-vs-8854.mp4",
    posterImage: "/media/guides/videos/tesa-8853-vs-8854.jpg",
    durationIso: "PT43S",
    durationLabel: "0:43",
    uploadDate: UPLOAD_DATE,
    inLanguage: "zh-CN",
    title: "43 秒看懂 tesa 8853 vs 8854（50 μm vs 100 μm）",
    summary:
      "聚焦 260°C 无铅回流焊场景，对比厚度溢胶、14 天钢板/PC/玻璃剥离力、非过炉泡棉浸润与格拉辛底纸剥离表现。",
    chapters: [
      {
        startSeconds: 0,
        endSeconds: 4,
        label: "260°C 回流焊，50 μm 还是 100 μm",
      },
      {
        startSeconds: 4,
        endSeconds: 31,
        label: "6 维参数对比：8853 vs 8854",
      },
      {
        startSeconds: 31,
        endSeconds: 34,
        label: "非回流或 PE/EPDM 替代：4972 / 9495LE",
      },
      {
        startSeconds: 34,
        endSeconds: 39,
        label: "选型结论：按装配间隙与基材选",
      },
    ],
  },
  "fish-paper-vs-mylar-pet-insulation": {
    id: "guide-video",
    videoPath: "/guides/videos/fish-paper-vs-mylar-pet-insulation.mp4",
    posterImage: "/media/guides/videos/fish-paper-vs-mylar-pet-insulation.jpg",
    durationIso: "PT43S",
    durationLabel: "0:43",
    uploadDate: UPLOAD_DATE,
    inLanguage: "zh-CN",
    title: "43 秒看懂青稞纸 vs 麦拉片（Mylar PET）绝缘选型",
    summary:
      "从击穿耐压、高湿环境吸潮、点焊毛刺与耐电弧、耐温等级、电池包 vs 3D 电源折弯及阻燃等级 6 维对比。",
    chapters: [
      {
        startSeconds: 0,
        endSeconds: 4,
        label: "一个抗点焊毛刺，一个耐高压防潮",
      },
      {
        startSeconds: 4,
        endSeconds: 31,
        label: "6 维绝缘对比：青稞纸 vs 麦拉片",
      },
      {
        startSeconds: 31,
        endSeconds: 34,
        label: "绝缘片背胶搭配：3M 9495LE / 9495MP",
      },
      {
        startSeconds: 34,
        endSeconds: 39,
        label: "两种绝缘片怎么选",
      },
    ],
  },
  "die-cut-masking-dots-powder-coating-pcb-guide": {
    id: "guide-video",
    videoPath: "/guides/videos/die-cut-masking-dots-powder-coating-pcb-guide.mp4",
    posterImage:
      "/media/guides/videos/die-cut-masking-dots-powder-coating-pcb-guide.jpg",
    durationIso: "PT45S",
    durationLabel: "0:45",
    uploadDate: UPLOAD_DATE,
    inLanguage: "zh-CN",
    title: "45 秒看懂模切遮蔽圆点、易撕耳与氟素底膜搭配",
    summary:
      "覆盖圆点/圆环放余量规则、3–5 mm 易撕耳与 8992L 选型、PCB 半透明定位贴、无硅美纹纸自动卷与 4 条防返工红线。",
    chapters: [
      {
        startSeconds: 0,
        endSeconds: 4,
        label: "遮蔽圆点选错余量或底膜就会返工",
      },
      {
        startSeconds: 4,
        endSeconds: 30,
        label: "圆点/圆环 · 易撕耳 · PCB · 无硅美纹纸",
      },
      {
        startSeconds: 30,
        endSeconds: 35,
        label: "产线核验必查的 4 条遮蔽红线",
      },
      {
        startSeconds: 35,
        endSeconds: 41,
        label: "4 种模切遮蔽做法一页速查总表",
      },
    ],
  },
  "3m-tesa-tape-equivalents-cost-down-guide": {
    id: "guide-video",
    videoPath: "/guides/videos/3m-tesa-tape-equivalents-cost-down-guide.mp4",
    posterImage:
      "/media/guides/videos/3m-tesa-tape-equivalents-cost-down-guide.jpg",
    durationIso: "PT45S",
    durationLabel: "0:45",
    uploadDate: UPLOAD_DATE,
    inLanguage: "zh-CN",
    title: "45 秒看懂 3M / tesa 换国产同品类平替（省 35–80%）",
    summary:
      "拆解棉纸、PET、丙烯酸泡棉与高温遮蔽 4 组同品类国产平替方案，并明确不能硬替的 5 条工程红线。",
    chapters: [
      {
        startSeconds: 0,
        endSeconds: 4,
        label: "国际胶带换国产平替怎么安全省钱",
      },
      {
        startSeconds: 4,
        endSeconds: 30,
        label: "4 组同品类平替：棉纸 · PET · VHB · 遮蔽",
      },
      {
        startSeconds: 30,
        endSeconds: 35,
        label: "绝不能硬替的 5 条工程红线",
      },
      {
        startSeconds: 35,
        endSeconds: 41,
        label: "4 组同品类国产平替一页速查总表",
      },
    ],
  },
};

export function resolveGuideVideo(
  slug: string,
): ResolvedGuideVideo | undefined {
  return GUIDE_VIDEOS[slug];
}
