import { createContext, useContext, useMemo } from 'react'
import type { Toaster } from '../../types'
import { createToaster } from '../../core/toaster'
import type { ToastProviderProps } from '../../types'

/**
 * Toast context
 */
const ToastContext = createContext<Toaster | null>(null)

/**
 * Toast provider component
 */
export function ToastProvider({
  children,
  ...config
}: ToastProviderProps) {
  const toaster = useMemo(() => createToaster(config), [config])

  return (
    <ToastContext.Provider value={toaster}>
      {children}
    </ToastContext.Provider>
  )
}

/**
 * Hook to access toast context
 */
export function useToastContext(): Toaster {
  const context = useContext(ToastContext)

  if (!context) {
    throw new Error('useToastContext must be used within a ToastProvider')
  }

  return context
}

/**
 * Check if component is wrapped in provider
 */
export function hasToastProvider(): boolean {
  try {
    useToastContext()
    return true
  } catch {
    return false
  }
}

/**
 * Get or create a toaster instance
 */
export function useOrCreateToaster(config?: any): Toaster {
  const context = useContext(ToastContext)

  if (context) {
    return context
  }

  // Create a standalone toaster if not in provider
  return useMemo(() => createToaster(config || {}), [config])
}
