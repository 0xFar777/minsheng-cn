import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

function emptyAsUndefined(value) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

export const env = createEnv({
  server: {
    NODE_ENV: z.enum(["development", "test", "production"]),
  },
  client: {
    NEXT_PUBLIC_SITE_URL: z.string().url().optional(),
    NEXT_PUBLIC_MEDIA_CDN_BASE: z.string().url().optional(),
    NEXT_PUBLIC_BAIDU_VERIFICATION: z.string().min(1).optional(),
    NEXT_PUBLIC_BING_VERIFICATION: z.string().min(1).optional(),
  },
  runtimeEnv: {
    NODE_ENV: process.env.NODE_ENV,
    NEXT_PUBLIC_SITE_URL: emptyAsUndefined(process.env.NEXT_PUBLIC_SITE_URL),
    NEXT_PUBLIC_MEDIA_CDN_BASE: emptyAsUndefined(
      process.env.NEXT_PUBLIC_MEDIA_CDN_BASE,
    ),
    NEXT_PUBLIC_BAIDU_VERIFICATION: emptyAsUndefined(
      process.env.NEXT_PUBLIC_BAIDU_VERIFICATION,
    ),
    NEXT_PUBLIC_BING_VERIFICATION: emptyAsUndefined(
      process.env.NEXT_PUBLIC_BING_VERIFICATION,
    ),
  },
  skipValidation: ["1", "true"].includes(
    (process.env.SKIP_ENV_VALIDATION ?? "").trim().toLowerCase(),
  ),
});
