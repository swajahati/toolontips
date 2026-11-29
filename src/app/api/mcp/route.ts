import { agentTools, runAgentTool } from "@/lib/agent-tools";

const protocolVersion = "2025-06-18";

const corsHeaders: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Session-Id",
  "Cache-Control": "no-store",
  "MCP-Protocol-Version": protocolVersion,
};

interface JsonRpcRequest {
  jsonrpc?: string;
  id?: string | number | null;
  method?: string;
  params?: Record<string, unknown>;
}

function rpcResult(id: JsonRpcRequest["id"], result: unknown) {
  return Response.json({ jsonrpc: "2.0", id: id ?? null, result }, { headers: corsHeaders });
}

function rpcError(id: JsonRpcRequest["id"], code: number, message: string) {
  return Response.json(
    { jsonrpc: "2.0", id: id ?? null, error: { code, message } },
    { headers: corsHeaders },
  );
}

function toolResult(name: string, args: Record<string, unknown>) {
  const structuredContent = runAgentTool(name, args);
  const isError =
    "error" in structuredContent && typeof structuredContent.error === "string";

  return {
    content: [{ type: "text", text: JSON.stringify(structuredContent, null, 2) }],
    structuredContent,
    isError,
  };
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: corsHeaders });
}

export function GET() {
  return Response.json(
    {
      name: "Toolontips MCP endpoint",
      version: "1.0.0",
      protocolVersion,
      transport: "streamable-http",
      endpoint: "https://toolsontip.com/api/mcp",
      methods: ["initialize", "ping", "tools/list", "tools/call"],
    },
    { status: 405, headers: { ...corsHeaders, Allow: "POST, OPTIONS" } },
  );
}

export async function POST(request: Request) {
  let body: JsonRpcRequest;

  try {
    body = (await request.json()) as JsonRpcRequest;
  } catch {
    return rpcError(null, -32700, "Parse error");
  }

  if (body.jsonrpc !== "2.0" || typeof body.method !== "string") {
    return rpcError(body.id ?? null, -32600, "Invalid JSON-RPC request");
  }

  if (body.method === "notifications/initialized") {
    return new Response(null, { status: 202, headers: corsHeaders });
  }

  if (body.method === "initialize") {
    return rpcResult(body.id, {
      protocolVersion,
      capabilities: { tools: { listChanged: false } },
      serverInfo: { name: "toolsontip", title: "Toolontips", version: "1.0.0" },
      instructions:
        "This read-only MCP endpoint exposes public Toolontips tool and category information. It does not accept files or personal data.",
    });
  }

  if (body.method === "ping") {
    return rpcResult(body.id, {});
  }

  if (body.method === "tools/list") {
    return rpcResult(body.id, {
      tools: agentTools.map((tool) => ({
        name: tool.name,
        title: tool.title,
        description: tool.description,
        inputSchema: tool.inputSchema,
      })),
    });
  }

  if (body.method === "tools/call") {
    const params = body.params ?? {};
    const name = typeof params.name === "string" ? params.name : "";
    const args =
      params.arguments && typeof params.arguments === "object" && !Array.isArray(params.arguments)
        ? (params.arguments as Record<string, unknown>)
        : {};

    if (!agentTools.some((tool) => tool.name === name)) {
      return rpcResult(body.id, toolResult(name, args));
    }

    return rpcResult(body.id, toolResult(name, args));
  }

  return rpcError(body.id ?? null, -32601, `Method not found: ${body.method}`);
}
