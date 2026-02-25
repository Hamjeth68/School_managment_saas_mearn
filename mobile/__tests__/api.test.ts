import { ApiError, buildApiUrl, getApiErrorMessage } from "../src/services/api"

describe("api utils", () => {
  it("builds URLs from relative paths", () => {
    expect(buildApiUrl("/health")).toBe("http://localhost:5000/health")
    expect(buildApiUrl("api/auth/login")).toBe("http://localhost:5000/api/auth/login")
  })

  it("passes through absolute URLs", () => {
    expect(buildApiUrl("https://example.com/health")).toBe("https://example.com/health")
  })

  it("formats lockout errors", () => {
    const error = new ApiError("Account is locked", 423, { lockTimeRemaining: "10 minutes" })
    expect(getApiErrorMessage(error)).toBe("Account locked. Try again in 10 minutes.")
  })

  it("formats attempts remaining", () => {
    const error = new ApiError("Invalid credentials", 401, { attemptsRemaining: 2 })
    expect(getApiErrorMessage(error)).toBe("Invalid credentials. Attempts remaining: 2.")
  })
})
