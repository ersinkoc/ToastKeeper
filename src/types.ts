// ============ TOAST TYPES ============

export type ToastType = 'success' | 'error' | 'warning' | 'info' | 'loading' | 'custom'

export type ToastPosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right'

export type StackBehavior = 'stack' | 'queue' | 'replace'

export type Animation = 'slide' | 'fade' | 'pop' | 'none'

// ============ TOAST ============

export interface Toast {
  id: string
  type: ToastType
  title?: string
  message: string | (() => string)
  icon?: string | false
  duration: number
  dismissible: boolean
  pauseOnHover: boolean
  pauseOnFocusLoss: boolean
  progress: boolean
  position: ToastPosition
  animation: Animation
  action?: ToastAction | ToastAction[]
  className?: string
  style?: Record<string, string>
  role: 'alert' | 'status'
  ariaLive: 'polite' | 'assertive'
  createdAt: number
  pausedAt?: number
  remaining: number
  render?: ToastRenderer
  onDismiss?: (toast: Toast) => void
  onAutoClose?: (toast: Toast) => void
}

// ============ TOAST OPTIONS ============

export interface ToastOptions {
  // Content
  title?: string
  message?: string
  type?: ToastType

  // Appearance
  icon?: string | false
  className?: string
  style?: Record<string, string>

  // Behavior
  duration?: number
  dismissible?: boolean
  pauseOnHover?: boolean
  pauseOnFocusLoss?: boolean

  // Actions
  action?: ToastAction | ToastAction[]
  onDismiss?: (toast: Toast) => void
  onAutoClose?: (toast: Toast) => void

  // Progress
  progress?: boolean

  // Animation
  animation?: Animation
  animationDuration?: number

  // Position
  position?: ToastPosition

  // Stacking
  maxVisible?: number
  gap?: number

  // Identity
  id?: string

  // Accessibility
  role?: 'alert' | 'status'
  ariaLive?: 'polite' | 'assertive'

  // Custom renderer
  render?: ToastRenderer
}

// ============ TOAST ACTION ============

export interface ToastAction {
  label: string
  onClick: (toast: Toast) => void
  className?: string
  style?: Record<string, string>
}

// ============ PROMISE OPTIONS ============

export interface PromiseMessages<T> {
  loading: string | ToastOptions
  success: string | ToastOptions | ((data: T) => string | ToastOptions)
  error: string | ToastOptions | ((error: Error) => string | ToastOptions)
}

// ============ TOASTER CONFIG ============

export interface ToasterConfig {
  // Position
  position?: ToastPosition

  // Timing
  duration?: number

  // Stacking
  maxVisible?: number
  stackBehavior?: StackBehavior
  gap?: number
  expand?: boolean

  // Animation
  animation?: Animation
  animationDuration?: number

  // Behavior
  pauseOnHover?: boolean
  pauseOnFocusLoss?: boolean
  dismissible?: boolean

  // Progress
  showProgress?: boolean

  // Accessibility
  role?: 'alert' | 'status'
  ariaLive?: 'polite' | 'assertive'

  // Container
  containerClassName?: string
  containerStyle?: Record<string, string>

  // Offset
  offset?: {
    top?: number
    right?: number
    bottom?: number
    left?: number
  }

  // Theme
  theme?: 'light' | 'dark' | 'auto' | ThemeConfig
  richColors?: boolean

  // Icons
  icons?: {
    success?: string
    error?: string
    warning?: string
    info?: string
    loading?: string
    close?: string
  }

  // Custom renderer
  render?: ToastRenderer
}

// ============ THEME CONFIG ============

export interface ThemeConfig {
  success?: ToastTheme
  error?: ToastTheme
  warning?: ToastTheme
  info?: ToastTheme
  loading?: ToastTheme
  custom?: ToastTheme
}

export interface ToastTheme {
  background?: string
  color?: string
  borderColor?: string
  icon?: string
  iconColor?: string
  progressColor?: string
}

// ============ RENDERER ============

export type ToastRenderer = (props: {
  toast: Toast
  dismiss: () => void
  update: (options: Partial<ToastOptions>) => void
}) => HTMLElement | string

// ============ EVENTS ============

export type ToasterEvent = 'show' | 'dismiss' | 'update' | 'pause' | 'resume'

export interface ToasterEventMap {
  show: Toast
  dismiss: Toast
  update: Toast
  pause: Toast
  resume: Toast
}

// ============ TOASTER INSTANCE ============

export interface Toaster {
  // Show methods
  show(message: string, options?: ToastOptions): string
  show(options: ToastOptions & { message: string }): string

  success(message: string, options?: ToastOptions): string
  error(message: string, options?: ToastOptions): string
  warning(message: string, options?: ToastOptions): string
  info(message: string, options?: ToastOptions): string
  loading(message: string, options?: ToastOptions): string
  custom(message: string, options?: ToastOptions): string

  // Promise
  promise<T>(
    promise: Promise<T>,
    messages: PromiseMessages<T>,
    options?: ToastOptions
  ): Promise<T>

  // Management
  update(id: string, options: Partial<ToastOptions>): void
  dismiss(id: string): void
  dismissAll(): void

  // State
  isActive(id: string): boolean
  getAll(): Toast[]
  getById(id: string): Toast | undefined

  // Pause/Resume
  pause(id: string): void
  resume(id: string): void
  pauseAll(): void
  resumeAll(): void

  // Events
  on<E extends ToasterEvent>(
    event: E,
    handler: (toast: ToasterEventMap[E]) => void
  ): () => void
  off<E extends ToasterEvent>(
    event: E,
    handler: (toast: ToasterEventMap[E]) => void
  ): void

