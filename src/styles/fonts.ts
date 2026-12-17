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
  fallback: [
    "PingFang SC",
    "Microsoft YaHei",
    "Noto Sans Thai",
    "Leelawadee UI",
    "Thonburi",
    "Tahoma",
    "sans-serif",
  ],
});

export const interVietnamese = localFont({
  src: [
    {
      path: "../fonts/Inter-vietnamese-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/Inter-vietnamese-600.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  variable: "--font-inter-vi",
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB",
    },
  ],
});
