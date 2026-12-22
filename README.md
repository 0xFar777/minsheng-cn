# 深圳市闽盛科技有限公司 · 中国大陆官网 (`minsheng-cn`)

深圳市闽盛科技有限公司中国大陆官方企业网站（`https://www.minsheng.tech`）。采用 Next.js 14 Pages Router 静态导出（`output: "export"`），纯简体中文（`zh-CN`）单语站点，无服务端常驻进程与境外第三方依赖，构建产物 `out/` 可直接托管于腾讯云 CloudBase 静态网站托管或国内对象存储 + CDN。

---

## 技术栈与页面规模

- **框架**：Next.js 14（Pages Router，`output: "export"`）+ React 18 + TypeScript + Tailwind CSS 3
- **语言**：简体中文（`zh-CN`），配置位于 `next-i18next.config.mjs` 与 `src/i18n/`
- **静态页面（共 72 条静态路由，含 71 个可索引页面 + 自定义 404；构建产物额外复制根路径 `out/404.html`）**：
  - 首页 `/`
  - 全部产品目录 `/products/`、8 大产品品类页 `/products/category/[group]/`、38 款产品详情页 `/products/[slug]/`
  - 工程选型指南总览 `/guides/`、12 篇选型对比指南 `/guides/[slug]/`
  - 行业应用方案总览 `/applications/`、5 套行业应用方案 `/applications/[slug]/`
  - 关于我们 `/about/`、工厂实力与工艺页 `/capabilities/`、联系与打样报价页 `/contact/`、隐私政策页 `/privacy/`
  - 自定义 `404` 页与根目录 `out/404.html`
- **字体**：`next/font/local` 本地自托管 Inter（`src/fonts/`），搭配 `PingFang SC` / `Microsoft YaHei` 中文无衬线回退栈，不加载外部字体
- **SEO 与结构化数据**：`src/components/seo/page-meta.tsx` 输出 `canonical`、中文 `keywords`、百度/必应站长验证码标签、Open Graph（`1200×630` 中文 OG 图）、Twitter Card 与 JSON-LD；构建后由 `scripts/generate-seo.mjs` 自动生成 `out/robots.txt`、`out/sitemap.xml`（71 URL + 图片 sitemap）、`out/llms.txt`（UTF-8 BOM）与 `out/404.html`

---

## 目录结构

```text
public/
  media/manufacturing/{photos,videos}/      17 张工厂实拍（含前台）+ 4 条产线实况视频及封面图
  media/products/<slug>/{1..4}.{jpg,webp}   38 款产品实拍图（含 WebP 展示图）
  media/og-default.jpg                      1200×630 中文官网分享图
scripts/
  generate-seo.mjs                          构建后校验目录同步并生成 robots.txt / sitemap.xml / llms.txt / 404.html
  generate-webp.py                          生成与校验产品/工厂图片 800px WebP 伴生图
src/
  components/layout/                        SiteLayout、Header、Footer（含 ICP/公安备案槽位）
  components/seo/                           PageMeta 与 JSON-LD 生成器
  components/ui/                            Button、CompactLinkList、CompactProductLinks、Container、Icon、MediaGrid、Reveal、ProductModal、ContactModal、TradeTerms
  content/
    about/                                  locales/zh.ts、loader.ts
    site/                                   company.ts、counts.ts、delivery-matrix.ts、footer-links.ts、manufacturing.ts、official-references.ts、seo.ts、trade.ts
    products/                               catalog.ts、matrix.ts、categories/zh.ts、locales/zh/、loader.ts
    guides/                                 catalog.ts、locales/zh/、loader.ts
    applications/                           catalog.ts、locales/zh.ts、loader.ts
    capabilities/                           locales/zh.ts、loader.ts
    contact/                                locales/zh.ts、loader.ts
  features/                                 about、home、products、guides、applications、capabilities、contact、legal、manufacturing
  i18n/                                     config.ts、index.tsx、messages.ts、static.ts、locales/zh/common.json
  pages/                                    静态导出路由与 _app.tsx / _document.tsx / 404.tsx
  styles/                                   fonts.ts、tokens.css、globals.css
  types/                                    site.ts、product.ts、guide.ts、application.ts、manufacturing.ts、site-pages.ts
  utils/                                    cn.ts、contact.ts、media-url.ts、nav-active.ts、step-label.ts
  env.mjs                                   环境变量校验
```

---

## 本地开发与构建校验

```bash
pnpm install
pnpm dev               # 启动本地开发服务
pnpm lint              # ESLint 检查
npx tsc --noEmit       # TypeScript 类型检查
pnpm media:webp:check  # 校验全站 .jpg 与 .webp 伴生图同步
pnpm build             # Next.js 静态导出到 out/，并生成 robots.txt / sitemap.xml / llms.txt / 404.html
```

---

## 环境变量与备案配置

复制根目录 `.example.env` 为 `.env`（`.env` 已被 `.gitignore` 忽略，不提交到 Git），变量定义与校验位于 `src/env.mjs`：

