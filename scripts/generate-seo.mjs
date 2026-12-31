import { execFile, execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { promisify } from "node:util";
import i18NConfig from "../next-i18next.config.mjs";

const execFileAsync = promisify(execFile);

const ROOT = process.cwd();
const ROOT_POSIX = ROOT.replace(/\\/g, "/");
const OUT_DIR = path.join(ROOT, "out");
const MAX_IMAGES_PER_URL = 1000;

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

const LEGACY_REDIRECTS = [
  {
    from: "/applications/led-thermal-nameplate-masking/",
    to: "/applications/nameplate-bonding-coating-masking/",
  },
  { from: "/products/pe-foam-1600t/", to: "/products/3m-1600t/" },
  { from: "/products/tape-9448/", to: "/products/3m-9448a/" },
  { from: "/products/pet-brown-tape/", to: "/products/pet-amber-high-temp-tape/" },
  { from: "/products/vhb-4930/", to: "/products/3m-vhb-white/" },
  { from: "/products/crown-613/", to: "/products/crown-ds613/" },
  { from: "/products/silicone-feet/", to: "/products/silicone-pad/" },
  {
    from: "/products/green-silicone-film/",
    to: "/products/pet-green-high-temp-tape/",
  },
  { from: "/products/barley-paper/", to: "/products/fish-paper/" },
  { from: "/products/nano-tape/", to: "/products/nano-gel-tape/" },
  { from: "/products/pet-film/", to: "/products/pet-protective-film/" },
  {
    from: "/products/magnet-tape/",
    to: "/products/category/tissue-nonwoven-tapes/",
  },
  { from: "/products/oil-cotton/", to: "/products/oil-absorbing-felt/" },
];

const LEGACY_REDIRECT_FROM_SET = new Set(LEGACY_REDIRECTS.map((r) => r.from));

function writeLegacyRedirectPages(origin) {
  for (const { from, to } of LEGACY_REDIRECTS) {
    const targetUrl = origin ? `${origin}${to}` : to;
    const escapedUrl = escapeXml(targetUrl);
    const jsonUrl = JSON.stringify(targetUrl).replace(/</g, "\\u003c");
    const html = [
      "<!doctype html>",
      '<html lang="zh-CN">',
      "<head>",
      '  <meta charset="utf-8">',
      '  <meta name="robots" content="noindex">',
      `  <link rel="canonical" href="${escapedUrl}">`,
      `  <meta http-equiv="refresh" content="0;url=${escapedUrl}">`,
      "  <title>页面已迁移 - 深圳市闽盛科技有限公司</title>",
      `  <script>window.location.replace(${jsonUrl});</script>`,
      "</head>",
      "<body>",
      `  <p>页面已迁移至 <a href="${escapedUrl}">${escapedUrl}</a>。</p>`,
      "</body>",
      "</html>",
      "",
    ].join("\n");
    const relDir = from.replace(/^\/+|\/+$/g, "");
    const outFile = path.join(OUT_DIR, relDir, "index.html");
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, html, "utf8");
  }
  console.log(
    `[seo] Wrote ${LEGACY_REDIRECTS.length} legacy redirect stub pages.`,
  );
}

