import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  console.log("Middleware executed for path:");
  return NextResponse.next();
}

// Apply middleware to all routes except /login, api, static files, and Next.js build assets
export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico).*)", // Exclude API routes and static files
  ],
};
