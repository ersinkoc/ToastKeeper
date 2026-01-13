import { createToaster } from '../../core/toaster'
import type { ToasterConfig, ToastOptions } from '../../types'

// Global toaster instance
let globalToaster = createToaster()

/**
 * Get or create global toaster
 */
function getGlobalToaster(config?: ToasterConfig): typeof globalToaster {
  if (config) {
    globalToaster = createToaster(config)
  }
  return globalToaster
}

/**
 * Generic show method
 */
function show(message: string, options?: ToastOptions): string
function show(options: ToastOptions & { message: string }): string
function show(messageOrOptions: string | (ToastOptions & { message: string }), options?: ToastOptions): string {
  const toaster = getGlobalToaster()
  return toaster.show(messageOrOptions as any, options as any)
}

/**
 * Success toast
 */
function success(message: string, options?: ToastOptions): string {
  const toaster = getGlobalToaster()
  return toaster.success(message, options)
}

/**
 * Error toast
 */
function error(message: string, options?: ToastOptions): string {
  const toaster = getGlobalToaster()
  return toaster.error(message, options)
}

/**
 * Warning toast
 */
function warning(message: string, options?: ToastOptions): string {
  const toaster = getGlobalToaster()
  return toaster.warning(message, options)
}

/**
 * Info toast
 */
function info(message: string, options?: ToastOptions): string {
  const toaster = getGlobalToaster()
  return toaster.info(message, options)
}

/**
 * Loading toast
 */
function loading(message: string, options?: ToastOptions): string {
  const toaster = getGlobalToaster()
  return toaster.loading(message, options)
}

/**
 * Custom toast
 */
function custom(message: string, options?: ToastOptions): string {
  const toaster = getGlobalToaster()
  return toaster.custom(message, options)
}

/**
 * Promise-based toast
 */
function promise<T>(
  promise: Promise<T>,
  messages: {
    loading: string | ToastOptions
    success: string | ToastOptions | ((data: T) => string | ToastOptions)
    error: string | ToastOptions | ((error: Error) => string | ToastOptions)
  },
  options?: ToastOptions
): Promise<T> {
  const toaster = getGlobalToaster()
  return toaster.promise(promise, messages, options)
}

/**
 * Update a toast
 */
function update(id: string, options: Partial<ToastOptions>): void {
  const toaster = getGlobalToaster()
  toaster.update(id, options)
}

/**
 * Dismiss a toast
 */
function dismiss(id: string): void {
  const toaster = getGlobalToaster()
  toaster.dismiss(id)
}

/**
 * Dismiss all toasts
 */
function dismissAll(): void {
  const toaster = getGlobalToaster()
  toaster.dismissAll()
}

/**
 * Check if toast is active
 */
function isActive(id: string): boolean {
  const toaster = getGlobalToaster()
  return toaster.isActive(id)
}

/**
 * Get all toasts
 */
function getAll() {
  const toaster = getGlobalToaster()
  return toaster.getAll()
}

/**
 * Get toast by ID
 */
function getById(id: string) {
  const toaster = getGlobalToaster()
  return toaster.getById(id)
}

/**
 * Pause a toast
 */
function pause(id: string): void {
  const toaster = getGlobalToaster()
  toaster.pause(id)
}

/**
 * Resume a toast
 */
function resume(id: string): void {
  const toaster = getGlobalToaster()
  toaster.resume(id)
}

/**
 * Pause all toasts
 */
function pauseAll(): void {
  const toaster = getGlobalToaster()
  toaster.pauseAll()
}

/**
 * Resume all toasts
 */
function resumeAll(): void {
  const toaster = getGlobalToaster()
  toaster.resumeAll()
}

/**
 * Subscribe to events
 */
function on(event: any, handler: any): () => void {
  const toaster = getGlobalToaster()
  return toaster.on(event, handler)
}

/**
 * Unsubscribe from events
 */
function off(event: any, handler: any): void {
  const toaster = getGlobalToaster()
  toaster.off(event, handler)
}

/**
 * Destroy global toaster
 */
function destroy(): void {
  if (globalToaster) {
    globalToaster.destroy()
  }
}

// Export standalone toast API
const toast = {
  show,
  success,
  error,
  warning,
  info,
  loading,
  custom,
  promise,
  update,
  dismiss,
  dismissAll,
  isActive,
  getAll,
  getById,
  pause,
  resume,
  pauseAll,
  resumeAll,
  on,
  off,
  destroy,
}

export default toast
