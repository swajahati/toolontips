import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Container } from "@/components/layout/Container";
import { GuideLinks } from "@/components/related/GuideLinks";
import { ToolCard } from "@/components/related/ToolCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { guides } from "@/content/guides";
import { t } from "@/i18n/translations";
import {
  getCategoryBySlug,
  getPublishedCategories,
  getToolsForCategory,
  isCategoryPublished,
} from "@/lib/registry";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category || !isCategoryPublished(slug)) {
    return pageMetadata({
      title: t("category.notFoundTitle"),
      description: t("category.notFoundDescription"),
      path: `/category/${slug}`,
      noIndex: true,
    });
  }

  return pageMetadata({
    title: category.name,
    description: category.shortDescription,
    path: `/category/${slug}`,
  });
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category || !isCategoryPublished(slug)) notFound();

  const tools = getToolsForCategory(slug);
  const toolSlugs = new Set(tools.map((tool) => tool.slug));
  const relatedGuides = guides.filter((guide) =>
    guide.relatedTools.some((toolSlug) => toolSlugs.has(toolSlug)),
  );
  const otherCategories = getPublishedCategories().filter((item) => item.slug !== slug);

  return (
    <Container className="py-10">
      <Breadcrumbs
        items={[
          { name: t("category.breadcrumb"), path: "/#tool-areas" },
          { name: category.name },
        ]}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: t("category.breadcrumb"), path: "/" },
          { name: category.name, path: `/category/${slug}` },
        ])}
      />
      <header className="mt-8 max-w-3xl">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{category.name}</h1>
        <div className="mt-5 space-y-4 text-sm leading-7 text-muted sm:text-base">
          {category.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </header>

      <section className="mt-12">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-xl font-bold tracking-tight">{t("category.toolsTitle")}</h2>
          <span className="text-xs text-muted">{t("category.count", { count: tools.length })}</span>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>
      <GuideLinks guides={relatedGuides} />
      {otherCategories.length > 0 && (
        <section className="mx-auto mt-14 max-w-3xl">
          <h2 className="text-xl font-bold tracking-tight">{t("category.otherAreas")}</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {otherCategories.map((item) => (
              <Link
                key={item.slug}
                href={`/category/${item.slug}`}
                className="rounded-xl border border-border bg-surface p-4 text-sm font-semibold hover:text-primary"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </section>
      )}
    </Container>
  );
}
