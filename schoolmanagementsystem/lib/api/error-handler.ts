// Centralized error handling
import { toast } from "@/hooks/use-toast"

export class APIError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
    public details?: any,
  ) {
    super(message)
    this.name = "APIError"
  }
}

export function handleAPIError(error: unknown) {
  if (error instanceof APIError) {
    switch (error.status) {
      case 401:
        toast({
          title: "Authentication Required",
          description: "Please log in to continue.",
          variant: "destructive",
        })
        break
      case 403:
        toast({
          title: "Access Denied",
          description: "You do not have permission to perform this action.",
          variant: "destructive",
        })
        break
      case 429:
        toast({
          title: "Rate Limited",
          description: "Too many requests. Please try again later.",
          variant: "destructive",
        })
        break
      default:
        toast({
          title: "Error",
          description: error.message || "An unexpected error occurred.",
          variant: "destructive",
        })
    }
  } else {
    toast({
      title: "Network Error",
      description: "Please check your connection and try again.",
      variant: "destructive",
    })
  }
}
