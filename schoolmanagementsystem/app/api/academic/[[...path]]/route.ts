// Mirrors students/teachers proxy style; forwards headers and body safely.

const BACKEND_BASE = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, "") || "http://localhost:4000/api"

async function forward(request: Request, { params }: { params: { path?: string[] } }) {
  const url = new URL(request.url)
  const suffix = (params.path || []).join("/")
  const target = `${BACKEND_BASE}/academic${suffix ? "/" + suffix : ""}${url.search}`

  const headers = new Headers(request.headers)
  // Ensure host/header sanity; preserve auth and x-tenant-id
  headers.delete("host")

  const contentType = headers.get("content-type") || ""
  let body: BodyInit | undefined = undefined

  if (request.method !== "GET" && request.method !== "HEAD") {
    if (contentType.includes("application/json")) {
      const json = await request.json().catch(() => undefined)
      body = json ? JSON.stringify(json) : undefined
    } else if (contentType.includes("application/x-www-form-urlencoded")) {
      const form = await request.formData()
      body = new URLSearchParams(Array.from(form.entries()) as [string, string][])
    } else if (contentType.includes("multipart/form-data")) {
      const form = await request.formData()
      const out = new FormData()
      for (const [k, v] of form.entries()) {
        out.append(k, v as any)
      }
      body = out
      // Let fetch set boundary automatically
      headers.delete("content-type")
    } else {
      const buf = await request.arrayBuffer()
      body = buf ? new Uint8Array(buf) : undefined
    }
  }

  const resp = await fetch(target, {
    method: request.method,
    headers,
    body,
  })

  const respHeaders = new Headers(resp.headers)
  return new Response(resp.body, {
    status: resp.status,
    statusText: resp.statusText,
    headers: respHeaders,
  })
}

export const GET = forward
export const POST = forward
export const PUT = forward
export const PATCH = forward
export const DELETE = forward
