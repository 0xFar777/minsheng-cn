import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import i18NConfig from "../next-i18next.config.mjs";

const ROOT = process.cwd();
const ROOT_POSIX = ROOT.replace(/\\/g, "/");
const OUT_DIR = path.join(ROOT, "out");
const MAX_IMAGES_PER_URL = 1000;

const HTML_LANG = {
  en: "en",
  vi: "vi",
  th: "th",
  zh: "zh-CN",
  "zh-tw": "zh-TW",
};

function loadEnvFiles() {
  const merged = {};
  for (const name of [
    ".env",
    ".env.production",
    ".env.local",
    ".env.production.local",
  ]) {
    const file = path.join(ROOT, name);
    if (!fs.existsSync(file)) continue;
    const raw = fs.readFileSync(file, "utf8");
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq <= 0) continue;
      const key = trimmed.slice(0, eq).trim();
      let val = trimmed.slice(eq + 1).trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      merged[key] = val;
    }
  }
  for (const [key, val] of Object.entries(merged)) {
    if (process.env[key] === undefined) {
      process.env[key] = val;
    }
  }
}

function normalizeOrigin(value) {
  const trimmed = (value || "").trim().replace(/\/+$/, "");
  return /^https?:\/\//i.test(trimmed) ? trimmed : undefined;
}

function ensureTrailingSlash(routePath) {
  const trimmed = (routePath || "").replace(/\/+$/, "");
  if (!trimmed || trimmed === "/") {
    return "/";
  }
  const withLeading = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return `${withLeading}/`;
}

function collectBarePaths() {
  const bare = new Set(["/"]);
  for (const page of [
    "products",
    "guides",
    "applications",
    "capabilities",
    "contact",
    "privacy",
  ]) {
    if (fs.existsSync(path.join(OUT_DIR, page, "index.html"))) {
      bare.add(`/${page}/`);
    }
  }
  for (const section of ["products", "guides", "applications"]) {
    const sectionDir = path.join(OUT_DIR, section);
    if (!fs.existsSync(sectionDir)) continue;
    for (const entry of fs.readdirSync(sectionDir, { withFileTypes: true })) {
      if (section === "products" && entry.name === "category") continue;
      if (
        entry.isDirectory() &&
        fs.existsSync(path.join(sectionDir, entry.name, "index.html"))
      ) {
        bare.add(`/${section}/${entry.name}/`);
      }
    }
  }
  const categoryDir = path.join(OUT_DIR, "products", "category");
  if (fs.existsSync(categoryDir)) {
    for (const entry of fs.readdirSync(categoryDir, { withFileTypes: true })) {
      if (
        entry.isDirectory() &&
        fs.existsSync(path.join(categoryDir, entry.name, "index.html"))
      ) {
        bare.add(`/products/category/${entry.name}/`);
      }
    }
  }
  return [...bare].sort((a, b) => {
    if (a === "/") return -1;
    if (b === "/") return 1;
    if (a === "/privacy/") return 1;
    if (b === "/privacy/") return -1;
    return a.localeCompare(b);
  });
}

function localizePath(locale, defaultLocale, barePath) {
  const clean = ensureTrailingSlash(barePath);
  const prefix = locale === defaultLocale ? "" : `/${locale}`;
  if (clean === "/") {
    return prefix ? `${prefix}/` : "/";
  }
  return `${prefix}${clean}`;
}

function routeMeta(barePath) {
  const clean = ensureTrailingSlash(barePath);
  if (clean === "/") {
    return { changefreq: "weekly", priority: "1.0" };
  }
  if (clean === "/products/") {
    return { changefreq: "weekly", priority: "0.95" };
  }
  if (clean.startsWith("/products/category/")) {
    return { changefreq: "weekly", priority: "0.9" };
  }
  if (clean === "/guides/") {
    return { changefreq: "weekly", priority: "0.85" };
  }
  if (clean.startsWith("/guides/")) {
    return { changefreq: "monthly", priority: "0.85" };
  }
  if (clean === "/applications/") {
    return { changefreq: "weekly", priority: "0.9" };
  }
  if (clean.startsWith("/applications/")) {
    return { changefreq: "monthly", priority: "0.85" };
  }
  if (clean === "/capabilities/") {
    return { changefreq: "monthly", priority: "0.9" };
  }
  if (clean === "/contact/") {
    return { changefreq: "monthly", priority: "0.8" };
  }
  if (clean === "/privacy/") {
    return { changefreq: "yearly", priority: "0.3" };
  }
  return { changefreq: "monthly", priority: "0.9" };
}

