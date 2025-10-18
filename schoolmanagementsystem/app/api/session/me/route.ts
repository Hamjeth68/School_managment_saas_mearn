import { NextResponse } from "next/server"

type Role = "admin" | "teacher" | "student" | "parent"

const COOKIE_NAME = "mock_session"

function readSessionCookie(request: Request): { id: string; email: string; name: string; role: Role } | null {
  const cookie = request.headers.get("cookie") || ""
  const match = cookie.match(new RegExp(`${COOKIE_NAME}=([^;]+)`))
  if (!match) return null
  try {
    return JSON.parse(decodeURIComponent(match[1]))
  } catch {
    return null
  }
}

export async function GET(request: Request) {
  const user = readSessionCookie(request) || {
    id: "1",
    email: "demo@taksilasys.com",
    name: "Demo User",
    role: "admin" as Role,
  }

  return NextResponse.json({ user })
}
