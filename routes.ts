/** Routes anyone can visit (no login needed) */
export const publicRoutes: string[] = [
  "/"
];

/** Auth pages (login/register) */
export const authRoutes: string[] = [
  "/auth/sign-in",
];

/** Routes that REQUIRE login */
export const protectedRoutes: string[] = [
  "/dashboard"
];

/** NextAuth API prefix */
export const apiAuthPrefix = "/api/auth";

/** Where user goes AFTER login */
export const DEFAULT_LOGIN_REDIRECT = "/";
