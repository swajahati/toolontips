import { siteConfig } from "@/config/site";
import { getGuideBySlug, guides } from "@/content/guides";
import { getToolContent } from "@/content/tools";
import { type GuideContent } from "@/content/guides/types";
import { type ToolContent } from "@/content/tools/types";
import { getAllTools, getCategoryBySlug, getPopularTools, getPublishedCategories } from "@/lib/registry";
import { absoluteUrl } from "@/lib/seo";
import type { Category, Tool } from "@/types";

interface StaticPage {
  title: string;
  description: string;
  note?: string;
}

const staticPages: Record<string, StaticPage> = {
  "/": {
    title: siteConfig.name,
    description: siteConfig.description,
    note: "Free tools with no sign-up. Browser-based tools say so on their own page.",
  },
  "/about": {
    title: "About Toolontips",
    description: "Why Toolontips exists and how the tool library is built.",
  },
  "/contact": {
    title: "Contact Toolontips",
    description: "How to reach the Toolontips team.",
    note: `Email: ${siteConfig.owner.email}`,
  },
  "/privacy": {
    title: "Privacy Policy",
    description: "How Toolontips handles cookies, Google ads and visitor information.",
  },
  "/terms": {
    title: "Terms of Use",
    description: "The rules for using the Toolontips website and tools.",
  },
  "/disclaimer": {
    title: "Disclaimer",
    description: "Finance, tax and health tools on Toolontips are informational only.",
  },
  "/editorial-policy": {
    title: "Editorial Policy",
    description: "How Toolontips writes, checks, corrects and updates its pages.",
  },
  "/guides": {
    title: "Practical guides",
    description: "Original step-by-step guides for everyday document and tool work.",
  },
};

export function normalizePath(raw: string): string {
  const withoutQuery = raw.split("?")[0] || "/";
  const withSlash = withoutQuery.startsWith("/") ? withoutQuery : `/${withoutQuery}`;
  return withSlash.replace(/\/+$/, "") || "/";
}

export function markdownLink(title: string, path: string): string {
  const markdownPath = path === "/" ? "/index.md" : `${path}.md`;
  return `[${title}](${absoluteUrl(markdownPath)})`;
}

export function getKnownPaths(): Set<string> {
  return new Set<string>([
    ...Object.keys(staticPages),
    ...getAllTools().map((tool) => `/${tool.slug}`),
    ...getPublishedCategories().map((category) => `/category/${category.slug}`),
    ...guides.map((guide) => `/guides/${guide.slug}`),
  ]);
}

function markdownHeader(title: string, description: string, path: string): string {
  return `# ${title}\n\n> ${description}\n\nSource page: ${absoluteUrl(path)}\n\n`;
}

function markdownSections(
  items: { heading: string; paragraphs: string[]; bullets?: string[] }[],
): string {
  return items
    .map((section) => {
      const paragraphs = section.paragraphs.join("\n\n");
      const bullets = section.bullets?.length
        ? `\n\n${section.bullets.map((bullet) => `- ${bullet}`).join("\n")}`
        : "";
      return `## ${section.heading}\n\n${paragraphs}${bullets}\n`;
    })
    .join("\n");
}

function markdownFaqs(items: { question: string; answer: string }[]): string {
  if (items.length === 0) return "";
  const body = items
    .map((item) => `### ${item.question}\n\n${item.answer}`)
    .join("\n\n");
  return `## Frequently asked questions\n\n${body}\n`;
}

