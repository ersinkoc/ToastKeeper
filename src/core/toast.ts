import type {
  Toast,
  ToastOptions,
  ToastType,
  ToastPosition,
  Animation,
  ToastAction,
  ToastRenderer,
  ToastTheme,
  ToasterConfig,
} from '../types'
import { generateId } from '../utils/id'

export interface ToastState {
  isPaused: boolean
  isExpired: boolean
  progress: number
  elapsed: number
  remaining: number
}

/**
 * Create a new Toast instance
 */
export function createToast(
  message: string,
  type: ToastType,
  options: ToastOptions = {},
  config: Required<ToasterConfig>
): Toast {
  const id = options.id || generateId()
  const now = Date.now()

  const toast: Toast = {
    id,
    type,
    title: options.title,
    message,
    icon: options.icon ?? config.icon,
    duration: options.duration ?? config.duration,
    dismissible: options.dismissible ?? config.dismissible,
    pauseOnHover: options.pauseOnHover ?? config.pauseOnHover,
    pauseOnFocusLoss: options.pauseOnFocusLoss ?? config.pauseOnFocusLoss,
    progress: options.progress ?? config.progress,
    position: options.position ?? config.position,
    animation: options.animation ?? config.animation,
    action: options.action,
    className: options.className,
    style: options.style,
    role: options.role ?? config.role,
    ariaLive: options.ariaLive ?? config.ariaLive,
    createdAt: now,
    remaining: toastDuration(options.duration, config.duration),
    render: options.render,
    onDismiss: options.onDismiss,
    onAutoClose: options.onAutoClose,
  }

  return toast
}

/**
 * Calculate toast duration with fallback
 */
function toastDuration(userDuration?: number, defaultDuration?: number): number {
  if (userDuration === undefined) {
    return defaultDuration ?? 4000
  }
  return userDuration
}

/**
 * Update an existing toast
 */
export function updateToast(
  toast: Toast,
  updates: Partial<ToastOptions>,
  config: Required<ToasterConfig>
): Toast {
  const updatedToast: Toast = {
    ...toast,
    ...updates,
    // Preserve original createdAt
    createdAt: toast.createdAt,
    // Preserve or calculate remaining time
    remaining: updates.duration !== undefined ? updates.duration : toast.remaining,
  }

  return updatedToast
}

/**
 * Calculate toast state based on current time
 */
export function calculateToastState(toast: Toast, now: number = Date.now()): ToastState {
  const elapsed = now - toast.createdAt
  const remaining = Math.max(0, toast.duration - elapsed)
  const progress = toast.duration > 0 ? ((toast.duration - remaining) / toast.duration) * 100 : 0
  const isExpired = remaining <= 0
  const isPaused = toast.pausedAt !== undefined

  return {
    isPaused,
    isExpired,
    progress,
    elapsed,
    remaining,
  }
}

/**
 * Update remaining time for a paused toast
 */
export function updateRemainingTime(toast: Toast, currentTime: number = Date.now()): Toast {
  if (toast.pausedAt === undefined) {
    return toast
  }

  const elapsedBeforePause = toast.pausedAt - toast.createdAt
  const remaining = Math.max(0, toast.duration - elapsedBeforePause)

  return {
    ...toast,
    remaining,
  }
}

/**
 * Pause a toast
 */
export function pauseToast(toast: Toast, currentTime: number = Date.now()): Toast {
  if (toast.pausedAt !== undefined) {
    return toast // Already paused
  }

  const state = calculateToastState(toast, currentTime)

  return {
    ...toast,
    pausedAt: currentTime,
    remaining: state.remaining,
  }
}

/**
 * Resume a paused toast
 */
export function resumeToast(toast: Toast, currentTime: number = Date.now()): Toast {
  if (toast.pausedAt === undefined) {
    return toast // Not paused
  }

  const pauseDuration = currentTime - toast.pausedAt

  return {
    ...toast,
    pausedAt: undefined,
    createdAt: toast.createdAt + pauseDuration,
    remaining: toast.remaining,
  }
}

/**
 * Check if a toast should auto-dismiss
 */
export function shouldAutoDismiss(toast: Toast, now: number = Date.now()): boolean {
  if (toast.pausedAt !== undefined) {
    return false // Don't auto-dismiss paused toasts
  }

  if (toast.duration === 0) {
    return false // Duration 0 means persistent
  }

  const elapsed = now - toast.createdAt
  return elapsed >= toast.duration
}

