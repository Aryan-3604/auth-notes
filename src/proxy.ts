import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

export function proxy
(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // ✅ Public routes (NO auth check)
  const publicRoutes = ["/", "/login", "/register"];

  if (publicRoutes.includes(pathname)) {
    return NextResponse.next();
  }

  // ✅ Protect dashboard & API routes
  if (pathname.startsWith("/dashboard") || pathname.startsWith("/api/notes")) {
    const token = req.cookies.get("token")?.value;

    if (!token) {
      return NextResponse.redirect(new URL("/login", req.url));
    }

    try {
      jwt.verify(token, process.env.JWT_SECRET!);
      return NextResponse.next();
    } catch {
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }

  return NextResponse.next();
}
