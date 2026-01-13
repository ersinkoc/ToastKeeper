import type { Toaster } from '../../../types'

/**
 * Hook to access toaster instance
 */
export function useToaster(): Toaster {
  return useToastContext()
}

// Re-export from context
import { useToastContext } from '../context'
