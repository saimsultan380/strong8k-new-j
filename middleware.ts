import { NextResponse, type NextRequest } from "next/server";

const CANONICAL_HOST = "strong8kiptv-uk.com";

/**
 * Single-hop permanent canonical redirect middleware:
 * - www -> non-www
 * - http -> https (on production host)
 * - uppercase paths -> lowercase
 * - /index or /index.html -> /
 * - missing trailing slash -> trailing slash
 * Excludes /api, /_next, /sitemap.xml, /robots.txt, /manifest.webmanifest, and static files.
 */
export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // Exclude internal Next.js routes, APIs, SEO files, and static file extensions
  if (
    pathname.startsWith("/api") ||
    pathname.startsWith("/_next") ||
    pathname === "/sitemap.xml" ||
    pathname === "/robots.txt" ||
    pathname === "/manifest.webmanifest" ||
    pathname === "/favicon.ico" ||
    /\.[a-zA-Z0-9]+$/.test(pathname)
  ) {
    return applyPreviewHeaders(NextResponse.next());
  }

  const hostHeader = request.headers.get("host") ?? "";
  const hostname = hostHeader.split(":")[0].toLowerCase();
  const isLocal =
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname.endsWith(".local");
  const isPreview =
    hostname.endsWith(".vercel.app") ||
    (Boolean(process.env.VERCEL_ENV) &&
      process.env.VERCEL_ENV !== "production");

  const proto =
    request.headers.get("x-forwarded-proto") ??
    request.nextUrl.protocol.replace(":", "");

  // Normalize path in one pass
  let normalizedPath = pathname.toLowerCase();
  if (
    normalizedPath === "/index" ||
    normalizedPath === "/index/" ||
    normalizedPath === "/index.html"
  ) {
    normalizedPath = "/";
  } else if (normalizedPath !== "/" && !normalizedPath.endsWith("/")) {
    normalizedPath = `${normalizedPath}/`;
  }

  const needsHostFix = !isLocal && !isPreview && hostname === `www.${CANONICAL_HOST}`;
  const needsProtoFix = !isLocal && !isPreview && proto === "http";
  const needsPathFix = normalizedPath !== pathname;

  if (needsHostFix || needsProtoFix || needsPathFix) {
    const targetOrigin =
      !isLocal && !isPreview
        ? `https://${CANONICAL_HOST}`
        : `${proto}://${hostHeader}`;
    const destination = `${targetOrigin}${normalizedPath}${search}`;
    return applyPreviewHeaders(NextResponse.redirect(destination, 308));
  }

  return applyPreviewHeaders(NextResponse.next());
}

function applyPreviewHeaders(response: NextResponse) {
  if (
    process.env.VERCEL_ENV &&
    process.env.VERCEL_ENV !== "production"
  ) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return response;
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|manifest.webmanifest).*)",
  ],
};
