import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { ToolCard } from "@/components/ToolCard";
import type { Locale } from "@/i18n/routing";
import { buildMetadata, SITE_NAME, SITE_ORIGIN } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = (await import("@/i18n/messages")).getMessages(locale).home;
  return buildMetadata({ locale, page: "home", title: t.metadataTitle, description: t.metadataDescription });
}

export default async function HomePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = (await import("@/i18n/messages")).getMessages(locale).home;
  const site = (await import("@/i18n/messages")).getMessages(locale).site;
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "WebSite", name: SITE_NAME, url: `${SITE_ORIGIN}/${locale}/`, inLanguage: locale, description: t.metadataDescription, publisher: { "@type": "Organization", name: "Wonder Studio", url: "https://wonderstudio.tw" } },
  ];
  return <main><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /><SiteHeader locale={locale} active="home" />
    <section className="landing-hero"><p className="kicker">{t.kicker}</p><h1>{t.title}<br /><em>{t.titleEmphasis}</em></h1><p>{t.intro}</p></section>
    <section className="tool-index" aria-label={site.availableTools}>
      <ToolCard locale={locale} code="01" href="/image-splitter/" title={t.splitTitle} description={t.splitDescription} accent="signal" />
      <ToolCard locale={locale} code="02" href="/match-ratio/" title={t.resolutionTitle} description={t.resolutionDescription} accent="signal" />
      <ToolCard locale={locale} code="03" href="/qr-code/" title={t.qrTitle} description={t.qrDescription} accent="amber" />
      <ToolCard locale={locale} code="04" href="/raw2dng/" title={t.rawTitle} description={t.rawDescription} accent="violet" />
    </section>
  </main>;
}
