import type { ThemeConfig, SystemTheme, ToastTheme } from '../types'
import { lightTheme, lightThemeRich, lightThemeSoft, lightThemePastel } from './light'
import { darkTheme, darkThemeRich, darkThemeSoft, darkThemeBlue, darkThemePurple, darkThemeNeon } from './dark'
export { presets, getPreset } from './presets'

/**
 * Theme resolver - handles theme selection and merging
 */
export class ThemeResolver {
  private systemTheme: SystemTheme = 'light'

  /**
   * Detect system theme preference
   */
  detectSystemTheme(): SystemTheme {
    if (typeof window === 'undefined') {
      return 'light'
    }

    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark'
    }

    return 'light'
  }

  /**
   * Resolve theme configuration
   */
  resolveTheme(userTheme: 'light' | 'dark' | 'auto' | ThemeConfig): ThemeConfig {
    if (typeof userTheme === 'string') {
      if (userTheme === 'auto') {
        this.systemTheme = this.detectSystemTheme()
        return this.systemTheme === 'dark' ? darkTheme : lightTheme
      }

      if (userTheme === 'dark') {
        return darkTheme
      }

      return lightTheme
    }

    // User provided custom theme
    return userTheme
  }

  /**
   * Merge theme with defaults
   */
  mergeTheme(baseTheme: ThemeConfig, userTheme: Partial<ThemeConfig>): ThemeConfig {
    const merged: ThemeConfig = { ...baseTheme }

    // Merge each toast type
    if (userTheme.success) {
      merged.success = { ...baseTheme.success, ...userTheme.success }
    }

    if (userTheme.error) {
      merged.error = { ...baseTheme.error, ...userTheme.error }
    }

    if (userTheme.warning) {
      merged.warning = { ...baseTheme.warning, ...userTheme.warning }
    }

    if (userTheme.info) {
      merged.info = { ...baseTheme.info, ...userTheme.info }
    }

    if (userTheme.loading) {
      merged.loading = { ...baseTheme.loading, ...userTheme.loading }
    }

    if (userTheme.custom) {
      merged.custom = { ...baseTheme.custom, ...userTheme.custom }
    }

    return merged
  }

  /**
   * Get theme for a specific toast type
   */
  getToastTheme(theme: ThemeConfig, type: keyof ThemeConfig): ToastTheme | undefined {
    return theme[type]
  }

  /**
   * Apply theme to an element
   */
  applyTheme(element: HTMLElement, theme: ToastTheme): void {
    if (theme.background) {
      element.style.setProperty('--toast-bg', theme.background)
    }

    if (theme.color) {
      element.style.setProperty('--toast-color', theme.color)
    }

    if (theme.borderColor) {
      element.style.setProperty('--toast-border', theme.borderColor)
    }

    if (theme.iconColor) {
      element.style.setProperty('--toast-icon-color', theme.iconColor)
    }

    if (theme.progressColor) {
      element.style.setProperty('--toast-progress-color', theme.progressColor)
    }
  }

  /**
   * Create a custom theme
   */
  createCustomTheme(partialTheme: Partial<ThemeConfig>): ThemeConfig {
    const base = lightTheme
    return this.mergeTheme(base, partialTheme)
  }

  /**
   * Get all available themes
   */
  getAllThemes(): Record<string, ThemeConfig> {
    return {
      light: lightTheme,
      'light-rich': lightThemeRich,
      'light-soft': lightThemeSoft,
      'light-pastel': lightThemePastel,
      dark: darkTheme,
      'dark-rich': darkThemeRich,
      'dark-soft': darkThemeSoft,
      'dark-blue': darkThemeBlue,
      'dark-purple': darkThemePurple,
      'dark-neon': darkThemeNeon,
    }
  }

  /**
   * Get theme names
   */
  getThemeNames(): string[] {
    return Object.keys(this.getAllThemes())
  }

  /**
   * Validate theme configuration
   */
  validateTheme(theme: unknown): { valid: boolean; errors: string[] } {
    const errors: string[] = []

    if (!theme || typeof theme !== 'object') {
      errors.push('Theme must be an object')
      return { valid: false, errors }
    }

    const themeObj = theme as ThemeConfig

    // Validate each toast type
    const toastTypes: Array<keyof ThemeConfig> = ['success', 'error', 'warning', 'info', 'loading', 'custom']

    toastTypes.forEach((type) => {
      const toastTheme = themeObj[type]
      if (toastTheme) {
        if (toastTheme.background && typeof toastTheme.background !== 'string') {
          errors.push(`${type}.background must be a string`)
        }

        if (toastTheme.color && typeof toastTheme.color !== 'string') {
          errors.push(`${type}.color must be a string`)
        }

        if (toastTheme.borderColor && typeof toastTheme.borderColor !== 'string') {
          errors.push(`${type}.borderColor must be a string`)
        }

        if (toastTheme.icon && typeof toastTheme.icon !== 'string') {
          errors.push(`${type}.icon must be a string`)
        }

        if (toastTheme.iconColor && typeof toastTheme.iconColor !== 'string') {
          errors.push(`${type}.iconColor must be a string`)
        }

        if (toastTheme.progressColor && typeof toastTheme.progressColor !== 'string') {
          errors.push(`${type}.progressColor must be a string`)
        }
      }
    })

    return {
      valid: errors.length === 0,
      errors,
    }
  }
}

