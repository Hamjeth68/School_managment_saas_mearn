import { create } from "zustand"

// 1. Define the mock user and state structure
const mockUser = {
  id: "1",
  name: "Demo User",
  email: "demo@taksilasys.com",
  role: "admin" as const,
  tenantId: "tenant-123",
  permissions: ["all"],
  preferences: {
    theme: "light" as const,
    language: "en-US",
    timezone: "UTC",
    notifications: { email: true, push: true, sms: false, inApp: true },
  },
}

interface AuthState {
  user: typeof mockUser | null
  isAuthenticated: boolean
  isLoading: boolean
  actions: {
    login: () => Promise<boolean>
    logout: () => void
    setUser: (user: typeof mockUser | null) => void
  }
}

// 2. Create the mock store
export const useAuthStore = create<AuthState>((set) => ({
  user: mockUser, // Always start with the mock user
  isAuthenticated: true, // Always authenticated
  isLoading: false, // Never loading
  actions: {
    login: async () => {
      console.log("Mock login successful!")
      set({ user: mockUser, isAuthenticated: true, isLoading: false })
      return true
    },
    logout: () => {
      console.log("Mock logout called.")
      set({ user: null, isAuthenticated: false, isLoading: false })
    },
    setUser: (user) => {
      set({ user, isAuthenticated: !!user })
    },
  },
}))

// 3. Export a convenience hook for accessing actions
export const useAuthActions = () => useAuthStore((state) => state.actions)
