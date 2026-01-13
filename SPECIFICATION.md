# ToastKeeper - Package Specification

## Package Identity

- **NPM Package**: `@oxog/toastkeeper`
- **GitHub Repository**: `https://github.com/ersinkoc/toastkeeper`
- **Documentation Site**: `https://toastkeeper.oxog.dev`
- **License**: MIT
- **Author**: Ersin KOÇ
- **Created**: 2025-12-29

## Package Description

Zero-dependency toast notification toolkit with promise support and custom renderers.

ToastKeeper is a lightweight, framework-agnostic toast notification library. Features all toast types (success, error, warning, info, loading, custom), promise-based toasts with automatic loading/success/error states, 6 positioning options, action buttons for undo/confirm patterns, progress bars, stacking strategies (stack, queue, replace), pause on hover/focus loss, event system, headless mode for full customization, presets and themes, keyboard accessibility, and comprehensive React integration with hooks and components—all under 3KB with zero runtime dependencies.

## Technical Requirements

| Requirement | Value |
|-------------|-------|
| Runtime | Browser (SSR safe) |
| Module | ESM + CJS |
| TypeScript | Strict mode |
| Dependencies | ZERO |
| Test Coverage | 100% |
| Bundle Size | < 3KB core |

## Core Types

### Toast Types

```typescript
type ToastType = 'success' | 'error' | 'warning' | 'info' | 'loading' | 'custom'

type ToastPosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right'

type StackBehavior = 'stack' | 'queue' | 'replace'

type Animation = 'slide' | 'fade' | 'pop' | 'none'
```

### Toast Interface

```typescript
interface Toast {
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
```

### ToastOptions Interface

```typescript
interface ToastOptions {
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

  // Position
  position?: ToastPosition

  // Identity
  id?: string

  // Accessibility
  role?: 'alert' | 'status'
  ariaLive?: 'polite' | 'assertive'

  // Custom renderer
  render?: ToastRenderer
}
```

### ToastAction Interface

```typescript
interface ToastAction {
  label: string
  onClick: (toast: Toast) => void
  className?: string
  style?: Record<string, string>
}
```

### PromiseMessages Interface

```typescript
interface PromiseMessages<T> {
  loading: string | ToastOptions
  success: string | ToastOptions | ((data: T) => string | ToastOptions)
  error: string | ToastOptions | ((error: Error) => string | ToastOptions)
}
```

### ToasterConfig Interface

```typescript
interface ToasterConfig {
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
```

### ThemeConfig Interface

```typescript
interface ThemeConfig {
  success?: ToastTheme
  error?: ToastTheme
  warning?: ToastTheme
  info?: ToastTheme
  loading?: ToastTheme
  custom?: ToastTheme
}

interface ToastTheme {
  background?: string
  color?: string
  borderColor?: string
  icon?: string
  iconColor?: string
  progressColor?: string
}
```

### ToastRenderer Type

```typescript
type ToastRenderer = (props: {
  toast: Toast
  dismiss: () => void
  update: (options: Partial<ToastOptions>) => void
}) => HTMLElement | string
```

### Event System

```typescript
type ToasterEvent = 'show' | 'dismiss' | 'update' | 'pause' | 'resume'

interface ToasterEventMap {
  show: Toast
  dismiss: Toast
  update: Toast
  pause: Toast
  resume: Toast
}
```

### Toaster Interface

```typescript
interface Toaster {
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

  // Lifecycle
  destroy(): void

  // Config
  readonly config: Required<ToasterConfig>
}
```

## API Reference

### Factory Function

```typescript
import { createToaster } from '@oxog/toastkeeper'

const toaster = createToaster(config?: ToasterConfig): Toaster
```

### Basic Usage

```typescript
const toaster = createToaster()

toaster.success('File saved successfully!')
toaster.error('Something went wrong')
toaster.warning('Your session will expire soon')
toaster.info('New updates available')
```

### Full Configuration

```typescript
const toaster = createToaster({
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
  containerClassName: 'my-toast-container',
  containerStyle: { zIndex: '9999' },
  offset: { top: 16, right: 16, bottom: 16, left: 16 },
  theme: 'auto',
  richColors: true,
  icons: {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ',
    loading: '⟳',
    close: '×',
  },
})
```