function escapeXml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildAlternates(barePath, { origin, locales, defaultLocale }) {
  const clean = ensureTrailingSlash(barePath);

  const links = locales.map((item) => {
    const href = localizePath(item, defaultLocale, clean);
    return {
      hreflang: HTML_LANG[item],
      href: `${origin}${href}`,
    };
  });
  const defaultHref = localizePath(defaultLocale, defaultLocale, clean);
  links.push({ hreflang: "x-default", href: `${origin}${defaultHref}` });
  return links;
}

function readSrcProductIds() {
  const file = path.join(ROOT, "src/content/products/catalog.ts");
  if (!fs.existsSync(file)) return new Set();
  const src = fs.readFileSync(file, "utf8");
  const ids = new Set();
  for (const match of src.matchAll(/\{\s*id:\s*"([^"]+)",\s*catalogNo:/g)) {
    ids.add(match[1]);
  }
  return ids;
}

function readSrcProductGroupIds() {
  const file = path.join(ROOT, "src/content/products/catalog.ts");
  if (!fs.existsSync(file)) return new Set();
  const src = fs.readFileSync(file, "utf8");
  const ids = new Set();
  for (const match of src.matchAll(/\{\s*id:\s*"([^"]+)",\s*sort:/g)) {
    ids.add(match[1]);
  }
  return ids;
}

function readSrcGuideInfo() {
  const file = path.join(ROOT, "src/content/guides/catalog.ts");
  if (!fs.existsSync(file)) return { slugs: new Set(), maxUpdatedAt: "" };
  const src = fs.readFileSync(file, "utf8");
  const slugs = new Set();
  for (const match of src.matchAll(/\bslug:\s*"([^"]+)"/g)) {
    slugs.add(match[1]);
  }
  let maxUpdatedAt = "";
  for (const match of src.matchAll(/\bupdatedAt:\s*"(\d{4}-\d{2}-\d{2})"/g)) {
    if (match[1] > maxUpdatedAt) {
      maxUpdatedAt = match[1];
    }
  }
  return { slugs, maxUpdatedAt };
}

function readSrcApplicationInfo() {
  const file = path.join(ROOT, "src/content/applications/catalog.ts");
  if (!fs.existsSync(file)) return { slugs: new Set(), maxUpdatedAt: "" };
  const src = fs.readFileSync(file, "utf8");
  const slugs = new Set();
  for (const match of src.matchAll(/\bslug:\s*"([^"]+)"/g)) {
    slugs.add(match[1]);
  }
  let maxUpdatedAt = "";
  for (const match of src.matchAll(/\bupdatedAt:\s*"(\d{4}-\d{2}-\d{2})"/g)) {
    if (match[1] > maxUpdatedAt) {
      maxUpdatedAt = match[1];
    }
  }
  return { slugs, maxUpdatedAt };
}

