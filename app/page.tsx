import type { Metadata } from "next";
import Link from "next/link";
import { servicesRepo } from "@/lib/repositories/services";
import { projectsRepo } from "@/lib/repositories/projects";
import { pricingRepo } from "@/lib/repositories/pricing";
import { statsRepo } from "@/lib/repositories/stats";
import HomePageClient from "@/components/HomePageClient";
import JsonLd from "@/components/seo/JsonLd";
import { BRAND } from "@/lib/seo/brand";
import { SITE_NAVIGATION_ITEMS } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Adsvar | Performance Ads Agency + Creative Engine",
  description:
    "Adsvar (Adsvar Digital) is a performance ads agency & creative engine in Jakarta specializing in Meta Ads, Google Ads, TikTok Ads, GMV Max, and Shopee Ads with transparent monthly pricing from IDR 4.9M.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Adsvar | Performance Ads Agency + Creative Engine",
    description:
      "Ads that run. Content that sells. Meta, Google, TikTok Shop GMV Max, and Shopee Ads, handled by one dedicated growth team.",
    url: "/",
    type: "website",
    siteName: BRAND.name,
  },
  twitter: {
    title: "Adsvar | Performance Ads Agency + Creative Engine",
    description:
      "Ads that run. Content that sells. Meta, Google, TikTok Shop GMV Max, and Shopee Ads, handled by one dedicated growth team.",
  },
};

export default function Home() {
  const services = servicesRepo.list();
  const projects = projectsRepo.list();
  const pricingPlans = pricingRepo.list();
  const stats = statsRepo.list();

  return (
    <>
      <JsonLd
        id="home-webpage-schema"
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${BRAND.url}/#webpage`,
          name: `${BRAND.name} | ${BRAND.tagline}`,
          description:
            "Adsvar (Adsvar Digital) is a performance ads agency & creative engine in Jakarta specializing in Meta Ads, Google Ads, TikTok Ads, GMV Max, and Shopee Ads with transparent monthly pricing from IDR 4.9M.",
          url: `${BRAND.url}/`,
          isPartOf: {
            "@id": `${BRAND.url}/#website`,
          },
          about: {
            "@id": `${BRAND.url}/#organization`,
          },
          inLanguage: "en-US",
        }}
      />

      {/* Accessible Semantic Sitelinks Navigation (Crawlable by Googlebot without altering visual UI) */}
      <section aria-labelledby="adsvar-brand-overview" className="sr-only">
        <div>
          <h2 id="adsvar-brand-overview">
            Adsvar (Adsvar Digital) — Performance Ads Agency + Creative Engine
          </h2>
          <p>
            Adsvar runs your Meta, Google, TikTok, GMV Max, and Shopee ads, with built-in high-volume creative production engine and transparent pricing.
          </p>
          <nav aria-label="Explore Adsvar Sitelinks">
            {SITE_NAVIGATION_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                itemProp="url"
                itemScope
                itemType="https://schema.org/SiteNavigationElement"
              >
                <span itemProp="name">{item.name}</span>
                <p itemProp="description">{item.description}</p>
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <HomePageClient
        initialServices={services}
        initialProjects={projects}
        initialPlans={pricingPlans}
        initialStats={stats}
      />
    </>
  );
}
