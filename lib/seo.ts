import type { Metadata } from "next";
import { locales, type Locale } from "@/i18n/routing";

export const SITE_ORIGIN = "https://tools.wonderstudio.tw";
export const SITE_NAME = "Wonder Tools";

export type PageKey = "home" | "image-splitter" | "match-ratio" | "qr-code" | "raw2dng";

const ogLocale: Record<Locale, string> = { en: "en_US", "zh-Hant": "zh_TW" };

export function pagePath(locale: Locale, page: PageKey) {
  return page === "home" ? `/${locale}/` : `/${locale}/${page}/`;
}

export function buildMetadata({
  locale,
  page,
  title,
  description,
}: {
  locale: Locale;
  page: PageKey;
  title: string;
  description: string;
}): Metadata {
  const url = pagePath(locale, page);
  const image = `/og/${page}-${locale}.png`;
  const languages: Record<string, string> = Object.fromEntries(
    locales.map((l) => [l, pagePath(l, page)]),
  );
  languages["x-default"] = pagePath("en", page);
  const fullTitle = `${title} · ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      url,
      locale: ogLocale[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
      images: [{ url: image, width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] },
  };
}
