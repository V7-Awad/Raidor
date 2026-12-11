import { featuredCases } from "@/config/featured";
import { NextRequest, NextResponse } from "next/server";
export function proxy(request: NextRequest) {
  const nonce = btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(16))));
  const host = request.headers.get("host") ?? "";
  const isLiveHost = !/^(localhost|127(?:\.\d{1,3}){3}|\[::1\])(?::\d+)?$/i.test(host);
  const isProduction = process.env.NODE_ENV === "production";
  const useHttps = isProduction && isLiveHost;
  const csp = ["default-src 'self'", `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isProduction ? "" : " 'unsafe-eval'"}`, "style-src 'self' 'unsafe-inline'", "img-src 'self' data: blob:", "font-src 'self' data:", "connect-src 'self'", "object-src 'none'", "base-uri 'none'", "frame-src 'none'", "form-action 'self'", "frame-ancestors 'none'", ...(useHttps ? ["upgrade-insecure-requests"] : [])].join("; ");
  const requestHeaders = new Headers(request.headers); requestHeaders.set("x-nonce", nonce); requestHeaders.set("Content-Security-Policy", csp);
  let selected: string | undefined;
  if (request.nextUrl.pathname === "/") {
    const previous = featuredCases.findIndex(slug => slug === request.cookies.get("raider-feature")?.value);
    const index = previous < 0 ? Math.floor(Math.random() * featuredCases.length) : (previous + 1) % featuredCases.length;
    selected = featuredCases[index];
    requestHeaders.set("x-raider-feature", selected);
  }
  const response = NextResponse.next({ request: { headers: requestHeaders } }); response.headers.set("Content-Security-Policy", csp);
  const isDocument = request.headers.get("sec-fetch-dest") === "document"
    || request.headers.get("accept")?.includes("text/html");
  if (isDocument && !request.headers.has("rsc") && ["GET", "HEAD"].includes(request.method)) {
    response.headers.set("Cache-Control", "private, no-cache, max-age=0, must-revalidate");
  }
  if (selected && isDocument && request.method === "GET" && !request.headers.has("rsc")
    && !request.headers.has("next-router-prefetch") && !request.headers.has("purpose")) {
    response.cookies.set("raider-feature", selected, { path: "/", sameSite: "lax", httpOnly: true, secure: useHttps });
  }
  if (useHttps) response.headers.set("Strict-Transport-Security", "max-age=63072000; includeSubDomains; preload");
  return response;
}
export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico|brand/).*)"] };
