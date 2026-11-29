import { siteConfig } from "@/config/site";
import type { GuideContent } from "@/content/guides/types";
import { t } from "@/i18n/translations";
import { getPopularTools, getPublishedCategories } from "@/lib/registry";
import { absoluteUrl } from "@/lib/seo";
import type { Tool } from "@/types";

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: siteConfig.locale,
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteConfig.url}/?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    email: siteConfig.owner.email,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: siteConfig.owner.email,
        availableLanguage: ["en"],
      },
    ],
  };
}

export function homePageJsonLd() {
  const popular = getPopularTools(6);
  const categories = getPublishedCategories();

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: `${siteConfig.name} | ${t("site.defaultTitle")}`,
        description: siteConfig.description,
        url: siteConfig.url,
        inLanguage: siteConfig.locale,
        isPartOf: { "@type": "WebSite", name: siteConfig.name, url: siteConfig.url },
      },
      {
        "@type": "Service",
        name: "Free online tools",
        description:
          "Free browser-based tools for PDFs, images, finance, text and everyday tasks, with no sign-up.",
        provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
        areaServed: "Worldwide",
        availableLanguage: ["en"],
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
      {
        "@type": "ItemList",
        name: "Popular tools",
        itemListElement: popular.map((tool, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: tool.name,
          url: absoluteUrl(`/${tool.slug}`),
        })),
      },
      {
        "@type": "ItemList",
        name: "Tool areas",
        itemListElement: categories.map((category, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: category.name,
          url: absoluteUrl(`/category/${category.slug}`),
        })),
      },
    ],
  };
}

export function breadcrumbJsonLd(items: { name: string; path?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path ?? "/"),
    })),
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function articleJsonLd(guide: GuideContent, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    url: absoluteUrl(path),
    datePublished: guide.updated,
    dateModified: guide.updated,
    inLanguage: siteConfig.locale,
    author: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    mainEntityOfPage: absoluteUrl(path),
  };
}

export function webApplicationJsonLd(tool: Tool) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: tool.name,
    description: tool.description,
    url: absoluteUrl(`/${tool.slug}`),
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any modern web browser",
    browserRequirements: "Requires JavaScript",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };
}
