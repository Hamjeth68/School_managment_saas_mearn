import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  // Simply pass through all requests without any authentication
  return NextResponse.next();
}

// Export empty config to disable middleware matching
// This effectively disables the middleware
export const config = {
  matcher: [],
};
