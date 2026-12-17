import localFont from "next/font/local";

export const inter = localFont({
  src: [
    {
      path: "../fonts/Inter-latin-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/Inter-latin-600.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-inter",
  fallback: ["PingFang SC", "Microsoft YaHei", "sans-serif"],
});
