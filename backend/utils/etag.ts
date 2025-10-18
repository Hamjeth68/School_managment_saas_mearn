import crypto from "crypto"
import type { Response } from "express"

export function computeETag(data: unknown) {
  const json = typeof data === "string" ? data : JSON.stringify(data)
  return `"W/${crypto.createHash("sha1").update(json).digest("base64")}"`
}

export function sendWithETag(res: Response, payload: any) {
  const etag = computeETag(payload)
  res.setHeader("ETag", etag)
  return res.json(payload)
}

export function notModified(reqHeaders: Record<string, string | undefined>, payload: any) {
  const current = computeETag(payload)
  const incoming = reqHeaders["if-none-match"]
  return incoming && incoming === current
}
