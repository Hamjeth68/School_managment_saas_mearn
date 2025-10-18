import { NextResponse } from "next/server"

const BACKEND_API = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, "") || "http://localhost:4000/api"

function buildTargetUrl(pathSegments: string[] | undefined, search: string) {
  const base = `${BACKEND_API}/students`
  const path = pathSegments && pathSegments.length > 0 ? `/${pathSegments.join("/")}` : ""
  return `${base}${path}${search || ""}`
}

async function proxy(request: Request, context: { params: { path?: string[] } }) {
  const method = request.method
  const url = buildTargetUrl(context.params.path, new URL(request.url).search)

  // Copy headers and preserve important ones
  const headers = new Headers()
  // forward select headers only
  const incoming = request.headers
  const forwardHeaderKeys = [
    "content-type",
    "authorization",
    "x-tenant-id",
    "cookie",
    "accept",
    "accept-language",
    "user-agent",
  ]
  forwardHeaderKeys.forEach((k) => {
    const v = incoming.get(k)
    if (v) headers.set(k, v)
  })

  // Handle body for non-GET/HEAD
  let body: BodyInit | undefined = undefined
  if (method !== "GET" && method !== "HEAD") {
    // Preserve raw body to support JSON and multipart/form-data
    const buf = await request.arrayBuffer()
    body = buf.byteLength ? Buffer.from(buf) : undefined
  }

  const resp = await fetch(url, {
    method,
    headers,
    body,
    redirect: "manual",
  })

  // Copy response headers (filter hop-by-hop and encoding)
  const respHeaders = new Headers()
  resp.headers.forEach((value, key) => {
    if (!["content-encoding", "transfer-encoding", "connection"].includes(key.toLowerCase())) {
      respHeaders.set(key, value)
    }
  })

  return new NextResponse(resp.body, {
    status: resp.status,
    headers: respHeaders,
  })
}

export const GET = proxy
export const POST = proxy
export const PUT = proxy
export const PATCH = proxy
export const DELETE = proxy
export const OPTIONS = proxy
export const HEAD = proxy
