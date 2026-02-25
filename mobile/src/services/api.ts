import { API_BASE_URL } from "../constants/env"

export class ApiError extends Error {
  status: number
  details?: Record<string, unknown>

  constructor(message: string, status: number, details?: Record<string, unknown>) {
    super(message)
    this.name = "ApiError"
    this.status = status
    this.details = details
  }
}

export type ApiRequestOptions = {
  method?: string
  token?: string
  headers?: Record<string, string>
  body?: unknown
}

export function buildApiUrl(path: string): string {
  if (!path) return API_BASE_URL
  if (path.startsWith("http://") || path.startsWith("https://")) return path
  const base = API_BASE_URL.replace(/\/+$/, "")
  const suffix = path.startsWith("/") ? path : `/${path}`
  return `${base}${suffix}`
}

async function parseJsonSafe(response: Response): Promise<Record<string, unknown> | null> {
  try {
    return (await response.json()) as Record<string, unknown>
  } catch {
    return null
  }
}

function toApiErrorMessage(statusText: string, payload?: Record<string, unknown> | null): string {
  if (payload) {
    const errorText = payload.error || payload.message
    if (typeof errorText === "string" && errorText.length > 0) return errorText
  }
  return statusText || "Request failed"
}

export async function apiRequest<T>(path: string, options: ApiRequestOptions = {}): Promise<T> {
  const { token, headers, body, method } = options
  const resolvedHeaders: Record<string, string> = {
    ...(body ? { "Content-Type": "application/json" } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(headers || {})
  }

  const response = await fetch(buildApiUrl(path), {
    method: method || (body ? "POST" : "GET"),
    headers: resolvedHeaders,
    body: body ? JSON.stringify(body) : undefined
  })

  if (!response.ok) {
    const payload = await parseJsonSafe(response)
    const message = toApiErrorMessage(response.statusText, payload)
    throw new ApiError(message, response.status, payload || undefined)
  }

  if (response.status === 204) {
    return undefined as T
  }

  const data = await parseJsonSafe(response)
  return (data ?? ({} as T)) as T
}

export function getApiErrorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    const details = error.details || {}
    const lockTime = details.lockTimeRemaining
    if (typeof lockTime === "string" && lockTime.length > 0) {
      return `Account locked. Try again in ${lockTime}.`
    }

    const attempts = details.attemptsRemaining
    if (typeof attempts === "number") {
      return `${error.message}. Attempts remaining: ${attempts}.`
    }

    return error.message
  }

  if (error instanceof Error) return error.message
  return "Something went wrong. Please try again."
}