### Toast Types

#### Success
```typescript
toaster.success('Operation completed!')

toaster.success({
  title: 'Success',
  message: 'Your file has been saved',
})

toaster.success('Saved!', {
  duration: 3000,
  position: 'bottom-center',
})
```

#### Error
```typescript
toaster.error('Failed to save file')

toaster.error({
  title: 'Error',
  message: 'Please try again later',
  duration: 0,
  dismissible: true,
})

toaster.error({
  message: 'Network error',
  action: {
    label: 'Retry',
    onClick: () => retry(),
  },
})
```

#### Warning
```typescript
toaster.warning('Unsaved changes')

toaster.warning({
  title: 'Warning',
  message: 'Your session will expire in 5 minutes',
  duration: 10000,
})
```

#### Info
```typescript
toaster.info('Tip: You can drag items to reorder')

toaster.info({
  message: 'New features available',
  action: {
    label: 'Learn more',
    onClick: () => openDocs(),
  },
})
```

#### Loading
```typescript
const id = toaster.loading('Uploading file...')

setTimeout(() => {
  toaster.update(id, {
    type: 'success',
    message: 'Upload complete!',
    duration: 3000,
  })
}, 2000)
```

#### Custom
```typescript
toaster.custom('🎉 Party time!', {
  icon: false,
  className: 'party-toast',
  style: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
  },
})
```

### Promise Toast

```typescript
// Auto-handles loading → success/error
toaster.promise(saveFile(), {
  loading: 'Saving file...',
  success: 'File saved!',
  error: 'Failed to save',
})

// With result data
toaster.promise(createUser(userData), {
  loading: 'Creating user...',
  success: (user) => `User ${user.name} created!`,
  error: (err) => `Error: ${err.message}`,
})

// Full options
toaster.promise(submitForm(data), {
  loading: {
    title: 'Submitting',
    message: 'Please wait...',
    icon: '⏳',
  },
  success: (result) => ({
    title: 'Success!',
    message: `Order #${result.orderId} placed`,
    duration: 5000,
    action: {
      label: 'View Order',
      onClick: () => viewOrder(result.orderId),
    },
  }),
  error: (err) => ({
    title: 'Submission Failed',
    message: err.message,
    duration: 0,
    action: {
      label: 'Retry',
      onClick: () => submitForm(data),
    },
  }),
}, {
  position: 'bottom-center',
})
```

### Actions & Buttons

```typescript
// Undo pattern
toaster.success({
  message: 'Email archived',
  action: {
    label: 'Undo',
    onClick: (toast) => {
      restoreEmail()
      toaster.dismiss(toast.id)
      toaster.info('Email restored')
    },
  },
})

// Multiple actions
toaster.show({
  type: 'info',
  title: 'Friend Request',
  message: 'John Doe wants to connect',
  duration: 0,
  action: [
    {
      label: 'Accept',
      onClick: (toast) => {
        acceptFriend()
        toaster.dismiss(toast.id)
        toaster.success('Friend added!')
      },
      className: 'action-primary',
    },
    {
      label: 'Decline',
      onClick: (toast) => {
        declineFriend()
        toaster.dismiss(toast.id)
      },
      className: 'action-secondary',
    },
  ],
})

// Confirmation pattern
toaster.warning({
  title: 'Delete Item?',
  message: 'This action cannot be undone.',
  duration: 0,
  dismissible: false,
  action: [
    {
      label: 'Cancel',
      onClick: (toast) => toaster.dismiss(toast.id),
    },
    {
      label: 'Delete',
      onClick: (toast) => {
        deleteItem()
        toaster.dismiss(toast.id)
        toaster.success('Item deleted')
      },
      className: 'action-danger',
    },
  ],
})
```

### Toast Management

```typescript
// Get ID
const id = toaster.success('Saved!')

// Custom ID
toaster.success('Saved!', { id: 'save-toast' })

// Prevent duplicates
if (!toaster.isActive('save-toast')) {
  toaster.success('Saved!', { id: 'save-toast' })
}