/**
 * Create a theme resolver instance
 */
export function createThemeResolver(): ThemeResolver {
  return new ThemeResolver()
}

/**
 * Get default theme
 */
export function getDefaultTheme(): ThemeConfig {
  return lightTheme
}

/**
 * Get dark theme
 */
export function getDarkTheme(): ThemeConfig {
  return darkTheme
}

/**
 * Create a theme with rich colors
 */
export function createRichTheme(baseTheme: 'light' | 'dark' = 'light'): ThemeConfig {
  if (baseTheme === 'dark') {
    return darkThemeRich
  }
  return lightThemeRich
}

/**
 * Create a theme with soft colors
 */
export function createSoftTheme(baseTheme: 'light' | 'dark' = 'light'): ThemeConfig {
  if (baseTheme === 'dark') {
    return darkThemeSoft
  }
  return lightThemeSoft
}

/**
 * Convert hex color to RGBA
 */
export function hexToRgba(hex: string, alpha: number = 1): string {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)

  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

/**
 * Lighten a color
 */
export function lightenColor(hex: string, percent: number): string {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)

  const newR = Math.min(255, Math.floor(r + (255 - r) * (percent / 100)))
  const newG = Math.min(255, Math.floor(g + (255 - g) * (percent / 100)))
  const newB = Math.min(255, Math.floor(b + (255 - b) * (percent / 100)))

  return `#${newR.toString(16).padStart(2, '0')}${newG.toString(16).padStart(2, '0')}${newB.toString(16).padStart(2, '0')}`
}

/**
 * Darken a color
 */
export function darkenColor(hex: string, percent: number): string {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)

  const newR = Math.max(0, Math.floor(r * (1 - percent / 100)))
  const newG = Math.max(0, Math.floor(g * (1 - percent / 100)))
  const newB = Math.max(0, Math.floor(b * (1 - percent / 100)))

  return `#${newR.toString(16).padStart(2, '0')}${newG.toString(16).padStart(2, '0')}${newB.toString(16).padStart(2, '0')}`
}

/**
 * Generate theme variations
 */
export function generateThemeVariations(baseTheme: ThemeConfig, variations: number = 3): ThemeConfig[] {
  const themes: ThemeConfig[] = []

  for (let i = 0; i < variations; i++) {
    const variation: ThemeConfig = { ...baseTheme }

    // Slightly adjust colors for each variation
    Object.keys(variation).forEach((key) => {
      const toastTheme = variation[key as keyof ThemeConfig]
      if (toastTheme && toastTheme.background) {
        const lightness = (i - Math.floor(variations / 2)) * 5
        toastTheme.background = lightness > 0
          ? lightenColor(toastTheme.background, lightness)
          : darkenColor(toastTheme.background, Math.abs(lightness))
      }
    })

    themes.push(variation)
  }

  return themes
}

/**
 * Copy theme with modifications
 */
export function modifyTheme(baseTheme: ThemeConfig, modifications: Partial<ThemeConfig>): ThemeConfig {
  const modified: ThemeConfig = { ...baseTheme }

  Object.keys(modifications).forEach((key) => {
    const toastType = key as keyof ThemeConfig
    const themeMods = modifications[toastType]

    if (themeMods && modified[toastType]) {
      modified[toastType] = { ...modified[toastType], ...themeMods }
    }
  })

  return modified
}

/**
 * Export all themes
 */
export const themes = {
  light: lightTheme,
  'light-rich': lightThemeRich,
  'light-soft': lightThemeSoft,
  'light-pastel': lightThemePastel,
  dark: darkTheme,
  'dark-rich': darkThemeRich,
  'dark-soft': darkThemeSoft,
  'dark-blue': darkThemeBlue,
  'dark-purple': darkThemePurple,
  'dark-neon': darkThemeNeon,
}



