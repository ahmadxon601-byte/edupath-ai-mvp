import { NextResponse } from "next/server";

// Ochiq (auth talab qilmaydigan) yo'llar.
const PUBLIC_PATHS = ["/login", "/auth", "/api/auth"];

export function middleware(req) {
  const { pathname } = req.nextUrl;

  // Statik fayllar va public yo'llarni o'tkazib yuboramiz.
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/favicon") ||
    pathname.startsWith("/assets") ||
    pathname.startsWith("/data") ||
    PUBLIC_PATHS.some((path) => pathname.startsWith(path))
  ) {
    const response = NextResponse.next();
    response.headers.set("x-pathname", pathname);
    return response;
  }

  const session = req.cookies.get("session");
  if (!session?.value) {
    const loginUrl = new URL("/login", req.url);
    if (pathname) {
      loginUrl.searchParams.set("next", pathname);
    }
    return NextResponse.redirect(loginUrl);
  }

  const response = NextResponse.next();
  response.headers.set("x-pathname", pathname);
  return response;
}

export const config = {
  matcher: ["/((?!_next|favicon\\.ico|data/).*)"],
};
