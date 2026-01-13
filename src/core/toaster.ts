import type {
  Toaster,
  ToasterConfig,
  ToastOptions,
  ToastPosition,
  Toast,
  PromiseMessages,
  ToasterEvent,
  ToasterEventMap,
} from '../types'
import { DEFAULT_CONFIG, deepMerge, validateToastOptions } from '../types'
import { createToast, updateToast, pauseToast, resumeToast } from './toast'
import { createTimerManager } from './timer'
import { createEventEmitter } from './events'
import { createToastQueue } from './queue'

/**
 * Create a toaster instance
 */
export function createToaster(userConfig: ToasterConfig = {}): Toaster {
  // Merge user config with defaults
  const config = deepMerge(DEFAULT_CONFIG, userConfig) as Required<ToasterConfig>

  // Initialize components
  const queue = createToastQueue(config)
  const timer = createTimerManager()
  const events = createEventEmitter<ToasterEventMap>()

  /**
   * Generic show method
   */
  function show(message: string, options?: ToastOptions): string
  function show(options: ToastOptions & { message: string }): string
  function show(messageOrOptions: string | (ToastOptions & { message: string }), options?: ToastOptions): string {
    let message: string
    let toastOptions: ToastOptions

    if (typeof messageOrOptions === 'string') {
      message = messageOrOptions
      toastOptions = options || {}
    } else {
      message = messageOrOptions.message
      toastOptions = messageOrOptions
    }

    // Validate options
    const validation = validateToastOptions(toastOptions)
    if (!validation.valid) {
      throw new Error(`Invalid toast options: ${validation.errors.join(', ')}`)
    }

    // Determine toast type
    const type = toastOptions.type || 'info'

    // Create toast
    const toast = createToast(message, type, toastOptions, config)

    // Add to queue
    queue.add(toast)

    // Start timer
    if (toast.duration > 0) {
      timer.start(toast.id, toast.duration, () => {
        // Auto-dismiss
        dismiss(toast.id)
        toast.onAutoClose?.(toast)
        events.emit('dismiss', toast)
      })
    }

    // Emit show event
    events.emit('show', toast)

    return toast.id
  }

  /**
   * Success toast
   */
  function success(message: string, options: ToastOptions = {}): string {
    return show(message, { ...options, type: 'success' })
  }

  /**
   * Error toast
   */
  function error(message: string, options: ToastOptions = {}): string {
    return show(message, { ...options, type: 'error' })
  }

  /**
   * Warning toast
   */
  function warning(message: string, options: ToastOptions = {}): string {
    return show(message, { ...options, type: 'warning' })
  }

  /**
   * Info toast
   */
  function info(message: string, options: ToastOptions = {}): string {
    return show(message, { ...options, type: 'info' })
  }

  /**
   * Loading toast
   */
  function loading(message: string, options: ToastOptions = {}): string {
    return show(message, { ...options, type: 'loading' })
  }

  /**
   * Custom toast
   */
  function custom(message: string, options: ToastOptions = {}): string {
    return show(message, { ...options, type: 'custom' })
  }

  /**
   * Promise-based toast with automatic states
   */
  function promise<T>(
    promise: Promise<T>,
    messages: PromiseMessages<T>,
    options: ToastOptions = {}
  ): Promise<T> {
    // Show loading toast
    const loadingOptions = typeof messages.loading === 'string'
      ? { message: messages.loading, type: 'loading' as const }
      : messages.loading

    const loadingId = show(typeof loadingOptions === 'string' ? loadingOptions : '', {
      ...loadingOptions,
      ...options,
      type: 'loading',
    })

    // Handle promise
    return promise
      .then((data) => {
        // Success
        const successOptions = typeof messages.success === 'function'
          ? messages.success(data)
          : messages.success

        const successMessage = typeof successOptions === 'string'
          ? successOptions
          : ''

        const successOptionsObj = typeof successOptions === 'string'
          ? { message: successMessage }
          : successOptions

        // Update loading toast to success or show new success toast
        if (successOptionsObj) {
          update(loadingId, {
            type: 'success',
            ...successOptionsObj,
          })
        } else {
          dismiss(loadingId)
          show(successMessage, { ...options, type: 'success' })
        }

        return data
      })
      .catch((error) => {
        // Error
        const errorOptions = typeof messages.error === 'function'
          ? messages.error(error)
          : messages.error

        const errorMessage = typeof errorOptions === 'string'
          ? errorOptions
          : ''

        const errorOptionsObj = typeof errorOptions === 'string'
          ? { message: errorMessage }
          : errorOptions

        // Update loading toast to error or show new error toast
        if (errorOptionsObj) {
          update(loadingId, {
            type: 'error',
            ...errorOptionsObj,
          })
        } else {
          dismiss(loadingId)
          show(errorMessage, { ...options, type: 'error' })
        }

        throw error
      })
  }

  /**
   * Update a toast
   */
  function update(id: string, options: Partial<ToastOptions>): void {
    const existingToast = queue.getById(id)
    if (!existingToast) {
      return
    }

    const updatedToast = updateToast(existingToast, options, config)
    queue.update(id, updatedToast)

    // Restart timer if duration changed
    if (options.duration !== undefined) {
      timer.clear(id)
      if (updatedToast.duration > 0) {
        timer.start(id, updatedToast.duration, () => {
          dismiss(id)
          updatedToast.onAutoClose?.(updatedToast)
          events.emit('dismiss', updatedToast)
        })
      }
    }

    events.emit('update', updatedToast)
  }

  /**
   * Dismiss a toast
   */
  function dismiss(id: string): void {
    const toast = queue.getById(id)
    if (!toast) {
      return
    }

    // Clear timer
    timer.clear(id)

    // Remove from queue
    queue.remove(id)

    // Call onDismiss callback
    toast.onDismiss?.(toast)

    // Emit dismiss event
    events.emit('dismiss', toast)
  }

  /**
   * Dismiss all toasts
   */
  function dismissAll(): void {
    const allToasts = queue.getAll()
    allToasts.forEach((toast) => {
      timer.clear(toast.id)
      toast.onDismiss?.(toast)
    })

    queue.clear()
  }

  /**
   * Check if toast is active
   */
  function isActive(id: string): boolean {
    return queue.getById(id) !== undefined
  }

  /**
   * Get all toasts
   */
  function getAll(): Toast[] {
    return queue.getAll()
  }

  /**
   * Get toast by ID
   */
  function getById(id: string): Toast | undefined {
    return queue.getById(id)
  }

  /**
   * Pause a toast timer
   */
  function pause(id: string): void {
    const toast = queue.getById(id)
    if (!toast) {
      return
    }

    timer.pause(id)
    const updatedToast = pauseToast(toast)
    queue.update(id, updatedToast)

    events.emit('pause', updatedToast)
  }

  /**
   * Resume a toast timer
   */
  function resume(id: string): void {
    const toast = queue.getById(id)
    if (!toast) {
      return
    }

    timer.resume(id)
    const updatedToast = resumeToast(toast)
    queue.update(id, updatedToast)

    events.emit('resume', updatedToast)
  }

  /**
   * Pause all toast timers
   */
  function pauseAll(): void {
    const allToasts = queue.getAll()
    allToasts.forEach((toast) => {
      if (timer.isActive(toast.id)) {
        pause(toast.id)
      }
    })
  }

  /**
   * Resume all toast timers
   */
  function resumeAll(): void {
    const allToasts = queue.getAll()
    allToasts.forEach((toast) => {
      if (timer.isActive(toast.id)) {
        resume(toast.id)
      }
    })
  }

  /**
   * Subscribe to an event
   */
  function on<E extends ToasterEvent>(
    event: E,
    handler: (toast: ToasterEventMap[E]) => void
  ): () => void {
    return events.on(event, handler)
  }

  /**
   * Unsubscribe from an event
   */
  function off<E extends ToasterEvent>(
    event: E,
    handler: (toast: ToasterEventMap[E]) => void
  ): void {
    events.off(event, handler)
  }

  /**
   * Subscribe to toast changes
   */
  function subscribe(callback: (toasts: Toast[]) => void): () => void {
    // Immediately call with current state
    callback(queue.getAll())

    // Subscribe to relevant events
    const showHandler = () => callback(queue.getAll())
    const dismissHandler = () => callback(queue.getAll())
    const updateHandler = () => callback(queue.getAll())

    events.on('show', showHandler)
    events.on('dismiss', dismissHandler)
    events.on('update', updateHandler)

    // Return unsubscribe function
    return () => {
      events.off('show', showHandler)
      events.off('dismiss', dismissHandler)
      events.off('update', updateHandler)
    }
  }

  /**
   * Destroy the toaster instance
   */
  function destroy(): void {
    // Clear all timers
    timer.clearAll()

    // Remove all listeners
    events.removeAllListeners()

    // Clear queue
    queue.clear()
  }

  return {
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
    subscribe,
    destroy,
    config,
  }
}

/**
 * Create multiple toasters for different positions
 */
export function createMultipleToasters(configs: Partial<Record<ToastPosition, ToasterConfig>>): Record<ToastPosition, Toaster> {
  const toasters: Partial<Record<ToastPosition, Toaster>> = {}

  const positions: ToastPosition[] = [
    'top-left',
    'top-center',
    'top-right',
    'bottom-left',
    'bottom-center',
    'bottom-right',
  ]

  positions.forEach((position) => {
    const config = configs[position] || { position }
    toasters[position] = createToaster(config)
  })

  return toasters as Record<ToastPosition, Toaster>
}
