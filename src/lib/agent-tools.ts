import { absoluteUrl } from "@/lib/seo";
import { getAllTools, getPublishedCategories, searchTools } from "@/lib/registry";

export interface AgentTool {
  name: string;
  title: string;
  description: string;
  inputSchema: {
    type: "object";
    properties: Record<string, unknown>;
    required?: string[];
  };
}

export const agentTools: AgentTool[] = [
  {
    name: "search_tools",
    title: "Search Toolontips tools",
    description:
      "Find free online tools on Toolontips by name, keyword, task or category. Returns tool names, descriptions and links.",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "What the user wants to do, for example 'compress pdf' or 'count words'.",
        },
        limit: {
          type: "integer",
          minimum: 1,
          maximum: 20,
          description: "Maximum number of results to return. Defaults to 8.",
        },
      },
      required: ["query"],
    },
  },
  {
    name: "list_categories",
    title: "List Toolontips categories",
    description:
      "List the published categories on Toolontips and the number of working tools in each one.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "list_tools",
    title: "List Toolontips tools",
    description: "List every working tool on Toolontips with its category and link.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
];

function asLimit(value: unknown): number {
  const parsed = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(parsed)) return 8;
  return Math.min(20, Math.max(1, Math.trunc(parsed)));
}

export function runAgentTool(name: string, input: Record<string, unknown> = {}) {
  switch (name) {
    case "search_tools": {
      const query = typeof input.query === "string" ? input.query.trim() : "";
      if (!query) {
        return { query, results: [], error: "A non-empty query is required." };
      }

      const results = searchTools(query, asLimit(input.limit)).map((tool) => ({
        name: tool.name,
        slug: tool.slug,
        description: tool.description,
        url: absoluteUrl(`/${tool.slug}`),
      }));

      return { query, results };
    }

    case "list_categories": {
      const categories = getPublishedCategories().map((category) => ({
        name: category.name,
        slug: category.slug,
        url: absoluteUrl(`/category/${category.slug}`),
        toolCount: getAllTools().filter((tool) => tool.categorySlug === category.slug).length,
      }));

      return { categories };
    }

    case "list_tools": {
      const tools = getAllTools().map((tool) => ({
        name: tool.name,
        slug: tool.slug,
        description: tool.description,
        categorySlug: tool.categorySlug,
        url: absoluteUrl(`/${tool.slug}`),
      }));

      return { tools };
    }

    default:
      return { error: `Unknown tool: ${name}` };
  }
}