// Update toast
const id = toaster.loading('Processing...')
toaster.update(id, {
  message: 'Almost done...',
})
toaster.update(id, {
  type: 'success',
  message: 'Completed!',
  duration: 3000,
})

// Dismiss
toaster.dismiss(id)
toaster.dismissAll()

// Check state
toaster.isActive(id)
toaster.getById(id)
toaster.getAll()

// Pause/Resume
toaster.pause(id)
toaster.resume(id)
toaster.pauseAll()
toaster.resumeAll()

// Cleanup
toaster.destroy()
```

### Positioning

```typescript
// Global position
const toaster = createToaster({
  position: 'top-right',
})

// Available positions:
// 'top-left'      'top-center'      'top-right'
// 'bottom-left'   'bottom-center'   'bottom-right'

// Per-toast position
toaster.success('Saved!', {
  position: 'bottom-center',
})

// Offset
const toaster = createToaster({
  position: 'top-right',
  offset: { top: 20, right: 20, bottom: 20, left: 20 },
})

// Multiple containers
const topToaster = createToaster({ position: 'top-center' })
const bottomToaster = createToaster({ position: 'bottom-center' })
```

### Stacking Behaviors

```typescript
// Stack (default)
const toaster = createToaster({
  stackBehavior: 'stack',
  maxVisible: 5,
  gap: 12,
})

// Queue
const toaster = createToaster({
  stackBehavior: 'queue',
  maxVisible: 1,
})

// Replace
const toaster = createToaster({
  stackBehavior: 'replace',
})

// Expand on hover
const toaster = createToaster({
  stackBehavior: 'stack',
  maxVisible: 3,
  expand: true,
})
```

### Progress Bar

```typescript
// Global
const toaster = createToaster({
  showProgress: true,
})

// Per-toast
toaster.success('Saved!', { progress: true })

// Disable
toaster.error('Error!', { progress: false, duration: 0 })
```

### Events

```typescript
const toaster = createToaster()

// Global events
toaster.on('show', (toast) => {
  console.log('Toast shown:', toast.id, toast.message)
})

toaster.on('dismiss', (toast) => {
  console.log('Toast dismissed:', toast.id)
})

toaster.on('update', (toast) => {
  console.log('Toast updated:', toast.id)
})

toaster.on('pause', (toast) => {
  console.log('Toast paused:', toast.id)
})

toaster.on('resume', (toast) => {
  console.log('Toast resumed:', toast.id)
})

// Unsubscribe
const unsubscribe = toaster.on('show', handler)
unsubscribe()

toaster.off('show', handler)

// Per-toast events
toaster.success('Saved!', {
  onDismiss: (toast) => {
    console.log('This toast was dismissed')
  },
  onAutoClose: (toast) => {
    console.log('This toast auto-closed')
  },
})
```

### Animations

```typescript
// Animation types
const toaster = createToaster({
  animation: 'slide',  // Default
  animationDuration: 300,
})

// Available animations:
// - 'slide': Slide in from edge
// - 'fade': Fade in/out
// - 'pop': Scale + fade
// - 'none': No animation

// Per-toast animation
toaster.success('Saved!', { animation: 'pop' })
toaster.error('Error!', { animation: 'fade' })
```

### Themes & Presets

```typescript
import { createToaster, presets, themes } from '@oxog/toastkeeper'

// Built-in themes
const toaster = createToaster({ theme: 'light' })
const toaster = createToaster({ theme: 'dark' })
const toaster = createToaster({ theme: 'auto' })

// Rich colors
const toaster = createToaster({ richColors: true })

// Presets
const toaster = createToaster({ ...presets.default })
const toaster = createToaster({ ...presets.minimal })
const toaster = createToaster({ ...presets.rich })
const toaster = createToaster({ ...presets.bordered })

