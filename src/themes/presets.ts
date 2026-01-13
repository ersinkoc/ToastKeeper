import type { ToasterConfig } from '../types'
import { lightTheme, lightThemeRich, lightThemeSoft } from './light'
import { darkTheme, darkThemeRich, darkThemeBlue } from './dark'

/**
 * Default preset
 */
export const defaultPreset: ToasterConfig = {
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
}

/**
 * Minimal preset - Clean and simple
 */
export const minimalPreset: ToasterConfig = {
  ...defaultPreset,
  animation: 'fade',
  animationDuration: 200,
  gap: 8,
  showProgress: false,
  theme: 'light',
  containerClassName: 'toast-minimal',
  containerStyle: {
    fontFamily: 'system-ui, -apple-system, sans-serif',
    fontSize: '14px',
  },
}

/**
 * Rich preset - Vibrant colors and shadows
 */
export const richPreset: ToasterConfig = {
  ...defaultPreset,
  theme: 'auto',
  richColors: true,
  animation: 'pop',
  animationDuration: 400,
  showProgress: true,
  containerClassName: 'toast-rich',
  containerStyle: {
    fontFamily: 'Inter, system-ui, sans-serif',
    fontWeight: '500',
  },
}

/**
 * Bordered preset - Subtle borders
 */
export const borderedPreset: ToasterConfig = {
  ...defaultPreset,
  theme: 'light',
  animation: 'slide',
  animationDuration: 350,
  gap: 10,
  showProgress: false,
  containerClassName: 'toast-bordered',
  containerStyle: {
    fontFamily: 'system-ui, sans-serif',
  },
}

/**
 * Compact preset - Smaller spacing
 */
export const compactPreset: ToasterConfig = {
  ...defaultPreset,
  gap: 6,
  maxVisible: 3,
  duration: 3000,
  animationDuration: 200,
  theme: 'auto',
  containerClassName: 'toast-compact',
  containerStyle: {
    fontSize: '13px',
  },
}

/**
 * Large preset - Bigger toasts
 */
export const largePreset: ToasterConfig = {
  ...defaultPreset,
  gap: 16,
  maxVisible: 7,
  duration: 6000,
  animationDuration: 400,
  theme: 'dark',
  containerClassName: 'toast-large',
  containerStyle: {
    fontSize: '16px',
    fontWeight: '500',
  },
}

/**
 * Center preset - Center-aligned toasts
 */
export const centerPreset: ToasterConfig = {
  ...defaultPreset,
  position: 'top-center',
  animation: 'fade',
  animationDuration: 300,
  theme: 'auto',
  containerClassName: 'toast-center',
}

/**
 * Bottom preset - Bottom positioned
 */
export const bottomPreset: ToasterConfig = {
  ...defaultPreset,
  position: 'bottom-center',
  animation: 'slide',
  animationDuration: 300,
  theme: 'auto',
  containerClassName: 'toast-bottom',
}

/**
 * Loading preset - Persistent loading states
 */
export const loadingPreset: ToasterConfig = {
  ...defaultPreset,
  duration: 0, // Persistent by default
  dismissible: true,
  animation: 'pop',
  animationDuration: 200,
  theme: 'light',
  containerClassName: 'toast-loading',
  showProgress: false,
}

/**
 * Error preset - Error-focused configuration
 */
export const errorPreset: ToasterConfig = {
  ...defaultPreset,
  duration: 0, // Errors persist until manually dismissed
  dismissible: true,
  pauseOnHover: true,
  animation: 'slide',
  animationDuration: 300,
  theme: 'auto',
  richColors: true,
  containerClassName: 'toast-error-focused',
}

/**
 * Success preset - Success-focused configuration
 */
export const successPreset: ToasterConfig = {
  ...defaultPreset,
  duration: 3000,
  dismissible: true,
  showProgress: true,
  animation: 'fade',
  animationDuration: 250,
  theme: 'light',
  richColors: false,
  containerClassName: 'toast-success-focused',
}

/**
 * Notification preset - For push notifications
 */
export const notificationPreset: ToasterConfig = {
  ...defaultPreset,
  position: 'bottom-right',
  maxVisible: 3,
  duration: 5000,
  showProgress: true,
  pauseOnHover: true,
  pauseOnFocusLoss: false,
  animation: 'slide',
  animationDuration: 300,
  theme: 'auto',
  containerClassName: 'toast-notification',
}