function checkCatalogSync(
  barePaths,
  srcProductIds,
  srcProductGroupIds,
  srcGuideSlugs,
  srcApplicationSlugs,
) {
  const outProducts = new Set();
  const outCategories = new Set();
  const outGuides = new Set();
  const outApplications = new Set();

  for (const barePath of barePaths) {
    if (barePath.startsWith("/products/category/")) {
      outCategories.add(barePath.slice("/products/category/".length, -1));
    } else if (barePath.startsWith("/products/") && barePath !== "/products/") {
      outProducts.add(barePath.slice("/products/".length, -1));
    } else if (barePath.startsWith("/guides/") && barePath !== "/guides/") {
      outGuides.add(barePath.slice("/guides/".length, -1));
    } else if (
      barePath.startsWith("/applications/") &&
      barePath !== "/applications/"
    ) {
      outApplications.add(barePath.slice("/applications/".length, -1));
    }
  }

  const staleProducts = [...outProducts].filter((id) => !srcProductIds.has(id));
  const missingProducts = [...srcProductIds].filter((id) => !outProducts.has(id));
  const staleCategories = [...outCategories].filter(
    (id) => !srcProductGroupIds.has(id),
  );
  const missingCategories = [...srcProductGroupIds].filter(
    (id) => !outCategories.has(id),
  );
  const staleGuides = [...outGuides].filter((s) => !srcGuideSlugs.has(s));
  const missingGuides = [...srcGuideSlugs].filter((s) => !outGuides.has(s));
  const staleApplications = [...outApplications].filter(
    (s) => !srcApplicationSlugs.has(s),
  );
  const missingApplications = [...srcApplicationSlugs].filter(
    (s) => !outApplications.has(s),
  );

  if (staleProducts.length > 0) {
    console.warn(
      `[seo][warn] Stale product paths in out/ not in src/catalog.ts (${staleProducts.length}): ${staleProducts.join(", ")}. Rebuild clean out/ (and configure 301 redirects if already indexed).`,
    );
  }
  if (missingProducts.length > 0) {
    console.warn(
      `[seo][warn] Product IDs in src/catalog.ts missing from out/ (${missingProducts.length}): ${missingProducts.join(", ")}. Run \`pnpm build\` to sync out/.`,
    );
  }
  if (staleCategories.length > 0) {
    console.warn(
      `[seo][warn] Stale product category paths in out/ not in PRODUCT_GROUP_BASES (${staleCategories.length}): ${staleCategories.join(", ")}.`,
    );
  }
  if (missingCategories.length > 0) {
    console.warn(
      `[seo][warn] Product group IDs in PRODUCT_GROUP_BASES missing from out/ (${missingCategories.length}): ${missingCategories.join(", ")}. Run \`pnpm build\` to sync out/.`,
    );
  }
  if (staleGuides.length > 0) {
    console.warn(
      `[seo][warn] Stale guide paths in out/ not in src/guides/catalog.ts (${staleGuides.length}): ${staleGuides.join(", ")}.`,
    );
  }
  if (missingGuides.length > 0) {
    console.warn(
      `[seo][warn] Guide slugs in src/guides/catalog.ts missing from out/ (${missingGuides.length}): ${missingGuides.join(", ")}. Run \`pnpm build\` to sync out/.`,
    );
  }
  if (staleApplications.length > 0) {
    console.warn(
      `[seo][warn] Stale application paths in out/ not in src/applications/catalog.ts (${staleApplications.length}): ${staleApplications.join(", ")}.`,
    );
  }
  if (missingApplications.length > 0) {
    console.warn(
      `[seo][warn] Application slugs in src/applications/catalog.ts missing from out/ (${missingApplications.length}): ${missingApplications.join(", ")}. Run \`pnpm build\` to sync out/.`,
    );
  }
}

function buildGitDateMap() {
  const fileDates = new Map();
  try {
    const out = execFileSync(
      "git",
      [
        "-c",
        `safe.directory=${ROOT_POSIX}`,
        "log",
        "--name-only",
        "--format=DATE:%cs",
      ],
      { cwd: ROOT, encoding: "utf8", maxBuffer: 20 * 1024 * 1024 },
    );
    let currentDate = "";
    for (const line of out.split(/\r?\n/)) {
      if (line.startsWith("DATE:")) {
        const parsed = line.slice(5).trim();
        currentDate = /^\d{4}-\d{2}-\d{2}$/.test(parsed) ? parsed : "";
      } else {
        const trimmed = line.trim();
        if (trimmed && currentDate && !fileDates.has(trimmed)) {
          fileDates.set(trimmed, currentDate);
        }
      }
    }
  } catch {
    return new Map();
  }
  return fileDates;
}

function latestGitDate(fileDates, targets) {
  let latest = "";
  const prefixes = [];
  for (const target of targets) {
    if (!target) continue;
    if (target.endsWith("/")) {
      prefixes.push(target);
    } else {
      const date = fileDates.get(target);
      if (date && date > latest) {
        latest = date;
      }
    }
  }
  if (prefixes.length > 0) {
    for (const [filePath, date] of fileDates) {
      if (date <= latest) continue;
      if (prefixes.some((prefix) => filePath.startsWith(prefix))) {
        latest = date;
      }
    }
  }
  return latest || undefined;
}

