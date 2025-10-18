import { create } from "zustand"
import { immer } from "zustand/middleware/immer"

interface UIState {
  // Global UI state
  sidebarCollapsed: boolean
  sidebarMobileOpen: boolean
  theme: "light" | "dark" | "system"

  // Modal and dialog state
  modals: Record<string, { open: boolean; data?: any }>

  // Form state
  forms: Record<string, { isDirty: boolean; isSubmitting: boolean; errors: Record<string, string> }>

  // Filter and search state
  filters: Record<string, any>
  searchQueries: Record<string, string>

  // Actions
  toggleSidebar: () => void
  setSidebarMobileOpen: (open: boolean) => void
  setTheme: (theme: "light" | "dark" | "system") => void
  openModal: (modalId: string, data?: any) => void
  closeModal: (modalId: string) => void
  setFormState: (formId: string, state: Partial<UIState["forms"][string]>) => void
  setFilter: (filterId: string, value: any) => void
  setSearchQuery: (queryId: string, value: string) => void
  resetFilters: (filterId?: string) => void
}

export const useUIStore = create<UIState>()(
  immer((set) => ({
    sidebarCollapsed: false,
    sidebarMobileOpen: false,
    theme: "system",
    modals: {},
    forms: {},
    filters: {},
    searchQueries: {},

    toggleSidebar: () =>
      set((state) => {
        state.sidebarCollapsed = !state.sidebarCollapsed
      }),

    setSidebarMobileOpen: (open) =>
      set((state) => {
        state.sidebarMobileOpen = open
      }),

    setTheme: (theme) =>
      set((state) => {
        state.theme = theme
      }),

    openModal: (modalId, data) =>
      set((state) => {
        state.modals[modalId] = { open: true, data }
      }),

    closeModal: (modalId) =>
      set((state) => {
        if (state.modals[modalId]) {
          state.modals[modalId].open = false
        }
      }),

    setFormState: (formId, formState) =>
      set((state) => {
        state.forms[formId] = { ...state.forms[formId], ...formState }
      }),

    setFilter: (filterId, value) =>
      set((state) => {
        state.filters[filterId] = value
      }),

    setSearchQuery: (queryId, value) =>
      set((state) => {
        state.searchQueries[queryId] = value
      }),

    resetFilters: (filterId) =>
      set((state) => {
        if (filterId) {
          delete state.filters[filterId]
        } else {
          state.filters = {}
        }
      }),
  })),
)
