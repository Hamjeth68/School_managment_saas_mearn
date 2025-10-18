import { NextResponse } from "next/server"

type Role = "admin" | "teacher" | "student" | "parent"
const COOKIE_NAME = "mock_session"

export async function POST(request: Request) {
  try {
    const { loginId, password, role }: { loginId: string; password: string; role?: Role } = await request.json()

    // In mock mode, accept any password and optional role (defaults to admin)
    const user = {
      id: "1",
      email: loginId || "demo@taksilasys.com",
      name: "Demo User",
      role: (role || "admin") as Role,
    }

    const res = NextResponse.json({ user })
    res.cookies.set(COOKIE_NAME, encodeURIComponent(JSON.stringify(user)), {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    })
    return res
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 })
  }
}
