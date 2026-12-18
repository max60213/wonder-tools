import type { MetadataRoute } from "next";
import { locales } from "@/i18n/routing";
import { SITE_ORIGIN, pagePath, type PageKey } from "@/lib/seo";

export const dynamic = "force-static";

const pages: Array<{ page: PageKey; priority: number }> = [
  { page: "home", priority: 1 },
  { page: "image-splitter", priority: 0.9 },
  { page: "match-ratio", priority: 0.9 },
  { page: "qr-code", priority: 0.9 },
  { page: "raw2dng", priority: 0.9 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return pages.flatMap(({ page, priority }) => {
    const languages: Record<string, string> = Object.fromEntries(
      locales.map((l) => [l, `${SITE_ORIGIN}${pagePath(l, page)}`]),
    );
    languages["x-default"] = `${SITE_ORIGIN}${pagePath("en", page)}`;
    return locales.map((locale) => ({
      url: `${SITE_ORIGIN}${pagePath(locale, page)}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority,
      alternates: { languages },
    }));
  });
}
