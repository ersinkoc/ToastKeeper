// Core exports
export { createToaster } from './core/toaster'
export { createHeadlessToaster } from './headless'

// Types
export type {
  Toast,
  ToastOptions,
  ToastAction,
  ToastType,
  ToastPosition,
  Animation,
  StackBehavior,
  PromiseMessages,
  Toaster,
  HeadlessToaster,
  ToasterConfig,
  ThemeConfig,
  ToastTheme,
  ToastRenderer,
  ToasterEvent,
  ToasterEventMap,
  RequiredToasterConfig,
  ToastProviderProps,
  ToasterComponentProps,
  UseToastsReturn,
} from './types'

// Themes and presets
export { themes, presets } from './themes'
export type { ThemeConfig as Theme } from './types'

// Utils
export { generateId } from './utils/id'
export {
  getPositionStyles,
  getAnimationDirection,
  getStackingAxis,
} from './utils/position'

// Default config
export { DEFAULT_CONFIG } from './types'

// Import CSS (optional - for consumers who want the default styles)
import './styles/base.css'
import './styles/animations.css'
