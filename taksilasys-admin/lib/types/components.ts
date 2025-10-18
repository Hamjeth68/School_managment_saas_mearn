import type React from "react"
import type { ReactNode } from "react"

export interface KPICardProps {
  title: string
  value: string | number
  change?: number
  changeLabel?: string
  icon?: ReactNode
  loading?: boolean
  className?: string
}

export interface DataTableProps<T> {
  data: T[]
  columns: TableColumn<T>[]
  loading?: boolean
  pagination?: {
    page: number
    limit: number
    total: number
    pages: number
  }
  onPageChange?: (page: number) => void
  onLimitChange?: (limit: number) => void
  onSort?: (column: string, direction: "asc" | "desc") => void
  sortColumn?: string
  sortDirection?: "asc" | "desc"
  selection?: {
    selectedIds: string[]
    onSelectionChange: (ids: string[]) => void
  }
  bulkActions?: BulkAction[]
  onBulkAction?: (action: string, selectedIds: string[]) => void
  emptyState?: ReactNode
  className?: string
}

export interface FilterBarProps {
  filters: {
    search?: string
    status?: string
    plan?: string
    region?: string
  }
  onFiltersChange: (filters: Record<string, string>) => void
  options: {
    status?: FilterOption[]
    plan?: FilterOption[]
    region?: FilterOption[]
  }
  loading?: boolean
}

export interface StatusBadgeProps {
  status: string
  variant?: "default" | "outline"
  className?: string
}

export interface PlanBadgeProps {
  plan: string
  className?: string
}

export interface UsageBarProps {
  used: number
  total: number
  label: string
  unit?: string
  className?: string
}

export interface EmptyStateProps {
  title: string
  description: string
  icon?: ReactNode
  action?: {
    label: string
    onClick: () => void
  }
  className?: string
}

export interface LoadingSkeletonProps {
  rows?: number
  columns?: number
  className?: string
}

export interface ConfirmDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description: string
  confirmLabel?: string
  cancelLabel?: string
  variant?: "default" | "destructive"
  onConfirm: () => void
  loading?: boolean
}

export interface TableColumn<T> {
  key: keyof T | string
  label: string
  sortable?: boolean
  render?: (value: any, item: T) => ReactNode
  className?: string
}

export interface FilterOption {
  label: string
  value: string
  count?: number
}

export interface BulkAction {
  id: string
  label: string
  icon?: React.ComponentType<{ className?: string }>
  variant?: "default" | "destructive"
  requiresConfirmation?: boolean
}
