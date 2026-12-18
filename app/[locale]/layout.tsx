import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { locales, isLocale } from "@/i18n/routing";
import { SITE_NAME, SITE_ORIGIN } from "@/lib/seo";
import "../globals.css";
import "../stepper.css";
import "../seo-content.css";
import "../raw2dng-layout.css";
import "../typography-overrides.css";
import "../resolution.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: { default: SITE_NAME, template: `%s · ${SITE_NAME}` },
  description: "Private, browser-based utilities for image, print and camera workflows.",
  robots: { index: true, follow: true },
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const messages = (await import(`@/messages/${locale}.json`)).default;
  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <div className={`locale-${locale}`}>{children}</div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
