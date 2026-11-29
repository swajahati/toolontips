import { mcpCardHeaders, mcpServerCard } from "@/lib/mcp-card";

export function GET() {
  return Response.json(mcpServerCard, { headers: mcpCardHeaders });
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: mcpCardHeaders });
}