  // Subscribe
  subscribe(callback: (toasts: Toast[]) => void): () => void

  // Lifecycle
  destroy(): void

  // Config
  readonly config: Required<ToasterConfig>
}

// ============ HEADLESS TOASTER ============

export interface HeadlessToaster {
  // Show methods
  show(message: string, options?: ToastOptions): string
  show(options: ToastOptions & { message: string }): string

  success(message: string, options?: ToastOptions): string
  error(message: string, options?: ToastOptions): string
  warning(message: string, options?: ToastOptions): string
  info(message: string, options?: ToastOptions): string
  loading(message: string, options?: ToastOptions): string
  custom(message: string, options?: ToastOptions): string

  // Promise
  promise<T>(
    promise: Promise<T>,
    messages: PromiseMessages<T>,
    options?: ToastOptions
  ): Promise<T>

  // Management
  update(id: string, options: Partial<ToastOptions>): void
  dismiss(id: string): void
  dismissAll(): void

  // State
  isActive(id: string): boolean
  getAll(): Toast[]
  getById(id: string): Toast | undefined

  // Pause/Resume
  pause(id: string): void
  resume(id: string): void
  pauseAll(): void
  resumeAll(): void

  // Events
  on<E extends ToasterEvent>(
    event: E,
    handler: (toast: ToasterEventMap[E]) => void
  ): () => void
  off<E extends ToasterEvent>(
    event: E,
    handler: (toast: ToasterEventMap[E]) => void
  ): void

  // Subscribe
  subscribe(callback: (toasts: Toast[]) => void): () => void

  // Lifecycle
  destroy(): void

  // Subscribe to state
  subscribe(callback: (toasts: Toast[]) => void): () => void

  // Config
  readonly config: Required<ToasterConfig>
}

// ============ REACT TYPES ============

import type React from 'react'

export interface ToastProviderProps extends Omit<ToasterConfig, 'render'> {
  children: React.ReactNode
}

export interface ToasterComponentProps extends Omit<ToasterConfig, 'render'> {
  children?: React.ReactNode
}

export interface UseToastsReturn {
  toasts: Toast[]
  dismiss: (id: string) => void
  dismissAll: () => void
  update: (id: string, options: Partial<ToastOptions>) => void
  pause: (id: string) => void
  resume: (id: string) => void
  pauseAll: () => void
  resumeAll: () => void
}

// ============ UTILITY TYPES ============

export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>

export type RequiredToasterConfig = Required<ToasterConfig>

// ============ CONSTANTS ============

export const DEFAULT_CONFIG: ToasterConfig = {
  position: 'top-right',
  duration: 4000,
  maxVisible: 5,
  stackBehavior: 'stack',
  gap: 12,
  expand: false,
  animation: 'slide',
  animationDuration: 300,
  pauseOnHover: true,
  pauseOnFocusLoss: true,
  dismissible: true,
  showProgress: false,
  role: 'status',
  ariaLive: 'polite',
  containerClassName: '',
  containerStyle: {},
  offset: {
    top: 16,
    right: 16,
    bottom: 16,
    left: 16,
  },
  theme: 'auto',
  richColors: false,
  icons: {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ',
    loading: '⟳',
    close: '×',
  },
  render: undefined as any,
}

export const ANIMATION_DURATION = 300

export const TOAST_ID_PREFIX = 'toast'

// ============ THEME DETECTION ============

export type SystemTheme = 'light' | 'dark'

export interface SystemThemeDetector {
  (): SystemTheme
}

// ============ POSITION HELPER TYPES ============

export type PositionAxis = 'horizontal' | 'vertical'

export interface PositionInfo {
  axis: PositionAxis
  direction: 'start' | 'center' | 'end'
}

export function getPositionInfo(position: ToastPosition): PositionInfo {
  const positionMap: Record<ToastPosition, PositionInfo> = {
    'top-left': { axis: 'vertical', direction: 'start' },
    'top-center': { axis: 'vertical', direction: 'center' },
    'top-right': { axis: 'vertical', direction: 'end' },
    'bottom-left': { axis: 'vertical', direction: 'start' },
    'bottom-center': { axis: 'vertical', direction: 'center' },
    'bottom-right': { axis: 'vertical', direction: 'end' },
  }

  return positionMap[position]
}

// ============ DEEP MERGE ============

export function deepMerge<T extends Record<string, any>>(target: T, source: Partial<T>): T {
  const result = { ...target }

  for (const key in source) {
    if (source[key] !== undefined) {
      if (typeof source[key] === 'object' && !Array.isArray(source[key]) && source[key] !== null) {
        result[key] = deepMerge(result[key] || {}, source[key]) as any
      } else {
        result[key] = source[key] as any
      }
    }
  }

  return result
}

// ============ VALIDATION ============

export interface ValidationResult {
  valid: boolean
  errors: string[]
}

export function validateToastOptions(options: ToastOptions): ValidationResult {
  const errors: string[] = []

  if (options.duration !== undefined && options.duration < 0) {
    errors.push('Duration must be non-negative')
  }

  if (options.maxVisible !== undefined && options.maxVisible < 1) {
    errors.push('maxVisible must be at least 1')
  }

  if (options.gap !== undefined && options.gap < 0) {
    errors.push('Gap must be non-negative')
  }

  if (options.animationDuration !== undefined && options.animationDuration < 0) {
    errors.push('animationDuration must be non-negative')
  }

  return {
    valid: errors.length === 0,
    errors,
  }
}
