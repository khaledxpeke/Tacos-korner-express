import { NextResponse, type NextRequest } from "next/server";

const loyaltyPages = new Set(["login", "signup", "points", "link"]);

export function middleware(request: NextRequest) {
  if (process.env.LOYALTY_ROOT !== "1") return NextResponse.next();

  const { pathname } = request.nextUrl;

  if (pathname === "/fidelite" || pathname.startsWith("/fidelite/")) {
    const url = request.nextUrl.clone();
    const rest = pathname.slice("/fidelite".length);
    url.pathname = rest === "" ? "/" : rest;
    return NextResponse.redirect(url);
  }

  const page = pathname.split("/").filter(Boolean)[0] ?? "";
  if (pathname !== "/" && !loyaltyPages.has(page)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? "/fidelite" : `/fidelite${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