function buildProductDetailFileIndex(locales, srcProductIds) {
  const index = new Map();
  for (const locale of locales) {
    const detailsDir = path.join(
      ROOT,
      "src/content/products/locales",
      locale,
      "details",
    );
    if (!fs.existsSync(detailsDir)) continue;
    for (const entry of fs.readdirSync(detailsDir, { withFileTypes: true })) {
      if (
        !entry.isFile() ||
        !entry.name.endsWith(".ts") ||
        entry.name === "index.ts"
      ) {
        continue;
      }
      const relPosix = `src/content/products/locales/${locale}/details/${entry.name}`;
      const src = fs.readFileSync(path.join(detailsDir, entry.name), "utf8");
      for (const match of src.matchAll(
        /^\s{2}["']([a-z0-9-]+)["']\s*:\s*\{/gm,
      )) {
        const slug = match[1];
        if (srcProductIds.has(slug)) {
          index.set(`${locale}:${slug}`, relPosix);
        }
      }
    }
  }
  return index;
}

function readOutHtml(routePath) {
  const cleanRel = routePath.replace(/^\/+|\/+$/g, "");
  const filePath = cleanRel
    ? path.join(OUT_DIR, cleanRel, "index.html")
    : path.join(OUT_DIR, "index.html");
  if (!fs.existsSync(filePath)) {
    return "";
  }
  return fs.readFileSync(filePath, "utf8");
}

function parseJsonLdBlocks(html) {
  if (!html) return [];
  const blocks = [];
  for (const match of html.matchAll(
    /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
  )) {
    try {
      const parsed = JSON.parse(match[1]);
      if (parsed && typeof parsed === "object") {
        blocks.push(parsed);
      }
    } catch {
      // Ignore malformed JSON-LD blocks
    }
  }
  return blocks;
}

function hasType(block, expectedType) {
  const t = block["@type"];
  return Array.isArray(t) ? t.includes(expectedType) : t === expectedType;
}

function resolveLastMod(barePath, locale, jsonLdBlocks, ctx) {
  const {
    fileDates,
    detailFileIndex,
    guidesMaxUpdatedAt,
    applicationsMaxUpdatedAt,
  } = ctx;

  if (barePath.startsWith("/guides/") && barePath !== "/guides/") {
    const article = jsonLdBlocks.find((b) => hasType(b, "TechArticle"));
    if (
      article &&
      typeof article.dateModified === "string" &&
      /^\d{4}-\d{2}-\d{2}$/.test(article.dateModified)
    ) {
      return article.dateModified;
    }
    return latestGitDate(fileDates, [
      `src/content/guides/locales/${locale}/`,
      "src/content/guides/catalog.ts",
    ]);
  }

  if (barePath === "/guides/") {
    const gitDate = latestGitDate(fileDates, [
      "src/features/guides/guides-index-page.tsx",
      "src/content/site/seo.ts",
      `src/content/guides/locales/${locale}/`,
    ]);
    if (guidesMaxUpdatedAt && (!gitDate || guidesMaxUpdatedAt > gitDate)) {
      return guidesMaxUpdatedAt;
    }
    return gitDate;
  }

  if (barePath.startsWith("/products/category/")) {
    return latestGitDate(fileDates, [
      `src/content/products/categories/${locale}.ts`,
      "src/features/products/category-page.tsx",
      "src/content/products/catalog.ts",
      `src/content/products/locales/${locale}/catalog.ts`,
    ]);
  }

  if (barePath.startsWith("/products/") && barePath !== "/products/") {
    const slug = barePath.slice("/products/".length, -1);
    return latestGitDate(fileDates, [
      detailFileIndex.get(`${locale}:${slug}`),
      `public/media/products/${slug}/`,
      `src/content/products/locales/${locale}/seo.ts`,
      `src/content/products/locales/${locale}/catalog.ts`,
    ]);
  }

  if (barePath === "/products/") {
    return latestGitDate(fileDates, [
      "src/features/products/products-page.tsx",
      "src/content/products/catalog.ts",
      `src/content/products/locales/${locale}/catalog.ts`,
      "src/content/site/seo.ts",
    ]);
  }

  if (barePath.startsWith("/applications/") && barePath !== "/applications/") {
    return (
      latestGitDate(fileDates, [
        `src/content/applications/locales/${locale}.ts`,
        "src/content/applications/catalog.ts",
        "src/features/applications/application-detail-page.tsx",
      ]) || applicationsMaxUpdatedAt || undefined
    );
  }

  if (barePath === "/applications/") {
    const gitDate = latestGitDate(fileDates, [
      "src/features/applications/applications-index-page.tsx",
      "src/content/site/seo.ts",
      `src/content/applications/locales/${locale}.ts`,
    ]);
    if (applicationsMaxUpdatedAt && (!gitDate || applicationsMaxUpdatedAt > gitDate)) {
      return applicationsMaxUpdatedAt;
    }
    return gitDate;
  }

  if (barePath === "/capabilities/") {
    return latestGitDate(fileDates, [
      "src/features/capabilities/capabilities-page.tsx",
      `src/content/capabilities/locales/${locale}.ts`,
      "src/content/site/manufacturing.ts",
      "src/content/site/seo.ts",
    ]);
  }

  if (barePath === "/contact/") {
    return latestGitDate(fileDates, [
      "src/features/contact/contact-page.tsx",
      `src/content/contact/locales/${locale}.ts`,
      "src/content/site/company.ts",
      "src/content/site/trade.ts",
      "src/content/site/seo.ts",
    ]);
  }

  if (barePath === "/privacy/") {
    return latestGitDate(fileDates, ["src/features/legal/privacy-page.tsx"]);
  }

  // Homepage
  return latestGitDate(fileDates, [
    "src/features/home/home-page.tsx",
    "src/features/home/hero.tsx",
    "src/features/home/contact.tsx",
    "src/features/manufacturing/workshop-section.tsx",
    "src/content/site/seo.ts",
    "src/content/site/company.ts",
    `public/locales/${locale}/common.json`,
  ]);
}

function toAbsoluteImageUrl(rawSrc, baseOrigin) {
  const src = rawSrc.replace(/&amp;/g, "&").trim();
  if (!src) return undefined;
  if (/^https?:\/\//i.test(src)) return src;
  if (src.startsWith("/")) return `${baseOrigin}${src}`;
  return `${baseOrigin}/${src}`;
}

function extractPageImages(barePath, html, jsonLdBlocks, imageOrigin) {
  if (!html || barePath === "/privacy/") {
    return [];
  }

  if (
    barePath.startsWith("/products/") &&
    barePath !== "/products/" &&
    !barePath.startsWith("/products/category/")
  ) {
    const productLd = jsonLdBlocks.find((b) => hasType(b, "Product"));
    if (!productLd || !productLd.image) {
      return [];
    }
    const rawList = Array.isArray(productLd.image)
      ? productLd.image
      : [productLd.image];
    const urls = new Set();
    for (const item of rawList) {
      if (typeof item !== "string") continue;
      const abs = toAbsoluteImageUrl(item, imageOrigin);
      if (abs) urls.add(abs);
      if (urls.size >= MAX_IMAGES_PER_URL) break;
    }
    return [...urls];
  }

  const mainMatch = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  const scopeHtml = mainMatch ? mainMatch[1] : html;
  const urls = new Set();
  for (const match of scopeHtml.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/gi)) {
    const rawSrc = match[1];
    if (!rawSrc.includes("/media/") || rawSrc.includes("/mark.png")) {
      continue;
    }
    const abs = toAbsoluteImageUrl(rawSrc, imageOrigin);
    if (abs) urls.add(abs);
    if (urls.size >= MAX_IMAGES_PER_URL) break;
  }
  return [...urls];
}

function checkMediaWebpPairs() {
  const mediaRoot = path.join(ROOT, "public/media");
  if (!fs.existsSync(mediaRoot)) return;
  const missing = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
      } else if (entry.isFile() && /\.(jpe?g)$/i.test(entry.name)) {
        const webpPath = fullPath.replace(/\.jpe?g$/i, ".webp");
        if (!fs.existsSync(webpPath)) {
          missing.push(path.relative(ROOT, fullPath).replace(/\\/g, "/"));
        }
      }
    }
  }
  walk(mediaRoot);
  if (missing.length > 0) {
    throw new Error(
      `Missing .webp siblings for ${missing.length} media file(s) (${missing.slice(0, 5).join(", ")}). Run \`pnpm media:webp\` first.`,
    );
  }
}

