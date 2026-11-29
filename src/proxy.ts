import { siteConfig } from "@/config/site";
import { getKnownPaths, normalizePath } from "@/lib/agent-content";
import { NextResponse, type NextRequest } from "next/server";

const knownPaths = getKnownPaths();

const agentLinkHeader =
  '<https://toolsontip.com/llms.txt>; rel="describedby", <https://toolsontip.com/index.md>; rel="alternate"; type="text/markdown"';

function notFoundResponse() {
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Page not found | ${siteConfig.name}</title>
  <meta name="robots" content="noindex, follow" />
  <style>
    body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #f7f7f8; color: #17171a; font: 16px/1.6 system-ui, sans-serif; }
    main { max-width: 40rem; padding: 2rem; text-align: center; }
    h1 { font-size: 2rem; margin: 0 0 0.75rem; }
    p { color: #55555c; }
    a { color: #3157d5; font-weight: 600; }
  </style>
</head>
<body>
  <main>
    <h1>404 — page not found</h1>
    <p>The page you asked for does not exist on ${siteConfig.name}.</p>
    <p><a href="/">Go to the homepage</a> or <a href="/guides">browse the guides</a>.</p>
  </main>
</body>
</html>`;

  return new Response(html, {
    status: 404,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, follow",
      Link: agentLinkHeader,
      Vary: "Accept, Accept-Encoding",
    },
  });
}

function rewriteToMarkdown(request: NextRequest, path: string) {
  const url = request.nextUrl.clone();
  url.pathname = "/api/markdown";
  url.search = `?path=${encodeURIComponent(path)}`;
  return NextResponse.rewrite(url);
}

export function proxy(request: NextRequest) {
  const normalizedPath = normalizePath(request.nextUrl.pathname);
  const firstSegment = normalizedPath.split("/")[1] ?? "";

  if (
    firstSegment === "api" ||
    firstSegment === "_next" ||
    firstSegment === ".well-known" ||
    normalizedPath.startsWith("/openshop") ||
    normalizedPath.startsWith("/_")
  ) {
    return NextResponse.next();
  }

  const accept = request.headers.get("accept")?.toLowerCase() ?? "";
  if (accept.includes("text/markdown") && knownPaths.has(normalizedPath)) {
    return rewriteToMarkdown(request, normalizedPath);
  }

  if (normalizedPath.endsWith(".md")) {
    const withoutMarkdown = normalizedPath.slice(0, -3);
    const basePath = withoutMarkdown === "/index" ? "/" : normalizePath(withoutMarkdown);
    if (knownPaths.has(basePath)) {
      return rewriteToMarkdown(request, basePath);
    }
    return notFoundResponse();
  }

  if (normalizedPath === "/" || knownPaths.has(normalizedPath)) {
    return NextResponse.next();
  }

  const lastSegment = normalizedPath.split("/").pop() ?? "";
  if (/\.[a-z0-9]+$/i.test(lastSegment)) {
    return NextResponse.next();
  }

  return notFoundResponse();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