| 变量名                           | 说明                                                                                                                                        |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`           | 正式站点域名（不含末尾斜杠，填 `https://www.minsheng.tech`）。设置后输出 `canonical`、`og:url` 与 `sitemap.xml`；留空则跳过 `sitemap.xml`。 |
| `NEXT_PUBLIC_MEDIA_CDN_BASE`     | 媒体 CDN 根地址（不含末尾斜杠）。留空时直接读取站内 `/media/...`。                                                                          |
| `NEXT_PUBLIC_BAIDU_VERIFICATION` | 百度搜索资源平台 HTML 标签验证码（可选；未设置时默认使用 `src/components/seo/page-meta.tsx` 中的 `DEFAULT_BAIDU_VERIFICATION`）。 |
| `NEXT_PUBLIC_BING_VERIFICATION`  | Bing Webmaster Tools HTML 标签验证码（可选，在构建环境填入）。                                                                              |

- **ICP 备案号与公安备案号**：在 `src/content/site/company.ts` 中填入 `icpBeian` 和 `gonganBeian`，页脚会自动渲染链接至 `https://beian.miit.gov.cn/` 的备案信息。

---

## 腾讯云 CloudBase 静态网站托管部署要点

1. **构建命令**：注入 `NEXT_PUBLIC_SITE_URL=https://www.minsheng.tech` 后执行 `pnpm build`。
2. **托管目录**：将构建生成的 `out/` 目录内全部文件上传/部署至 CloudBase **静态网站托管** 根目录（默认首页 `index.html`，错误页 `404.html`）。
3. **自定义域名路由与 HTTPS**：在 CloudBase 控制台「域名管理 → 路由管理」中，确保 `www.minsheng.tech` 的 `/` 路径关联资源类型为 **「静态网站托管」**（切勿关联为「云存储」）；建议将裸域 `minsheng.tech` 301 重定向至 `https://www.minsheng.tech` 并强制开启 HTTPS。
4. **CDN 缓存策略参考**：`/_next/static/*` 与带版本 hash 资源建议长缓存（1 年 + `immutable`）；HTML 页面、`sitemap.xml`、`robots.txt` 与 `llms.txt` 建议短缓存（如 5–30 分钟）并在发版后手动刷新。注：`out/` 总体积约 79 MB（其中 4 条产线实况 MP4 视频约 22 MB）。

---

## 旧版 15 款产品 URL → 新版 38 款产品 301 重定向对照表

如旧版国内站（15 款产品）曾被百度收录，建议在网关 / CDN 层配置以下 301 跳转规则（带与不带末尾 `/` 均建议配置），避免历史收录出现 404：

| 旧版路由                         | 新版路由                                    | 状态       |
| -------------------------------- | ------------------------------------------- | ---------- |
| `/products/eva-foam/`            | `/products/eva-foam/`                       | 保持不变   |
| `/products/pe-foam-1600t/`       | `/products/3m-1600t/`                       | 301 重定向 |
| `/products/tape-9448/`           | `/products/3m-9448a/`                       | 301 重定向 |
| `/products/pet-brown-tape/`      | `/products/pet-amber-high-temp-tape/`       | 301 重定向 |
| `/products/vhb-4930/`            | `/products/3m-vhb-white/`                   | 301 重定向 |
| `/products/thermal-tape/`        | `/products/thermal-tape/`                   | 保持不变   |
| `/products/crown-613/`           | `/products/crown-ds613/`                    | 301 重定向 |
| `/products/silicone-feet/`       | `/products/silicone-pad/`                   | 301 重定向 |
| `/products/green-silicone-film/` | `/products/pet-green-high-temp-tape/`       | 301 重定向 |
| `/products/barley-paper/`        | `/products/fish-paper/`                     | 301 重定向 |
| `/products/nano-tape/`           | `/products/nano-gel-tape/`                  | 301 重定向 |
| `/products/pet-film/`            | `/products/pet-protective-film/`            | 301 重定向 |
| `/products/masking-tape/`        | `/products/masking-tape/`                   | 保持不变   |
| `/products/magnet-tape/`         | `/products/category/tissue-nonwoven-tapes/` | 301 重定向 |
| `/products/oil-cotton/`          | `/products/oil-absorbing-felt/`             | 301 重定向 |

## 行业应用页拆分 301 重定向（CloudBase 网关配置）

旧版「LED 导热与铭牌遮蔽」合并页已拆分为两套独立专题页，请在腾讯云 CloudBase 网关 / CDN 层配置以下 301 规则：

| 旧版路由 | 新版路由 | 状态 |
| --- | --- | --- |
| `/applications/led-thermal-nameplate-masking/` | `/applications/nameplate-bonding-coating-masking/` | 301 重定向 |
| `/applications/led-thermal-nameplate-masking` | `/applications/nameplate-bonding-coating-masking/` | 301 重定向 |