function collectBarePaths() {
  const bare = new Set(["/"]);
  for (const page of [
    "products",
    "guides",
    "applications",
    "capabilities",
    "about",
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
  return [...bare]
    .filter((p) => !LEGACY_REDIRECT_FROM_SET.has(p))
    .sort((a, b) => {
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

function escapeXml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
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
  if (!fs.existsSync(file)) {
    return { slugs: new Set(), maxUpdatedAt: "", updatedAtBySlug: new Map() };
  }
  const src = fs.readFileSync(file, "utf8");
  const slugs = new Set();
  const updatedAtBySlug = new Map();
  let maxUpdatedAt = "";
  for (const match of src.matchAll(/\bslug:\s*"([^"]+)"/g)) {
    slugs.add(match[1]);
  }
  for (const match of src.matchAll(
    /\bslug:\s*"([^"]+)"[\s\S]*?\bupdatedAt:\s*"(\d{4}-\d{2}-\d{2})"/g,
  )) {
    const [, slug, date] = match;
    updatedAtBySlug.set(slug, date);
    if (date > maxUpdatedAt) {
      maxUpdatedAt = date;
    }
  }
  return { slugs, maxUpdatedAt, updatedAtBySlug };
}

function readPrivacyUpdatedDate() {
  const file = path.join(ROOT, "src/i18n/locales/zh/common.json");
  if (!fs.existsSync(file)) return undefined;
  try {
    const parsed = JSON.parse(fs.readFileSync(file, "utf8"));
    const text = String(parsed?.privacy?.updated || "");
    const isoMatch = text.match(/(\d{4}-\d{2}-\d{2})/);
    if (isoMatch) return isoMatch[1];
    const cnMatch = text.match(
      /(\d{4})\s*年\s*(\d{1,2})\s*月\s*(\d{1,2})\s*日/,
    );
    if (cnMatch) {
      return `${cnMatch[1]}-${cnMatch[2].padStart(2, "0")}-${cnMatch[3].padStart(2, "0")}`;
    }
  } catch {
    return undefined;
  }
  return undefined;
}

function isShallowGitRepo() {
  try {
    const out = execFileSync(
      "git",
      [
        "-c",
        `safe.directory=${ROOT_POSIX}`,
        "rev-parse",
        "--is-shallow-repository",
      ],
      { cwd: ROOT, encoding: "utf8" },
    ).trim();
    return out === "true";
  } catch {
    return false;
  }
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
  const missingProducts = [...srcProductIds].filter(
    (id) => !outProducts.has(id),
  );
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
      `[seo][warn] Stale product paths in out/ not in src/content/products/catalog.ts (${staleProducts.length}): ${staleProducts.join(", ")}. Rebuild clean out/ (and configure 301 redirects if already indexed).`,
    );
  }
  if (missingProducts.length > 0) {
    console.warn(
      `[seo][warn] Product IDs in src/content/products/catalog.ts missing from out/ (${missingProducts.length}): ${missingProducts.join(", ")}. Run \`pnpm build\` to sync out/.`,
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
      `[seo][warn] Stale guide paths in out/ not in src/content/guides/catalog.ts (${staleGuides.length}): ${staleGuides.join(", ")}.`,
    );
  }
  if (missingGuides.length > 0) {
    console.warn(
      `[seo][warn] Guide slugs in src/content/guides/catalog.ts missing from out/ (${missingGuides.length}): ${missingGuides.join(", ")}. Run \`pnpm build\` to sync out/.`,
    );
  }
  if (staleApplications.length > 0) {
    console.warn(
      `[seo][warn] Stale application paths in out/ not in src/content/applications/catalog.ts (${staleApplications.length}): ${staleApplications.join(", ")}.`,
    );
  }
  if (missingApplications.length > 0) {
    console.warn(
      `[seo][warn] Application slugs in src/content/applications/catalog.ts missing from out/ (${missingApplications.length}): ${missingApplications.join(", ")}. Run \`pnpm build\` to sync out/.`,
    );
  }
}

const IGNORE_REVS_FILE = ".git-blame-ignore-revs";
const IGNORE_REVS_PATH = path.join(ROOT, IGNORE_REVS_FILE);

function loadIgnoredRevs() {
  const ignored = new Set();
  if (!fs.existsSync(IGNORE_REVS_PATH)) return ignored;
  for (const rawLine of fs
    .readFileSync(IGNORE_REVS_PATH, "utf8")
    .split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const sha = line.split(/\s+/)[0].toLowerCase();
    if (/^[0-9a-f]{40}$/.test(sha)) {
      ignored.add(sha);
    }
  }
  return ignored;
}

