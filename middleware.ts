import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

import {
  publicRoutes,
  authRoutes,
  apiAuthPrefix,
  DEFAULT_LOGIN_REDIRECT,
} from "@/routes";

const secret = process.env.NEXTAUTH_SECRET;

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // 1️⃣ Allow NextAuth API routes
  if (pathname.startsWith(apiAuthPrefix)) {
    return NextResponse.next();
  }

  // 2️⃣ Check login status
  const token = await getToken({ req, secret });
  const isLoggedIn = !!token;

  const isPublicRoute = publicRoutes.includes(pathname);
  const isAuthRoute = authRoutes.includes(pathname);

  // 3️⃣ Logged-in user visiting auth page → redirect to /
  if (isAuthRoute && isLoggedIn) {
    return NextResponse.redirect(
      new URL(DEFAULT_LOGIN_REDIRECT, req.url)
    );
  }

  // 4️⃣ Not logged in & trying PROTECTED route → redirect
  if (!isLoggedIn && !isPublicRoute && !isAuthRoute) {
    return NextResponse.redirect(
      new URL("/", req.url)
    );
  }

  // 5️⃣ Allow everything else
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|.*\\..*).*)"],
};