// Custom theme
const toaster = createToaster({
  theme: {
    success: {
      background: '#10b981',
      color: '#ffffff',
      borderColor: '#059669',
      icon: '✓',
      iconColor: '#ffffff',
      progressColor: '#34d399',
    },
    error: {
      background: '#ef4444',
      color: '#ffffff',
      borderColor: '#dc2626',
      icon: '✕',
      iconColor: '#ffffff',
      progressColor: '#f87171',
    },
    warning: {
      background: '#f59e0b',
      color: '#1f2937',
      borderColor: '#d97706',
      icon: '⚠',
      iconColor: '#1f2937',
      progressColor: '#fbbf24',
    },
    info: {
      background: '#3b82f6',
      color: '#ffffff',
      borderColor: '#2563eb',
      icon: 'ℹ',
      iconColor: '#ffffff',
      progressColor: '#60a5fa',
    },
    loading: {
      background: '#6b7280',
      color: '#ffffff',
      icon: '⟳',
      progressColor: '#9ca3af',
    },
  },
})

// Custom icons
const toaster = createToaster({
  icons: {
    success: '✅',
    error: '❌',
    warning: '⚠️',
    info: '💡',
    loading: '⏳',
    close: '✖',
  },
})
```

### Headless Mode

```typescript
import { createHeadlessToaster } from '@oxog/toastkeeper'

const toaster = createHeadlessToaster({
  duration: 4000,
  maxVisible: 5,
})

// Subscribe to state
const unsubscribe = toaster.subscribe((toasts) => {
  console.log('Toasts updated:', toasts)
  renderToasts(toasts)
})

function renderToasts(toasts: Toast[]) {
  // Your custom rendering logic
}
```

### React Integration

```tsx
import {
  ToastProvider,
  Toaster,
  useToaster,
  useToasts,
  toast,
} from '@oxog/toastkeeper/react'

// Provider setup
function App() {
  return (
    <ToastProvider
      position="top-right"
      duration={4000}
      maxVisible={5}
      richColors
    >
      <MyApp />
      <Toaster />
    </ToastProvider>
  )
}

// useToaster hook
function MyComponent() {
  const toaster = useToaster()

  const handleSave = async () => {
    await saveData()
    toaster.success('Saved!')
  }

  return <button onClick={handleSave}>Save</button>
}

// useToasts hook
function ToastCounter() {
  const { toasts, dismissAll } = useToasts()

  return (
    <div>
      <span>{toasts.length} active notifications</span>
      {toasts.length > 0 && (
        <button onClick={dismissAll}>Clear All</button>
      )}
    </div>
  )
}

// Standalone (No Provider)
function App() {
  return (
    <>
      <button onClick={() => toast.success('Hello!')}>
        Show Toast
      </button>
      <Toaster position="bottom-center" richColors />
    </>
  )
}

// Can use anywhere
toast('Simple message')
toast.success('Success!')
toast.error('Error!')
toast.warning('Warning!')
toast.info('Info!')
toast.loading('Loading...')

toast.promise(asyncFn(), {
  loading: 'Loading...',
  success: 'Done!',
  error: 'Failed',
})

toast.dismiss('toast-id')
toast.dismissAll()

// Custom render per toast
toast.show({
  message: 'Custom content',
  render: ({ toast, dismiss }) => (
    <div className="special-toast">
      <img src="/mascot.png" alt="" />
      <p>{toast.message}</p>
      <button onClick={dismiss}>Got it!</button>
    </div>
  ),
})
```

### Accessibility

```typescript
const toaster = createToaster({
  // ARIA role
  role: 'status',  // or 'alert' for important messages

  // ARIA live region
  ariaLive: 'polite',  // or 'assertive' for urgent
})

// Per-toast accessibility
toaster.error('Payment failed!', {
  role: 'alert',
  ariaLive: 'assertive',
})

toaster.info('New message', {
  role: 'status',
  ariaLive: 'polite',
})
```

## Export Summary

### Main Entry (`@oxog/toastkeeper`)
- `createToaster(config?: ToasterConfig): Toaster`
- `createHeadlessToaster(config?: ToasterConfig): HeadlessToaster`
- All types
- All themes
- All presets

### React Entry (`@oxog/toastkeeper/react`)
- `ToastProvider`
- `Toaster`
- `useToaster(): Toaster`
- `useToasts(): { toasts: Toast[], dismissAll: () => void }`
- `toast` (standalone)

### Headless Entry (`@oxog/toastkeeper/headless`)
- `createHeadlessToaster(config?: ToasterConfig): HeadlessToaster`
- `subscribe(callback: (toasts: Toast[]) => void): () => void`
