import { NextRequest, NextResponse } from "next/server";

const protectedPaths = ["/profile", "/article-create", "/my-applications", "/notifications"];

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isProtected = protectedPaths.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );

  if (!isProtected) {
    return NextResponse.next();
  }

  const accessToken = request.cookies.get("access_token")?.value;
  const refreshToken = request.cookies.get("refresh_token")?.value;

  // If no tokens at all, redirect to home
  if (!accessToken && !refreshToken) {
    const url = request.nextUrl.clone();
    url.pathname = "/";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/profile/:path*",
    "/article-create/:path*",
    "/my-applications/:path*",
    "/notifications/:path*",
  ],
};
