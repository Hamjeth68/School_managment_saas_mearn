import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { User, UserRole } from '../../types/auth'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  tenantId: string | null
  tenantName: string | null
  loading: boolean
  error: string | null
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  tenantId: null,
  tenantName: null,
  loading: false,
  error: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload
    },
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload
      state.isAuthenticated = true
      state.error = null
    },
    setTenant: (state, action: PayloadAction<{ tenantId: string; tenantName: string }>) => {
      state.tenantId = action.payload.tenantId
      state.tenantName = action.payload.tenantName
    },
    logout: (state) => {
      state.user = null
      state.isAuthenticated = false
      state.tenantId = null
      state.tenantName = null
      state.error = null
    },
    clearError: (state) => {
      state.error = null
    },
  },
})

export const { setLoading, setError, setUser, setTenant, logout, clearError } = authSlice.actions
export default authSlice.reducer
