// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
const protectedPrefixes = [
  "/books",
  "/publishers",
  "/authors",
  "/card",
  "/orders",
];
export function middleware(request: NextRequest) {
  const refreshToken = request.cookies.get("refreshToken")?.value;

  const pathname = request.nextUrl.pathname;

  // If user is authenticated and tries to access auth pages, redirect to /books
  if (
    refreshToken &&
    (pathname === "/" || pathname === "/signin" || pathname === "/signup")
  ) {
    return NextResponse.redirect(new URL("/books", request.url));
  }
  const isProtected = protectedPrefixes.some((prefix) =>
    pathname.startsWith(prefix)
  );
  if (isProtected && !refreshToken) {
    return NextResponse.redirect(new URL("/signin", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/signin",
    "/signup",
    "/books/:path*",
    "/publishers/:path*",
    "/authors/:path*",
    "/card/:path*",
    "/orders/:path*",
  ],
};