/**
 * Chat preset - For chat applications
 */
export const chatPreset: ToasterConfig = {
  ...defaultPreset,
  position: 'bottom-left',
  maxVisible: 5,
  duration: 8000,
  showProgress: false,
  pauseOnHover: false,
  animation: 'fade',
  animationDuration: 200,
  theme: 'auto',
  containerClassName: 'toast-chat',
}

/**
 * System preset - For system messages
 */
export const systemPreset: ToasterConfig = {
  ...defaultPreset,
  position: 'top-center',
  maxVisible: 2,
  duration: 0, // System messages persist
  dismissible: false,
  showProgress: false,
  pauseOnHover: false,
  animation: 'none',
  theme: 'dark',
  containerClassName: 'toast-system',
}

/**
 * Custom preset - For custom branding
 */
export function createCustomPreset(
  theme: 'light' | 'dark' | 'auto',
  options: Partial<ToasterConfig> = {}
): ToasterConfig {
  return {
    ...defaultPreset,
    theme,
    ...options,
  }
}

/**
 * Corporate preset - Professional look
 */
export const corporatePreset: ToasterConfig = {
  ...defaultPreset,
  theme: 'light',
  richColors: false,
  animation: 'fade',
  animationDuration: 250,
  gap: 10,
  maxVisible: 4,
  duration: 4000,
  containerClassName: 'toast-corporate',
  containerStyle: {
    fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
    fontSize: '14px',
    fontWeight: '400',
  },
}

/**
 * Gaming preset - Fun and vibrant
 */
export const gamingPreset: ToasterConfig = {
  ...defaultPreset,
  theme: 'dark',
  richColors: true,
  animation: 'pop',
  animationDuration: 500,
  gap: 14,
  maxVisible: 6,
  duration: 4500,
  showProgress: true,
  containerClassName: 'toast-gaming',
  containerStyle: {
    fontFamily: 'system-ui, sans-serif',
    fontWeight: '600',
  },
}

/**
 * Medical preset - Calm and reassuring
 */
export const medicalPreset: ToasterConfig = {
  ...defaultPreset,
  theme: 'light',
  richColors: false,
  animation: 'fade',
  animationDuration: 400,
  gap: 12,
  maxVisible: 3,
  duration: 5000,
  showProgress: true,
  pauseOnHover: true,
  pauseOnFocusLoss: true,
  containerClassName: 'toast-medical',
  containerStyle: {
    fontFamily: 'system-ui, sans-serif',
    fontSize: '14px',
    borderRadius: '8px',
  },
}

/**
 * Social preset - Social media style
 */
export const socialPreset: ToasterConfig = {
  ...defaultPreset,
  theme: 'auto',
  richColors: true,
  animation: 'slide',
  animationDuration: 250,
  gap: 8,
  maxVisible: 4,
  duration: 3500,
  showProgress: false,
  pauseOnHover: true,
  pauseOnFocusLoss: false,
  containerClassName: 'toast-social',
}

/**
 * Map of all presets for easy access
 */
export const presets = {
  default: defaultPreset,
  minimal: minimalPreset,
  rich: richPreset,
  bordered: borderedPreset,
  compact: compactPreset,
  large: largePreset,
  center: centerPreset,
  bottom: bottomPreset,
  loading: loadingPreset,
  error: errorPreset,
  success: successPreset,
  notification: notificationPreset,
  chat: chatPreset,
  system: systemPreset,
  corporate: corporatePreset,
  gaming: gamingPreset,
  medical: medicalPreset,
  social: socialPreset,
}

/**
 * Get a preset by name
 */
export function getPreset(name: keyof typeof presets): ToasterConfig {
  return { ...presets[name] }
}

/**
 * List all available preset names
 */
export function getPresetNames(): Array<keyof typeof presets> {
  return Object.keys(presets) as Array<keyof typeof presets>
}

/**
 * Create a variant of an existing preset
 */
export function createPresetVariant(
  basePresetName: keyof typeof presets,
  overrides: Partial<ToasterConfig>
): ToasterConfig {
  const basePreset = getPreset(basePresetName)
  return { ...basePreset, ...overrides }
}
