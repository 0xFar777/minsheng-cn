/**
 * @param {string | undefined} value
 * @returns {string | undefined}
 */
function emptyAsUndefined(value) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

/**
 * @param {string} name
 * @param {string | undefined} value
 * @param {boolean} isProduction
 * @returns {string | undefined}
 */
function assertHttpUrl(name, value, isProduction) {
  if (value === undefined) return undefined;
  let parsed;
  try {
    parsed = new URL(value);
  } catch {
    throw new Error(
      `Invalid environment variable ${name}: expected a valid URL`,
    );
  }
  const isLocal =
    parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1";
  if (isProduction && !isLocal) {
    if (parsed.protocol !== "https:") {
      throw new Error(
        `Invalid environment variable ${name}: expected https: URL in production`,
      );
    }
    return value;
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error(
      `Invalid environment variable ${name}: expected http: or https: URL`,
    );
  }
  return value;
}

const VALID_NODE_ENVS = ["development", "test", "production"];

const rawNodeEnv = process.env.NODE_ENV;
const siteUrl = emptyAsUndefined(process.env.NEXT_PUBLIC_SITE_URL);
const mediaCdnBase = emptyAsUndefined(process.env.NEXT_PUBLIC_MEDIA_CDN_BASE);
const videoCdnBase = emptyAsUndefined(process.env.NEXT_PUBLIC_VIDEO_CDN_BASE);
const baiduVerification = emptyAsUndefined(
  process.env.NEXT_PUBLIC_BAIDU_VERIFICATION,
);
const bingVerification = emptyAsUndefined(
  process.env.NEXT_PUBLIC_BING_VERIFICATION,
);

const skipValidation = ["1", "true", "yes"].includes(
  (process.env.SKIP_ENV_VALIDATION ?? "").trim().toLowerCase(),
);

if (!skipValidation && typeof window === "undefined") {
  if (!rawNodeEnv || !VALID_NODE_ENVS.includes(rawNodeEnv)) {
    throw new Error(
      `Invalid environment variable NODE_ENV: expected one of ${VALID_NODE_ENVS.join(", ")}`,
    );
  }
  const isProduction = rawNodeEnv === "production";
  assertHttpUrl("NEXT_PUBLIC_SITE_URL", siteUrl, isProduction);
  assertHttpUrl("NEXT_PUBLIC_MEDIA_CDN_BASE", mediaCdnBase, isProduction);
  assertHttpUrl("NEXT_PUBLIC_VIDEO_CDN_BASE", videoCdnBase, isProduction);
}

/**
 * @type {Readonly<{
 *   NODE_ENV: "development" | "test" | "production";
 *   NEXT_PUBLIC_SITE_URL: string | undefined;
 *   NEXT_PUBLIC_MEDIA_CDN_BASE: string | undefined;
 *   NEXT_PUBLIC_VIDEO_CDN_BASE: string | undefined;
 *   NEXT_PUBLIC_BAIDU_VERIFICATION: string | undefined;
 *   NEXT_PUBLIC_BING_VERIFICATION: string | undefined;
 * }>}
 */
export const env = Object.freeze({
  NODE_ENV: /** @type {"development" | "test" | "production"} */ (
    rawNodeEnv ?? "development"
  ),
  NEXT_PUBLIC_SITE_URL: siteUrl,
  NEXT_PUBLIC_MEDIA_CDN_BASE: mediaCdnBase,
  NEXT_PUBLIC_VIDEO_CDN_BASE: videoCdnBase,
  NEXT_PUBLIC_BAIDU_VERIFICATION: baiduVerification,
  NEXT_PUBLIC_BING_VERIFICATION: bingVerification,
});
