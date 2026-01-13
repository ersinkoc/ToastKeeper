import { useState, useEffect } from 'react'
import type { Toast, UseToastsReturn, ToastOptions } from '../../../types'
import { useToastContext } from '../context'

/**
 * Hook to access and manage toast state
 */
export function useToasts(): UseToastsReturn {
  const toaster = useToastContext()
  const [toasts, setToasts] = useState<Toast[]>([])

  useEffect(() => {
    // Subscribe to toast changes
    const unsubscribe = toaster.subscribe((updatedToasts) => {
      setToasts(updatedToasts)
    })

    return unsubscribe
  }, [toaster])

  /**
   * Dismiss a toast by ID
   */
  function dismiss(id: string): void {
    toaster.dismiss(id)
  }

  /**
   * Dismiss all toasts
   */
  function dismissAll(): void {
    toaster.dismissAll()
  }

  /**
   * Update a toast
   */
  function update(id: string, options: Partial<ToastOptions>): void {
    toaster.update(id, options)
  }

  /**
   * Pause a toast
   */
  function pause(id: string): void {
    toaster.pause(id)
  }

  /**
   * Resume a toast
   */
  function resume(id: string): void {
    toaster.resume(id)
  }

  /**
   * Pause all toasts
   */
  function pauseAll(): void {
    toaster.pauseAll()
  }

  /**
   * Resume all toasts
   */
  function resumeAll(): void {
    toaster.resumeAll()
  }

  return {
    toasts,
    dismiss,
    dismissAll,
    update,
    pause,
    resume,
    pauseAll,
    resumeAll,
  }
}