function ensureRootNotFoundHtml() {
  const nested404 = path.join(OUT_DIR, "404", "index.html");
  const root404 = path.join(OUT_DIR, "404.html");
  if (!fs.existsSync(nested404)) {
    console.warn(
      "[seo][warn] out/404/index.html not found; skipped writing out/404.html.",
    );
    return;
  }
  fs.copyFileSync(nested404, root404);
}

function main() {
  loadEnvFiles();
  checkMediaWebpPairs();

  if (!fs.existsSync(OUT_DIR)) {
    throw new Error("out/ directory not found. Run `next build` first.");
  }

  ensureRootNotFoundHtml();

  const origin = normalizeOrigin(process.env.NEXT_PUBLIC_SITE_URL);
  const imageOrigin =
    normalizeOrigin(process.env.NEXT_PUBLIC_MEDIA_CDN_BASE) ?? origin;

  const robotsLines = ["User-agent: *", "Allow: /"];
  if (origin) {
    robotsLines.push(`Sitemap: ${origin}/sitemap.xml`);
  }
  fs.writeFileSync(
    path.join(OUT_DIR, "robots.txt"),
    `${robotsLines.join("\n")}\n`,
    "utf8",
  );

  if (!origin) {
    console.log(
      "[seo] NEXT_PUBLIC_SITE_URL is empty: wrote out/robots.txt without Sitemap, skipped out/sitemap.xml.",
    );
    return;
  }

  const locales = i18NConfig.i18n.locales;
  const defaultLocale = i18NConfig.i18n.defaultLocale;

  const barePaths = collectBarePaths();
  const srcProductIds = readSrcProductIds();
  const srcProductGroupIds = readSrcProductGroupIds();
  const { slugs: srcGuideSlugs, maxUpdatedAt: guidesMaxUpdatedAt } =
    readSrcGuideInfo();
  const { slugs: srcApplicationSlugs, maxUpdatedAt: applicationsMaxUpdatedAt } =
    readSrcApplicationInfo();

  checkCatalogSync(
    barePaths,
    srcProductIds,
    srcProductGroupIds,
    srcGuideSlugs,
    srcApplicationSlugs,
  );

  const fileDates = buildGitDateMap();
  const detailFileIndex = buildProductDetailFileIndex(locales, srcProductIds);
  const ctx = {
    fileDates,
    detailFileIndex,
    guidesMaxUpdatedAt,
    applicationsMaxUpdatedAt,
  };

  const distinctDates = new Set();
  let totalImages = 0;
  const entries = [];

  for (const barePath of barePaths) {
    const alternates = buildAlternates(barePath, {
      origin,
      locales,
      defaultLocale,
    });
    for (const locale of locales) {
      const routePath = localizePath(locale, defaultLocale, barePath);
      const loc = `${origin}${routePath}`;
      const { changefreq, priority } = routeMeta(barePath);
      const html = readOutHtml(routePath);
      const jsonLdBlocks = parseJsonLdBlocks(html);

      const lastmod = resolveLastMod(barePath, locale, jsonLdBlocks, ctx);
      const images = extractPageImages(
        barePath,
        html,
        jsonLdBlocks,
        imageOrigin,
      );

      if (lastmod) distinctDates.add(lastmod);
      totalImages += images.length;

      const lines = ["  <url>", `    <loc>${escapeXml(loc)}</loc>`];
      if (lastmod) {
        lines.push(`    <lastmod>${lastmod}</lastmod>`);
      }
      lines.push(
        `    <changefreq>${changefreq}</changefreq>`,
        `    <priority>${priority}</priority>`,
      );
      for (const alt of alternates) {
        lines.push(
          `    <xhtml:link rel="alternate" hreflang="${escapeXml(alt.hreflang)}" href="${escapeXml(alt.href)}" />`,
        );
      }
      for (const imgUrl of images) {
        lines.push(
          "    <image:image>",
          `      <image:loc>${escapeXml(imgUrl)}</image:loc>`,
          "    </image:image>",
        );
      }
      lines.push("  </url>");
      entries.push(lines.join("\n"));
    }
  }

  const xmlns = [
    'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    'xmlns:xhtml="http://www.w3.org/1999/xhtml"',
    'xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"',
  ].join(" ");

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    `<urlset ${xmlns}>`,
    ...entries,
    "</urlset>",
    "",
  ].join("\n");

  fs.writeFileSync(path.join(OUT_DIR, "sitemap.xml"), xml, "utf8");
  console.log(
    `[seo] Wrote out/robots.txt and out/sitemap.xml (${entries.length} URLs, ${totalImages} image tags, ${distinctDates.size} distinct lastmod dates, origin=${origin}).`,
  );
}

main();
