import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import "./src/env.mjs";

const root = path.dirname(fileURLToPath(import.meta.url));
const workerSrc = path.join(
  root,
  "node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs",
);
const workerDest = path.join(root, "public/maplibre-gl-worker.mjs");
// MapLibre 的绘图线程必须和页面同源。打包器拼不出这个文件的地址，所以启动时复制到 public。
if (
  !fs.existsSync(workerDest) ||
  !fs.readFileSync(workerSrc).equals(fs.readFileSync(workerDest))
) {
  fs.copyFileSync(workerSrc, workerDest);
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
};

export default nextConfig;
