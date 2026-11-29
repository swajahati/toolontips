import { guides } from "@/content/guides";
import { siteConfig } from "@/config/site";
import { markdownLink } from "@/lib/agent-content";
import { getPopularTools, getPublishedCategories } from "@/lib/registry";
import { absoluteUrl } from "@/lib/seo";

export function GET() {
  const lines = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    `Base URL: ${siteConfig.url}`,
    "",
    "Toolontips is a free online tools site. Most tools work in the browser. Read each tool page for its exact privacy note before using it with sensitive files or text.",
    "",
    "## Key pages",
    "",
    `- ${markdownLink("Home", "/")}: Start here for search, tool areas and popular tools.`,
    `- ${markdownLink("About Toolontips", "/about")}: Why the site exists and how tools are added.`,
    `- ${markdownLink("Contact", "/contact")}: Email ${siteConfig.owner.email}.`,
    `- ${markdownLink("Privacy Policy", "/privacy")}: Cookies and Google advertising disclosure.`,
    `- ${markdownLink("Terms of Use", "/terms")}: Rules for using the site.`,
    `- ${markdownLink("Disclaimer", "/disclaimer")}: Finance, tax and health information limits.`,
    "",
    "## Tool areas",
    "",
    ...getPublishedCategories().map(
      (category) =>
        `- ${markdownLink(category.name, `/category/${category.slug}`)}: ${category.shortDescription}`,
    ),
    "",
    "## Popular tools",
    "",
    ...getPopularTools(12).map(
      (tool) => `- ${markdownLink(tool.name, `/${tool.slug}`)}: ${tool.description}`,
    ),
    "",
    "## Guides",
    "",
    ...guides.map((guide) => `- ${markdownLink(guide.title, `/guides/${guide.slug}`)}: ${guide.description}`),
    "",
    "## Machine-readable preferences",
    "",
    `- [robots.txt](${absoluteUrl("/robots.txt")}): Crawling rules and Content-Signal preferences.`,
    `- [sitemap.xml](${absoluteUrl("/sitemap.xml")}): Full list of public pages.`,
    `- [MCP Server Card](${absoluteUrl("/.well-known/mcp/server-card.json")}): Discovery document for the read-only MCP endpoint.`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