/**
 * Get toast theme based on type
 */
export function getToastTheme(toast: Toast, themeConfig?: Partial<ToastTheme>): ToastTheme | undefined {
  const defaultThemes: Record<ToastType, ToastTheme> = {
    success: {
      background: '#ffffff',
      color: '#1f2937',
      borderColor: '#10b981',
      icon: '✓',
      iconColor: '#10b981',
      progressColor: '#34d399',
    },
    error: {
      background: '#ffffff',
      color: '#1f2937',
      borderColor: '#ef4444',
      icon: '✕',
      iconColor: '#ef4444',
      progressColor: '#f87171',
    },
    warning: {
      background: '#ffffff',
      color: '#1f2937',
      borderColor: '#f59e0b',
      icon: '⚠',
      iconColor: '#f59e0b',
      progressColor: '#fbbf24',
    },
    info: {
      background: '#ffffff',
      color: '#1f2937',
      borderColor: '#3b82f6',
      icon: 'ℹ',
      iconColor: '#3b82f6',
      progressColor: '#60a5fa',
    },
    loading: {
      background: '#ffffff',
      color: '#1f2937',
      borderColor: '#6b7280',
      icon: '⟳',
      iconColor: '#6b7280',
      progressColor: '#9ca3af',
    },
    custom: {
      background: '#ffffff',
      color: '#1f2937',
      borderColor: '#8b5cf6',
      icon: '',
      iconColor: '#8b5cf6',
      progressColor: '#a78bfa',
    },
  }

  const defaultTheme = defaultThemes[toast.type]
  const customTheme = themeConfig?.[toast.type]

  if (!customTheme) {
    return defaultTheme
  }

  return {
    ...defaultTheme,
    ...customTheme,
  }
}

/**
 * Get the effective message (resolve function if needed)
 */
export function getToastMessage(toast: Toast): string {
  if (typeof toast.message === 'function') {
    return toast.message()
  }
  return toast.message
}

/**
 * Check if a toast has actions
 */
export function hasActions(toast: Toast): boolean {
  return toast.action !== undefined
}

/**
 * Get actions as an array
 */
export function getToastActions(toast: Toast): ToastAction[] {
  if (!toast.action) {
    return []
  }
  return Array.isArray(toast.action) ? toast.action : [toast.action]
}

/**
 * Apply theme to toast element
 */
export function applyTheme(toast: Toast, element: HTMLElement, theme?: ToastTheme): void {
  if (!theme) {
    return
  }

  if (theme.background) {
    element.style.setProperty('--toast-bg', theme.background)
  }

  if (theme.color) {
    element.style.setProperty('--toast-color', theme.color)
  }

  if (theme.borderColor) {
    element.style.setProperty('--toast-border', theme.borderColor)
  }

  if (theme.progressColor) {
    element.style.setProperty('--toast-progress', theme.progressColor)
  }
}

/**
 * Clone a toast with new properties
 */
export function cloneToast(toast: Toast, updates: Partial<Toast>): Toast {
  return {
    ...toast,
    ...updates,
    // Preserve immutable fields
    id: toast.id,
    createdAt: toast.createdAt,
  }
}

/**
 * Validate toast options
 */
export function validateToast(toast: Toast): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  if (!toast.id || typeof toast.id !== 'string') {
    errors.push('Toast must have a valid id')
  }

  if (!toast.message) {
    errors.push('Toast must have a message')
  }

  if (toast.duration < 0) {
    errors.push('Toast duration must be non-negative')
  }

  if (toast.gap !== undefined && toast.gap < 0) {
    errors.push('Toast gap must be non-negative')
  }

  return {
    valid: errors.length === 0,
    errors,
  }
}

/**
 * Create a persistent toast (duration = 0)
 */
export function createPersistentToast(
  message: string,
  type: ToastType,
  options: ToastOptions = {},
  config: Required<ToastOptions>
): Toast {
  return createToast(message, type, { ...options, duration: 0 }, config)
}

/**
 * Create a toast with custom renderer
 */
export function createCustomToast(
  message: string,
  options: ToastOptions,
  config: Required<ToastOptions>
): Toast {
  return createToast(message, 'custom', options, config)
}