function homeMarkdown(): string {
  const popular = getPopularTools(8);
  const categories = getPublishedCategories();
  const lines = [
    markdownHeader(siteConfig.name, siteConfig.description, "/"),
    `Base URL: ${siteConfig.url}\n`,
    "## Popular tools\n",
    ...popular.map((tool) => `- ${markdownLink(tool.name, `/${tool.slug}`)}: ${tool.description}`),
    "\n## Tool areas\n",
    ...categories.map(
      (category) =>
        `- ${markdownLink(category.name, `/category/${category.slug}`)}: ${category.shortDescription}`,
    ),
    "\n## Guides\n",
    ...guides.map((guide) => `- ${markdownLink(guide.title, `/guides/${guide.slug}`)}: ${guide.description}`),
    "\n## Site information\n",
    `- ${markdownLink("About Toolontips", "/about")}: Why the site exists and how tools are added.`,
    `- ${markdownLink("Contact", "/contact")}: Email ${siteConfig.owner.email}.`,
    `- ${markdownLink("Privacy Policy", "/privacy")}: Cookies and Google advertising disclosure.`,
    `- ${markdownLink("Terms of Use", "/terms")}: Rules for using the site.`,
    `- ${markdownLink("Disclaimer", "/disclaimer")}: Finance, tax and health information limits.`,
    `- ${markdownLink("Editorial Policy", "/editorial-policy")}: How pages are written, checked and corrected.`,
    `\nPrivacy note: ${staticPages["/"].note ?? ""}\n`,
  ];

  return `${lines.join("\n")}\n`;
}

function staticMarkdown(path: string, page: StaticPage): string {
  return `${markdownHeader(page.title, page.description, path)}${page.note ? `${page.note}\n\n` : ""}Full written page: ${absoluteUrl(path)}\n`;
}

function toolMarkdown(tool: Tool, content: ToolContent | undefined): string {
  const category = getCategoryBySlug(tool.categorySlug);
  const parts = [
    markdownHeader(tool.name, tool.description, `/${tool.slug}`),
    `Category: ${category?.name ?? tool.categorySlug}\n\n`,
    `Keywords: ${tool.keywords.join(", ")}\n\n`,
  ];

  if (content) {
    parts.push(`${content.intro}\n\n`);
    parts.push(markdownSections(content.sections));
    parts.push(markdownFaqs(content.faqs));
    parts.push(`## Privacy note\n\n${content.privacyNote}\n`);
  } else {
    parts.push(`Open the tool: ${absoluteUrl(`/${tool.slug}`)}\n`);
  }

  return parts.join("\n");
}

function categoryMarkdown(category: Category): string {
  const path = `/category/${category.slug}`;
  const tools = getAllTools().filter((tool) => tool.categorySlug === category.slug);
  const parts = [
    markdownHeader(category.name, category.shortDescription, path),
    `${category.intro.join("\n\n")}\n\n`,
    "## Tools in this area\n",
    ...tools.map((tool) => `- ${markdownLink(tool.name, `/${tool.slug}`)}: ${tool.description}`),
    "\n",
  ];

  return parts.join("\n");
}

function guideMarkdown(guide: GuideContent): string {
  const path = `/guides/${guide.slug}`;
  const parts = [
    markdownHeader(guide.title, guide.description, path),
    `Last updated: ${guide.updated}\n\n`,
    `${guide.intro}\n\n`,
    markdownSections(guide.sections),
    markdownFaqs(guide.faqs),
  ];

  const related = guide.relatedTools
    .map((slug) => {
      const tool = getAllTools().find((item) => item.slug === slug);
      return tool ? `- ${markdownLink(tool.name, `/${tool.slug}`)}` : "";
    })
    .filter(Boolean);

  if (related.length > 0) {
    parts.push(`## Related tools\n\n${related.join("\n")}\n`);
  }

  return parts.join("\n");
}

export function getMarkdownForPath(rawPath: string): string | null {
  const path = normalizePath(rawPath);

  if (!getKnownPaths().has(path)) return null;

  if (path === "/") return homeMarkdown();

  const staticPage = staticPages[path];
  if (staticPage) return staticMarkdown(path, staticPage);

  const tool = getAllTools().find((item) => `/${item.slug}` === path);
  if (tool) return toolMarkdown(tool, getToolContent(tool.slug));

  if (path.startsWith("/category/")) {
    const category = getCategoryBySlug(path.slice("/category/".length));
    if (category && getPublishedCategories().some((item) => item.slug === category.slug)) {
      return categoryMarkdown(category);
    }
    return null;
  }

  if (path.startsWith("/guides/")) {
    const guide = getGuideBySlug(path.slice("/guides/".length));
    if (guide) return guideMarkdown(guide);
  }

  return null;
}
