const DEFAULT_API_URL = "http://localhost:5000"

const rawApiUrl = process.env.EXPO_PUBLIC_API_URL || DEFAULT_API_URL

export const API_BASE_URL = rawApiUrl.replace(/\/+$/, "")

export const USING_DEFAULT_API_URL = !process.env.EXPO_PUBLIC_API_URL
