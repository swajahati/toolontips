import { agentTools } from "@/lib/agent-tools";
import { absoluteUrl } from "@/lib/seo";

export const mcpProtocolVersion = "2025-06-18";

export const mcpCardHeaders: Record<string, string> = {
  "Content-Type": "application/json; charset=utf-8",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Cache-Control": "public, max-age=3600",
};

export const mcpServerCard = {
  $schema: "https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json",
  name: "toolsontip.com/tools",
  title: "Toolontips",
  version: "1.0.0",
  description: "Read-only MCP endpoint for discovering public Toolontips tools and categories.",
  websiteUrl: absoluteUrl("/"),
  icons: [{ src: absoluteUrl("/icon.png"), mimeType: "image/png" }],
  remotes: [
    {
      type: "streamable-http",
      url: absoluteUrl("/api/mcp"),
      supportedProtocolVersions: [mcpProtocolVersion],
    },
  ],
  protocolVersion: mcpProtocolVersion,
  serverInfo: {
    name: "toolsontip",
    title: "Toolontips",
    version: "1.0.0",
  },
  documentationUrl: absoluteUrl("/about"),
  iconUrl: absoluteUrl("/icon.png"),
  transport: {
    type: "streamable-http",
    endpoint: absoluteUrl("/api/mcp"),
  },
  capabilities: {
    tools: { listChanged: false },
  },
  authentication: {
    required: false,
    schemes: [],
  },
  instructions:
    "Send JSON-RPC 2.0 POST requests. Start with initialize, then tools/list or tools/call.",
  resources: [],
  tools: agentTools.map((tool) => ({
    name: tool.name,
    title: tool.title,
    description: tool.description,
    inputSchema: tool.inputSchema,
  })),
  prompts: [],
};
