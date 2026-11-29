import type { NextRequest } from "next/server";
import { getMarkdownForPath } from "@/lib/agent-content";

export function GET(request: NextRequest) {
  const requestedPath = request.nextUrl.searchParams.get("path") ?? "/";
  const markdown = getMarkdownForPath(requestedPath);

  if (!markdown) {
    return new Response("Markdown page not found", {
      status: 404,
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
    });
  }

  return new Response(markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
