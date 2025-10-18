import type { NextRequest } from "next/server"

const backendBase = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000/api"

async function proxy(req: NextRequest, { params }: { params: { path?: string[] } }) {
  const subPath = (params.path || []).join("/")
  const targetUrl = `${backendBase}/fees/${subPath}${req.nextUrl.search}`

  const headers = new Headers(req.headers)
  // Preserve tenant header and auth
  headers.set("x-forwarded-host", req.nextUrl.host)
  // Ensure content-type handled automatically for multipart
  const init: RequestInit = {
    method: req.method,
    headers,
    body: ["GET", "HEAD"].includes(req.method) ? undefined : await req.blob(),
    redirect: "manual",
  }

  const response = await fetch(targetUrl, init)
  const resHeaders = new Headers(response.headers)
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: resHeaders,
  })
}

export { proxy as GET, proxy as POST, proxy as PUT, proxy as PATCH, proxy as DELETE, proxy as HEAD, proxy as OPTIONS }
