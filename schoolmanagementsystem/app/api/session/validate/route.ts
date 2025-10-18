import { NextResponse } from "next/server"

export async function GET(request: Request) {
  const url = new URL(request.url)
  const username = url.searchParams.get("username") || ""
  // In mock mode, consider any non-empty username as "existing"
  const exists = username.trim().length > 0
  return NextResponse.json({ exists })
}