function buildGitDateMap(ignoredRevs = new Set()) {
  const fileDates = new Map();
  try {
    const out = execFileSync(
      "git",
      [
        "-c",
        `safe.directory=${ROOT_POSIX}`,
        "log",
        "--name-only",
        "--format=COMMIT:%H %cs",
      ],
      { cwd: ROOT, encoding: "utf8", maxBuffer: 20 * 1024 * 1024 },
    );
    let currentDate = "";
    for (const line of out.split(/\r?\n/)) {
      if (line.startsWith("COMMIT:")) {
        const [sha, date] = line.slice(7).trim().split(/\s+/);
        if (sha && ignoredRevs.has(sha.toLowerCase())) {
          currentDate = "";
        } else {
          currentDate = date && /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : "";
        }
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
      if (!parsed || typeof parsed !== "object") continue;
      if (Array.isArray(parsed["@graph"])) {
        for (const item of parsed["@graph"]) {
          if (item && typeof item === "object") blocks.push(item);
        }
      } else {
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

function latestProductPhotoDate(fileDates, slug) {
  const prefix = `public/media/products/${slug}/`;
  let latest = "";
  for (const [filePath, date] of fileDates) {
    if (date <= latest) continue;
    if (!filePath.startsWith(prefix)) continue;
    if (!/\.(jpe?g|png)$/i.test(filePath)) continue;
    latest = date;
  }
  return latest || undefined;
}

function maxDate(dates) {
  let latest = "";
  for (const date of dates) {
    if (date && date > latest) {
      latest = date;
    }
  }
  return latest || undefined;
}

async function blameLineDates(relPosix, useIgnoreRevs = false) {
  const runBlame = async (extraArgs) => {
    const { stdout } = await execFileAsync(
      "git",
      [
        "-c",
        `safe.directory=${ROOT_POSIX}`,
        "blame",
        ...extraArgs,
        "--line-porcelain",
        relPosix,
      ],
      { cwd: ROOT, encoding: "utf8", maxBuffer: 20 * 1024 * 1024 },
    );
    const dates = [];
    let ts = 0;
    for (const line of stdout.split(/\r?\n/)) {
      if (line.startsWith("committer-time ")) {
        ts = Number(line.slice(15));
      } else if (line.startsWith("\t")) {
        dates.push(
          ts > 0 ? new Date(ts * 1000).toISOString().slice(0, 10) : "",
        );
      }
    }
    return dates;
  };

  if (useIgnoreRevs) {
    try {
      return await runBlame(["--ignore-revs-file", IGNORE_REVS_FILE]);
    } catch {
      // Fallback for shallow clones where ignored revisions are outside history.
    }
  }
  try {
    return await runBlame([]);
  } catch {
    return null;
  }
}

async function extractBlockDates(relPosix, allowedKeys, useIgnoreRevs = false) {
  const result = new Map();
  const fullPath = path.join(ROOT, relPosix);
  if (!fs.existsSync(fullPath)) return result;
  const lineDates = await blameLineDates(relPosix, useIgnoreRevs);
  if (!lineDates) return result;

  const lines = fs.readFileSync(fullPath, "utf8").split(/\r?\n/);
  const openings = [];
  for (let i = 0; i < lines.length; i++) {
    const match = lines[i].match(/^(\s{2,4})["']?([a-z0-9-]+)["']?\s*:\s*\{/);
    if (!match) continue;
    const [, indent, key] = match;
    if (allowedKeys.has(key)) {
      openings.push({ key, indent, start: i });
    }
  }

  for (let i = 0; i < openings.length; i++) {
    const { key, indent, start } = openings[i];
    const closeRe = new RegExp(`^${indent}\\},?\\s*$`);
    let end =
      i + 1 < openings.length ? openings[i + 1].start - 1 : lines.length - 1;
    for (let ln = start + 1; ln <= end; ln++) {
      if (closeRe.test(lines[ln])) {
        end = ln;
        break;
      }
    }
    let latest = "";
    for (let ln = start; ln <= end; ln++) {
      const date = lineDates[ln];
      if (date && date > latest) {
        latest = date;
      }
    }
    if (latest && (!result.has(key) || latest > result.get(key))) {
      result.set(key, latest);
    }
  }
  return result;
}

async function buildContentBlameIndexes(
  locales,
  srcProductIds,
  srcProductGroupIds,
  useIgnoreRevs = false,
) {
  const productBlameDates = new Map();
  const categoryBlameDates = new Map();

  const mergeDate = (map, key, date) => {
    if (!date) return;
    if (!map.has(key) || date > map.get(key)) {
      map.set(key, date);
    }
  };

  const tasks = [];
  for (const locale of locales) {
    const detailsDir = path.join(
      ROOT,
      "src/content/products/locales",
      locale,
      "details",
    );
    if (fs.existsSync(detailsDir)) {
      for (const entry of fs.readdirSync(detailsDir, { withFileTypes: true })) {
        if (!entry.isFile() || !entry.name.endsWith(".ts") || entry.name === "index.ts") {
          continue;
        }
        tasks.push({
          locale,
          relPosix: `src/content/products/locales/${locale}/details/${entry.name}`,
          type: "product",
        });
      }
    }
    tasks.push(
      {
        locale,
        relPosix: `src/content/products/locales/${locale}/seo.ts`,
        type: "product",
      },
      {
        locale,
        relPosix: `src/content/products/locales/${locale}/catalog.ts`,
        type: "product",
      },
      {
        locale,
        relPosix: `src/content/products/categories/${locale}.ts`,
        type: "category",
      },
    );
  }

  for (const task of tasks) {
    if (task.type === "product") {
      const map = await extractBlockDates(
        task.relPosix,
        srcProductIds,
        useIgnoreRevs,
      );
      for (const [slug, date] of map) {
        mergeDate(productBlameDates, `${task.locale}:${slug}`, date);
      }
    } else {
      const map = await extractBlockDates(
        task.relPosix,
        srcProductGroupIds,
        useIgnoreRevs,
      );
      for (const [groupId, date] of map) {
        mergeDate(categoryBlameDates, `${task.locale}:${groupId}`, date);
      }
    }
  }

  return { productBlameDates, categoryBlameDates };
}

function resolveLastMod(barePath, locale, jsonLdBlocks, ctx) {
  const {
    fileDates,
    detailFileIndex,
    productBlameDates,
    categoryBlameDates,
    guidesMaxUpdatedAt,
    applicationsMaxUpdatedAt,
    applicationUpdatedAtBySlug,
    privacyUpdatedDate,
  } = ctx;

  if (barePath.startsWith("/guides/") && barePath !== "/guides/") {
    const article = jsonLdBlocks.find((b) => hasType(b, "TechArticle"));
    const isoMatch =
      article && typeof article.dateModified === "string"
        ? article.dateModified.match(/^(\d{4}-\d{2}-\d{2})(?:$|[T\s])/)
        : null;
    if (isoMatch) {
      return isoMatch[1];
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
    const groupId = barePath.slice("/products/category/".length, -1);
    const blamed = categoryBlameDates.get(`${locale}:${groupId}`);
    if (blamed) return blamed;
    return latestGitDate(fileDates, [
      `src/content/products/categories/${locale}.ts`,
      "src/features/products/category-page.tsx",
      "src/content/products/catalog.ts",
      `src/content/products/locales/${locale}/catalog.ts`,
    ]);
  }

  if (barePath.startsWith("/products/") && barePath !== "/products/") {
    const slug = barePath.slice("/products/".length, -1);
    const blamed = productBlameDates.get(`${locale}:${slug}`);
    const photoDate = latestProductPhotoDate(fileDates, slug);
    const combined = maxDate([blamed, photoDate]);
    if (combined) return combined;
    return latestGitDate(fileDates, [
      detailFileIndex.get(`${locale}:${slug}`),
      `src/content/products/locales/${locale}/seo.ts`,
      `src/content/products/locales/${locale}/catalog.ts`,
    ]);
  }

  if (barePath === "/products/") {
    return maxDate([
      ...productBlameDates.values(),
      latestGitDate(fileDates, [
        "src/features/products/products-page.tsx",
        "src/content/products/catalog.ts",
        `src/content/products/locales/${locale}/catalog.ts`,
        "src/content/site/seo.ts",
      ]),
    ]);
  }

  if (barePath.startsWith("/applications/") && barePath !== "/applications/") {
    const slug = barePath.slice("/applications/".length, -1);
    const catalogDate = applicationUpdatedAtBySlug.get(slug);
    if (catalogDate) {
      return catalogDate;
    }
    return (
      latestGitDate(fileDates, [
        `src/content/applications/locales/${locale}.ts`,
        "src/content/applications/catalog.ts",
        "src/features/applications/application-detail-page.tsx",
      ]) ||
      applicationsMaxUpdatedAt ||
      undefined
    );
  }

  if (barePath === "/applications/") {
    if (applicationsMaxUpdatedAt) {
      return applicationsMaxUpdatedAt;
    }
    return latestGitDate(fileDates, [
      "src/features/applications/applications-index-page.tsx",
      "src/content/site/seo.ts",
      `src/content/applications/locales/${locale}.ts`,
    ]);
  }

  if (barePath === "/capabilities/") {
    return latestGitDate(fileDates, [
      "src/features/capabilities/capabilities-page.tsx",
      "src/features/capabilities/delivery-matrix-card.tsx",
      "src/content/site/delivery-matrix.ts",
      `src/content/capabilities/locales/${locale}.ts`,
      "src/content/capabilities/loader.ts",
      "src/content/site/manufacturing.ts",
      "src/content/site/seo.ts",
    ]);
  }

  if (barePath === "/about/") {
    return latestGitDate(fileDates, [
      "src/features/about/about-page.tsx",
      `src/content/about/locales/${locale}.ts`,
      "src/content/site/company.ts",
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
    return (
      privacyUpdatedDate ||
      latestGitDate(fileDates, ["src/features/legal/privacy-page.tsx"])
    );
  }

  // Homepage
  return latestGitDate(fileDates, [
    "src/features/home/home-page.tsx",
    "src/features/home/hero.tsx",
    "src/features/home/contact.tsx",
    "src/features/manufacturing/workshop-section.tsx",
    "src/content/site/seo.ts",
    "src/content/site/company.ts",
    `src/i18n/locales/${locale}/common.json`,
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
    const productLd = jsonLdBlocks.find(
      (b) => hasType(b, "ItemPage") || hasType(b, "Product"),
    );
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
  const skipFiles = new Set(["og-default.jpg"]);
  const missing = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
      } else if (entry.isFile() && /\.(jpe?g)$/i.test(entry.name)) {
        const relMedia = path.relative(mediaRoot, fullPath).replace(/\\/g, "/").toLowerCase();
        if (skipFiles.has(relMedia)) continue;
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

const DOMESTIC_SEARCH_AND_AI_USER_AGENTS = [
  "Baiduspider",
  "Bytespider",
  "Sogou web spider",
  "YisouSpider",
  "360Spider",
];

const BLOCKED_OVERSEAS_USER_AGENTS = [
  "Googlebot",
  "GoogleOther",
  "Google-Extended",
  "Google-CloudVertexBot",
  "OAI-SearchBot",
  "GPTBot",
  "PerplexityBot",
  "Claude-SearchBot",
  "ClaudeBot",
  "Claude-User",
  "Applebot-Extended",
  "CCBot",
  "Meta-ExternalAgent",
  "cohere-ai",
  "Amazonbot",
  "DuckAssistBot",
];

function buildRobotsTxt(origin) {
  const sections = [
    [
      ...DOMESTIC_SEARCH_AND_AI_USER_AGENTS.map((agent) => `User-agent: ${agent}`),
      "Allow: /",
    ].join("\n"),
    [
      ...BLOCKED_OVERSEAS_USER_AGENTS.map((agent) => `User-agent: ${agent}`),
      "Disallow: /",
    ].join("\n"),
    ["User-agent: *", "Allow: /"].join("\n"),
  ];
  if (origin) {
    const metaLines = [`Sitemap: ${origin}/sitemap.xml`];
    if (fs.existsSync(path.join(OUT_DIR, "llms.txt"))) {
      metaLines.push(`# llms.txt: ${origin}/llms.txt`);
    }
    sections.push(metaLines.join("\n"));
  }
  return `${sections.join("\n\n")}\n`;
}

function cleanLine(value) {
  return String(value || "")
    .replace(/\s+/g, " ")
    .trim();
}

function readCompanyWechat() {
  const file = path.join(ROOT, "src/content/site/company.ts");
  if (!fs.existsSync(file)) return "ShenZhenMinSheng";
  const src = fs.readFileSync(file, "utf8");
  return src.match(/\bwechat:\s*"([^"]+)"/)?.[1] || "ShenZhenMinSheng";
}

function readWorkshopScaleSummary() {
  const fallback = "10 台模切/贴合/分条设备、5 条产线、日产能 80 万件";
  const file = path.join(ROOT, "src/i18n/locales/zh/common.json");
  if (!fs.existsSync(file)) return fallback;
  try {
    const parsed = JSON.parse(fs.readFileSync(file, "utf8"));
    const stats = Array.isArray(parsed?.workshop?.stats) ? parsed.workshop.stats : [];
    const parts = stats
      .map((s) => {
        const val = `${cleanLine(s?.value)}${cleanLine(s?.unit)}`;
        const label = cleanLine(s?.label);
        if (!val) return "";
        if (!label) return val;
        return label === "日产能" ? `${label} ${val}` : `${val}${label}`;
      })
      .filter(Boolean);
    return parts.length > 0 ? parts.join("、") : fallback;
  } catch {
    return fallback;
  }
}

function readTradeFacts() {
  const fallback = {
    sampleNote:
      "常备原材试贴小样及现有公模规格免费寄出；来图非标异形需新开刀模（激光/雕刻/蚀刻）或专采冷门料时，开模前透明报价，大货达到约定数量可抵扣或退还。",
    leadTime: "常规打样 3–5 天，标准大货 7 天内交货（急单可协商加急）",
    delivery: "珠三角支持送货或快递直达，全国常规快递 / 物流发货",
    payment: "支持对公转账、微信 / 支付宝，可开具增值税专用 / 普通发票",
    documents: "常用原厂材料可按需提供上游 TDS 规格书、RoHS / REACH / UL 报告",
  };
  const file = path.join(ROOT, "src/content/site/trade.ts");
  if (!fs.existsSync(file)) return fallback;
  const src = fs.readFileSync(file, "utf8");
  const noteBlock = src.match(/sampleFreightNote[\s\S]*?\};/)?.[0] || src;
  const sampleNote =
    cleanLine(noteBlock.match(/\bzh:\s*(?:\n\s*)?"([^"]+)"/)?.[1]) ||
    fallback.sampleNote;
  const zhTermsBlock =
    src.match(/tradeTermsByLocale[\s\S]*?\bzh:\s*\{[\s\S]*?\};/)?.[0] || "";
  const pickTermValue = (id, def) => {
    const match = zhTermsBlock.match(
      new RegExp(`id:\\s*"${id}"[\\s\\S]*?\\bvalue:\\s*(?:\\n\\s*)?"([^"]+)"`),
    );
    return cleanLine(match?.[1]) || def;
  };
  return {
    sampleNote,
    leadTime: pickTermValue("leadTime", fallback.leadTime),
    delivery: pickTermValue("delivery", fallback.delivery),
    payment: pickTermValue("payment", fallback.payment),
    documents: pickTermValue("documents", fallback.documents),
  };
}

function orderedSlugs(preferredSet, fallbackPaths, prefix) {
  const ordered = [];
  const seen = new Set();
  for (const slug of preferredSet) {
    ordered.push(slug);
    seen.add(slug);
  }
  for (const p of fallbackPaths) {
    if (!p.startsWith(prefix) || p === prefix) continue;
    const slug = p.slice(prefix.length, -1);
    if (!seen.has(slug)) {
      ordered.push(slug);
      seen.add(slug);
    }
  }
  return ordered;
}

function buildLlmsTxt({
  origin,
  barePaths,
  srcProductGroupIds,
  srcGuideSlugs,
  srcApplicationSlugs,
}) {
  const homeBlocks = parseJsonLdBlocks(readOutHtml("/"));
  const org = homeBlocks.find((b) => hasType(b, "Organization")) || {};
  const capBlocks = parseJsonLdBlocks(readOutHtml("/capabilities/"));
  const capService = capBlocks.find((b) => hasType(b, "Service")) || {};
  const contactBlocks = parseJsonLdBlocks(readOutHtml("/contact/"));
  const contactPage = contactBlocks.find((b) => hasType(b, "ContactPage")) || {};
  const aboutBlocks = parseJsonLdBlocks(readOutHtml("/about/"));
  const aboutPage = aboutBlocks.find((b) => hasType(b, "AboutPage")) || {};

  const companyName = cleanLine(
    org.legalName || org.name || "深圳市闽盛科技有限公司",
  );
  const factoryAddress = cleanLine(org.address?.streetAddress);
  const summary = cleanLine(org.description);
  const phone = cleanLine(org.telephone || "+86-13922856837");
  const email = cleanLine(org.email || "boss@minsheng.tech");
  const wechat = readCompanyWechat();
  const workshopScale = readWorkshopScaleSummary();
  const tradeFacts = readTradeFacts();
  const sameAs = Array.isArray(org.sameAs) ? org.sameAs.filter(Boolean) : [];
  const deliveryFormats = Array.isArray(capService.serviceType)
    ? capService.serviceType.map(cleanLine).filter(Boolean)
    : [];

  const categoryOrder = orderedSlugs(
    srcProductGroupIds,
    barePaths,
    "/products/category/",
  );
  const productMetaByUrl = new Map();
  for (const barePath of barePaths) {
    if (
      !barePath.startsWith("/products/") ||
      barePath === "/products/" ||
      barePath.startsWith("/products/category/")
    ) {
      continue;
    }
    const blocks = parseJsonLdBlocks(readOutHtml(barePath));
    const item = blocks.find((b) => hasType(b, "Product") || hasType(b, "ItemPage"));
    if (!item) continue;
    const itemUrl = cleanLine(item.url) || `${origin}${barePath}`;
    productMetaByUrl.set(itemUrl, {
      name: cleanLine(item.name),
      description: cleanLine(item.description),
      url: itemUrl,
    });
  }

  const categories = [];
  const seenProductUrls = new Set();
  for (const groupId of categoryOrder) {
    const routePath = `/products/category/${groupId}/`;
    const blocks = parseJsonLdBlocks(readOutHtml(routePath));
    const col = blocks.find((b) => hasType(b, "CollectionPage"));
    if (!col) continue;
    const catUrl = cleanLine(col.url) || `${origin}${routePath}`;
    const list = Array.isArray(col.mainEntity?.itemListElement)
      ? col.mainEntity.itemListElement
      : [];
    const products = [];
    for (const entry of list) {
      const pUrl = cleanLine(entry.url);
      if (!pUrl) continue;
      seenProductUrls.add(pUrl);
      const meta = productMetaByUrl.get(pUrl);
      products.push({
        name: meta?.name || cleanLine(entry.name),
        description: meta?.description || "",
        url: pUrl,
      });
    }
    categories.push({
      id: groupId,
      name: cleanLine(col.name),
      description: cleanLine(col.description),
      url: catUrl,
      products,
    });
  }

  const uncategorizedProducts = [];
  for (const [pUrl, meta] of productMetaByUrl) {
    if (!seenProductUrls.has(pUrl)) {
      uncategorizedProducts.push(meta);
    }
  }

  const appOrder = orderedSlugs(
    srcApplicationSlugs,
    barePaths,
    "/applications/",
  );
  const applications = [];
  for (const slug of appOrder) {
    const routePath = `/applications/${slug}/`;
    const blocks = parseJsonLdBlocks(readOutHtml(routePath));
    const col = blocks.find((b) => hasType(b, "CollectionPage"));
    if (!col) continue;
    applications.push({
      name: cleanLine(col.name),
      description: cleanLine(col.description),
      url: cleanLine(col.url) || `${origin}${routePath}`,
    });
  }

  const guideOrder = orderedSlugs(srcGuideSlugs, barePaths, "/guides/");
  const guides = [];
  for (const slug of guideOrder) {
    const routePath = `/guides/${slug}/`;
    const blocks = parseJsonLdBlocks(readOutHtml(routePath));
    const article = blocks.find((b) => hasType(b, "TechArticle"));
    if (!article) continue;
    guides.push({
      name: cleanLine(article.headline || article.name),
      description: cleanLine(article.description),
      url: cleanLine(article.url) || `${origin}${routePath}`,
    });
  }

  const lines = [
    `# ${companyName}（闽盛科技）`,
    "",
    `> ${summary || "深圳宝安源头精密模切工厂，主营 3M / 德莎 / DIC / 皇冠双面胶带模切分条，以及 EVA / PE (IXPE/XPE) / PU / EPDM 泡棉、硅胶脚垫、青稞纸与麦拉片背胶定制，支持 3–5 天快速打样与增值税专票。"}`,
    "",
    "## 企业与工厂核心事实",
    `- 企业主体：${companyName} · 深圳宝安源头自主精密模切厂`,
    ...(factoryAddress ? [`- 工厂地址：${factoryAddress}`] : []),
    `- 产线规模与交付形态：${workshopScale}${deliveryFormats.length > 0 ? `；交付形态支持 ${deliveryFormats.join("、")}` : ""}`,
    "- 图纸支持与保密：支持 DXF、DWG、STEP、STP、AI 及标注尺寸 PDF 来图定制，CAD 图纸严格保密",
    `- 打样与大货交期：${tradeFacts.leadTime}；${tradeFacts.sampleNote}`,
    `- 交付与开票合规：${tradeFacts.delivery}；${tradeFacts.payment}；${tradeFacts.documents}`,
    `- 联系方式：电话 \`${phone}\` · 微信 \`${wechat}\` · 邮箱 \`${email}\``,
    ...(sameAs.length > 0 ? [`- 官方档案：${sameAs.join("、")}`] : []),
    "",
    "## 核心栏目入口",
    `- [首页](${origin}/)：深圳闽盛源头模切厂概览、主推胶带与模切基材展示、车间实况与快速联系`,
    `- [产品中心（${productMetaByUrl.size} 款）](${origin}/products/)：覆盖 ${categories.length} 大核心品类的规格参数、基材兼容与选型要点`,
    `- [${cleanLine(capService.name) || "加工工艺与交付"}](${origin}/capabilities/)：${cleanLine(capService.description)}`,
    `- [行业应用方案（${applications.length} 套）](${origin}/applications/)：针对锂电绝缘、消费电子缓震与 FPC、汽车户外密封、LED 导热散热与铭牌高温遮蔽的工况边界与部位选型矩阵`,
    `- [工程选型指南（${guides.length} 篇）](${origin}/guides/)：高频型号横向参数对比、低表面能/硅胶粘接攻略与模切 CAD 图纸交付规范`,
    `- [${cleanLine(aboutPage.name) || "关于我们"}](${origin}/about/)：${cleanLine(aboutPage.description) || "深圳宝安独立精密模切工厂主体资质、厂内四步品控与上游 RoHS/REACH/TDS/SGS 报告说明"}`,
    `- [${cleanLine(contactPage.name) || "联系我们与打样报价"}](${origin}/contact/)：${cleanLine(contactPage.description)}`,
    "",
    "## 产品分类",
    ...categories.map(
      (cat) =>
        `- [${cat.name}（${cat.products.length} 款）](${cat.url})：${cat.description}`,
    ),
    "",
    "## 产品目录",
  ];

  for (const cat of categories) {
    lines.push("", `### ${cat.name}`);
    for (const p of cat.products) {
      lines.push(
        p.description
          ? `- [${p.name}](${p.url})：${p.description}`
          : `- [${p.name}](${p.url})`,
      );
    }
  }

  if (uncategorizedProducts.length > 0) {
    lines.push("", "### 其他产品");
    for (const p of uncategorizedProducts) {
      lines.push(
        p.description
          ? `- [${p.name}](${p.url})：${p.description}`
          : `- [${p.name}](${p.url})`,
      );
    }
  }

  lines.push("", "## 行业应用方案");
  for (const app of applications) {
    lines.push(`- [${app.name}](${app.url})：${app.description}`);
  }

  lines.push("", "## 工程选型指南");
  for (const guide of guides) {
    lines.push(`- [${guide.name}](${guide.url})：${guide.description}`);
  }

  lines.push(
    "",
    "## Optional",
    `- [站点地图 Sitemap](${origin}/sitemap.xml)：全站页面与图片收录索引`,
    `- [隐私政策](${origin}/privacy/)：客户来图保密与隐私保护说明`,
    "",
  );

  return lines.join("\n");
}

async function main() {
  loadEnvFiles();
  checkMediaWebpPairs();

  if (!fs.existsSync(OUT_DIR)) {
    throw new Error("out/ directory not found. Run `next build` first.");
  }

  ensureRootNotFoundHtml();

  const origin = normalizeOrigin(process.env.NEXT_PUBLIC_SITE_URL);
  const imageOrigin =
    normalizeOrigin(process.env.NEXT_PUBLIC_MEDIA_CDN_BASE) ?? origin;

  if (!origin) {
    const staleLlms = path.join(OUT_DIR, "llms.txt");
    if (fs.existsSync(staleLlms)) {
      fs.unlinkSync(staleLlms);
    }
    fs.writeFileSync(
      path.join(OUT_DIR, "robots.txt"),
      buildRobotsTxt(origin),
      "utf8",
    );
    console.log(
      "[seo] NEXT_PUBLIC_SITE_URL is empty: wrote out/robots.txt without Sitemap, skipped out/llms.txt and out/sitemap.xml.",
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
  const {
    slugs: srcApplicationSlugs,
    maxUpdatedAt: applicationsMaxUpdatedAt,
    updatedAtBySlug: applicationUpdatedAtBySlug,
  } = readSrcApplicationInfo();
  const privacyUpdatedDate = readPrivacyUpdatedDate();

  checkCatalogSync(
    barePaths,
    srcProductIds,
    srcProductGroupIds,
    srcGuideSlugs,
    srcApplicationSlugs,
  );

  const llmsTxt = buildLlmsTxt({
    origin,
    barePaths,
    srcProductGroupIds,
    srcGuideSlugs,
    srcApplicationSlugs,
  });
  // Prepend UTF-8 BOM so CloudBase static hosting (serving text/plain without charset=utf-8) renders Chinese cleanly.
  fs.writeFileSync(path.join(OUT_DIR, "llms.txt"), `\uFEFF${llmsTxt}`, "utf8");

  fs.writeFileSync(
    path.join(OUT_DIR, "robots.txt"),
    buildRobotsTxt(origin),
    "utf8",
  );

  if (isShallowGitRepo()) {
    console.warn(
      "[seo][warn] Shallow git clone detected; git-derived <lastmod> dates may collapse to the latest commit.",
    );
  }
  const ignoredRevs = loadIgnoredRevs();
  const useIgnoreRevs = ignoredRevs.size > 0 && fs.existsSync(IGNORE_REVS_PATH);
  const fileDates = buildGitDateMap(ignoredRevs);
  const detailFileIndex = buildProductDetailFileIndex(locales, srcProductIds);
  const { productBlameDates, categoryBlameDates } =
    await buildContentBlameIndexes(
      locales,
      srcProductIds,
      srcProductGroupIds,
      useIgnoreRevs,
    );
  const ctx = {
    fileDates,
    detailFileIndex,
    productBlameDates,
    categoryBlameDates,
    guidesMaxUpdatedAt,
    applicationsMaxUpdatedAt,
    applicationUpdatedAtBySlug,
    privacyUpdatedDate,
  };

  const distinctDates = new Set();
  let totalImages = 0;
  const entries = [];

  for (const barePath of barePaths) {
    for (const locale of locales) {
      const routePath = localizePath(locale, defaultLocale, barePath);
      const loc = `${origin}${routePath}`;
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
    `[seo] Wrote out/llms.txt, out/robots.txt and out/sitemap.xml (${entries.length} URLs, ${totalImages} image tags, ${distinctDates.size} distinct lastmod dates, origin=${origin}).`,
  );

  writeLegacyRedirectPages(origin);
}

main().catch((err) => {
  console.error("[seo] Fatal error:", err);
  process.exit(1);
});
