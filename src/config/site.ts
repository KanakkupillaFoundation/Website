const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const SITE_URL =
  rawSiteUrl && /^https?:\/\//i.test(rawSiteUrl)
    ? rawSiteUrl.replace(/\/+$/, "")
    : "https://kanakkupilla.in";

export const IS_PREVIEW_HOST =
  SITE_URL.includes("dev.") || SITE_URL.includes("localhost") || SITE_URL.includes("127.0.0.1");

export const siteConfig = {
  name: "Kanakkupilla",
  description:
    "Kanakkupilla is in development: a planned local-first household accountant for India. Explore the intended workflow and release status.",
  url: SITE_URL,
} as const;
