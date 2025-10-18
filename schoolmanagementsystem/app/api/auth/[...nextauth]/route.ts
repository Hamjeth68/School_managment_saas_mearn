// Temporarily disabled - Authentication removed
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ message: "Authentication is currently disabled" });
}

export async function POST() {
  return NextResponse.json({ message: "Authentication is currently disabled" });
}

/* Original NextAuth code - commented out
import { authOptions } from "@/lib/auth";
import NextAuth from "next-auth/next";

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
*/
