import { env } from "@/env.mjs";

export function mediaUrl(path: string): string {
  const base = env.NEXT_PUBLIC_MEDIA_CDN_BASE?.replace(/\/+$/, "");
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  if (!base) {
    return normalizedPath;
  }

  return `${base}${normalizedPath}`;
}

const DEFAULT_VIDEO_CDN_BASE = "https://media.minsheng.tech";

export function videoMediaUrl(path: string): string {
  const base = (
    env.NEXT_PUBLIC_VIDEO_CDN_BASE || DEFAULT_VIDEO_CDN_BASE
  ).replace(/\/+$/, "");
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  return `${base}${normalizedPath}`;
}

export function toWebpPath(path: string): string {
  return path.replace(/\.jpe?g(?=$|[?#])/i, ".webp");
}

export function webpMediaUrl(path: string): string {
  return mediaUrl(toWebpPath(path));
}
