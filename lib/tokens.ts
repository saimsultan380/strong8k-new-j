export type ThemeMode = "light" | "dark";

export const THEME_STORAGE_KEY = "strong8k-theme";

/**
 * Sampled directly from strong-8k.PNG luminance ramp:
 * p99 #FFDD88 -> p85 #FCD379 -> p70 #F2BF5F -> p50 #E6AE4C -> p15 #D08E2C -> p05 #AF6819
 */
export const BRAND_GOLD = {
  highlight: "#FFDD88",
  300: "#FCD379",
  400: "#F2BF5F",
  500: "#E6AE4C",
  600: "#D08E2C",
  700: "#AF6819",
  textOnLight: "#A56216",
} as const;

export const THEME_PALETTES = {
  light: {
    bg: "#FFFFFF",
    surface1: "#FFFFFF",
    surface2: "#FCF9F2",
    border: "#EDE4D3",
    borderStrong: "#DFCFAF",
    text: "#14110B",
    text2: "#595042",
    accentFill: "#E6AE4C",
    accentFillHover: "#F2BF5F",
    accentOnFill: "#14110B",
    accentText: "#A56216",
    themeColorMeta: "#FFFFFF",
  },
  dark: {
    bg: "#000000",
    surface1: "#0B0A08",
    surface2: "#14110C",
    border: "#241E14",
    borderStrong: "#3D3220",
    text: "#F7F3EA",
    text2: "#ACA392",
    accentFill: "#E6AE4C",
    accentFillHover: "#FFDD88",
    accentOnFill: "#14110B",
    accentText: "#F2BF5F",
    themeColorMeta: "#000000",
  },
} as const;

export const LAYOUT_TOKENS = {
  containerMaxPx: 1280,
  gridColumns: 12,
  spacingUnitPx: 8,
  minTouchTargetPx: 44,
  breakpoints: {
    xs: 360,
    md: 768,
    lg: 1024,
    xl: 1440,
    xxl: 1920,
  },
  radius: {
    xs: "6px",
    sm: "10px",
    md: "16px",
    lg: "22px",
  },
} as const;

export const BRAND_ASSETS = {
  logoPng: "/brand/strong-8k-logo.png",
  logoWebp: "/brand/strong-8k-logo.webp",
  logoSmallPng: "/brand/strong-8k-logo-sm.png",
  logoSmallWebp: "/brand/strong-8k-logo-sm.webp",
  logoSvg: "/brand/strong-8k-logo.svg",
  motif8kSvg: "/brand/8k-motif.svg",
  ogImagePng: "/brand/og-image.png",
  ogImageWebp: "/brand/og-image.webp",
  heroGraphicWebp: "/brand/strong-8k-hero.webp",
  heroGraphicPng: "/brand/strong-8k-hero.png",
  devicesGraphicWebp: "/brand/strong-8k-devices.webp",
  devicesGraphicPng: "/brand/strong-8k-devices.png",
  resellerGraphicWebp: "/brand/strong-8k-reseller.webp",
  resellerGraphicJpg: "/brand/strong-8k-reseller.jpg",
  closingGraphicWebp: "/brand/strong-8k-closing.webp",
  closingGraphicJpg: "/brand/strong-8k-closing.jpg",
  faviconIco: "/favicon.ico",
  logoDimensions: {
    full: { width: 783, height: 936 },
    small: { width: 268, height: 320 },
    og: { width: 1200, height: 630 },
    heroGraphic: { width: 732, height: 477 },
    devicesGraphic: { width: 1024, height: 576 },
    resellerGraphic: { width: 962, height: 840 },
    closingGraphic: { width: 975, height: 878 },
  },
} as const;
