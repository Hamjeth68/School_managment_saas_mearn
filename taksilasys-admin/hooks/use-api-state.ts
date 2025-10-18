"use client"

import { useState, useCallback, useRef } from 'react'
import { toast } from 'sonner'

interface ApiState<T> {
  data: T | null
  loading: boolean
  error: string | null
  success: boolean
}

interface UseApiStateOptions {
  onSuccess?: (data: any) => void
  onError?: (error: string) => void
  showSuccessToast?: boolean
  showErrorToast?: boolean
  successMessage?: string
}

export function useApiState<T = any>(
  initialData: T | null = null,
  options: UseApiStateOptions = {}
) {
  const {
    onSuccess,
    onError,
    showSuccessToast = false,
    showErrorToast = true,
    successMessage = 'Operation completed successfully'
  } = options

  const [state, setState] = useState<ApiState<T>>({
    data: initialData,
    loading: false,
    error: null,
    success: false
  })

  const abortControllerRef = useRef<AbortController | null>(null)

  const execute = useCallback(async (apiCall: () => Promise<any>) => {
    // Cancel previous request if still pending
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
    }

    abortControllerRef.current = new AbortController()

    setState(prev => ({
      ...prev,
      loading: true,
      error: null,
      success: false
    }))

    try {
      const result = await apiCall()
      
      if (result.success) {
        setState(prev => ({
          ...prev,
          data: result.data || result,
          loading: false,
          success: true
        }))

        if (showSuccessToast) {
          toast.success(successMessage)
        }

        onSuccess?.(result.data || result)
        return result
      } else {
        const errorMessage = result.error || 'An error occurred'
        setState(prev => ({
          ...prev,
          loading: false,
          error: errorMessage
        }))

        if (showErrorToast) {
          toast.error(errorMessage)
        }

        onError?.(errorMessage)
        return result
      }
    } catch (error: any) {
      const errorMessage = error.message || 'Network error occurred'
      setState(prev => ({
        ...prev,
        loading: false,
        error: errorMessage
      }))

      if (showErrorToast) {
        toast.error(errorMessage)
      }

      onError?.(errorMessage)
      throw error
    }
  }, [onSuccess, onError, showSuccessToast, showErrorToast, successMessage])

  const reset = useCallback(() => {
    setState({
      data: initialData,
      loading: false,
      error: null,
      success: false
    })
  }, [initialData])

  const setData = useCallback((data: T) => {
    setState(prev => ({
      ...prev,
      data,
      success: true,
      error: null
    }))
  }, [])

  // Cleanup on unmount
  const cleanup = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
    }
  }, [])

  return {
    ...state,
    execute,
    reset,
    setData,
    cleanup
  }
}

// Hook for managing lists with CRUD operations
export function useListState<T extends { id: string }>(
  initialData: T[] = []
) {
  const [items, setItems] = useState<T[]>(initialData)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const addItem = useCallback((item: T) => {
    setItems(prev => [...prev, item])
  }, [])

  const updateItem = useCallback((id: string, updates: Partial<T>) => {
    setItems(prev => prev.map(item => 
      item.id === id ? { ...item, ...updates } : item
    ))
  }, [])

  const removeItem = useCallback((id: string) => {
    setItems(prev => prev.filter(item => item.id !== id))
  }, [])



  const reset = useCallback(() => {
    setItems(initialData)
    setLoading(false)
    setError(null)
  }, [initialData])

  return {
    items,
    setItems,
    addItem,
    updateItem,
    removeItem,
    loading,
    setLoading,
    error,
    setError,
    reset
  }
}