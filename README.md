# Shenzhen Minsheng Technology Co., Ltd. · 国际站 (`main-intl`)

深圳市闽盛科技有限公司（Shenzhen Minsheng Technology Co., Ltd.）海外企业官网源码。采用 Next.js 14 Pages Router 静态导出（`output: "export"`），无服务端常驻进程与 API 路由，构建产物 `out/` 可直接部署至静态托管或对象存储 + CDN。

---

## 技术栈与架构

- **框架**：Next.js 14（Pages Router，`output: "export"`）+ React 18 + TypeScript + Tailwind CSS 3
- **多语言**：`en`（默认根路径 `/`）、`vi`（`/vi`）、`th`（`/th`）、`zh`（`/zh`）、`zh-tw`（`/zh-tw`），配置位于 `next-i18next.config.mjs` 与 `src/i18n/`
- **静态页面（87 页）**：
  - 5 套语言的首页、隐私政策页 `/privacy`、以及 15 个独立产品详情页 `/products/[category]`（共 85 个可索引页）
  - 自定义 `404` 页与错误页
- **字体**：`next/font/local` 本地自托管 Inter（`src/fonts/`），搭配中泰系统无衬线回退栈，不依赖外部 Google Fonts
- **SEO**：`src/components/seo/page-meta.tsx` 输出各语言 `canonical`、`hreflang`（含 `x-default`）、Open Graph、Twitter Card 与 JSON-LD（`Organization`、`WebSite`、`ItemList`、`BreadcrumbList`、`FAQPage`）；构建后由 `scripts/generate-seo.mjs` 自动生成 `out/robots.txt` 与 `out/sitemap.xml`（85 URL）

---

## 目录结构

```text
public/
  locales/{en,vi,th,zh,zh-tw}/common.json   全站界面与隐私政策文案
  media/manufacturing/photos/               16 张工厂实拍 + 前台入口图
  media/products/<category>/{1..4}.jpg      15 类产品，每类 4 张实物图
scripts/
  generate-seo.mjs                          构建后生成 out/robots.txt 与 out/sitemap.xml
src/
  components/layout/                        SiteLayout、Header、Footer、LanguageSwitch
  components/seo/                           PageMeta 与 JSON-LD 生成器
  components/ui/                            Button、Container、Icon、MediaGrid、Reveal、ProductModal、ContactModal、TradeTerms
  content/                                  site.ts、products.ts、manufacturing.ts、sample-policy.ts、trade-terms.ts、seo-intl.ts、product-details*.ts
  features/home/                            Hero、HomePage、Contact、OpenFreeMap
  features/manufacturing/                   WorkshopSection、PhotoLightbox
  features/products/                        CategoryNav、CategoryPage、CategoryDetail、category-icons.ts
  features/legal/                           PrivacyPage
  i18n/                                     config.ts、index.tsx、messages.ts、static.ts
  pages/                                    默认英文路由及 /[locale] 多语言静态路由
  styles/                                   fonts.ts、tokens.css、globals.css
  types/                                    site.ts、product.ts、manufacturing.ts
  utils/                                    cn.ts、contact.ts、media-url.ts、nav-active.ts
  env.mjs                                   环境变量校验
```

---

## 本地开发与构建

```bash
pnpm install
pnpm dev      # 启动本地开发服务
pnpm lint     # ESLint 检查
pnpm build    # Next.js 静态导出到 out/，并生成 robots.txt 与 sitemap.xml
```

---

## 环境变量

复制根目录 `.example.env` 为 `.env`（`.env` 已被 `.gitignore` 忽略，不提交到 Git），变量定义与校验位于 `src/env.mjs`：

| 变量名                           | 说明                                                                                                                                                        |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`           | 正式站点域名（不含末尾斜杠，海外站为 `https://minsheng.io`）。设置后输出 `canonical`、`hreflang`、`og:url` 及 `out/sitemap.xml`；留空则跳过 `sitemap.xml`。 |
| `NEXT_PUBLIC_MEDIA_CDN_BASE`     | 媒体 CDN 根地址（不含末尾斜杠）。留空时直接读取站内 `/media/...`。                                                                                          |
| `NEXT_PUBLIC_CLARITY_PROJECT_ID` | Microsoft Clarity 项目编号。生产构建里，只有访客打开的地址正好是 `https://minsheng.io` 才加载；留空或格式不对则不加载。                                     |
