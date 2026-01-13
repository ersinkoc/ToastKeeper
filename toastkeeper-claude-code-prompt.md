# ToastKeeper - Zero-Dependency Toast Notifications for Any Framework

## Package Identity

- **NPM Package**: `@oxog/toastkeeper`
- **GitHub Repository**: `https://github.com/ersinkoc/toastkeeper`
- **Documentation Site**: `https://toastkeeper.oxog.dev`
- **License**: MIT
- **Author**: Ersin KOÇ
- **Created**: 2025-12-29

**NO social media, Discord, email, or external links.**

## Package Description

Zero-dependency toast notification toolkit with promise support and custom renderers.

ToastKeeper is a lightweight, framework-agnostic toast notification library. Features all toast types (success, error, warning, info, loading, custom), promise-based toasts with automatic loading/success/error states, 6 positioning options, action buttons for undo/confirm patterns, progress bars, stacking strategies (stack, queue, replace), pause on hover/focus loss, event system, headless mode for full customization, presets and themes, keyboard accessibility, and comprehensive React integration with hooks and components—all under 3KB with zero runtime dependencies.

---

## NON-NEGOTIABLE RULES

These rules are ABSOLUTE and must be followed without exception:

### 1. ZERO DEPENDENCIES
```json
{
  "dependencies": {}  // MUST BE EMPTY - NO EXCEPTIONS
}
```
Implement EVERYTHING from scratch. No runtime dependencies allowed.

### 2. 100% TEST COVERAGE & 100% SUCCESS RATE
- Every line of code must be tested
- Every branch must be tested
- All tests must pass (100% success rate)
- Use Vitest for testing
- Coverage report must show 100%

### 3. DEVELOPMENT WORKFLOW
Create these documents FIRST, before any code:
1. **SPECIFICATION.md** - Complete package specification
2. **IMPLEMENTATION.md** - Architecture and design decisions
3. **TASKS.md** - Ordered task list with dependencies

Only after these documents are complete, implement the code following TASKS.md sequentially.

### 4. TYPESCRIPT STRICT MODE
```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true
  }
}
```

### 5. NO EXTERNAL LINKS
- ❌ No social media (Twitter, LinkedIn, etc.)
- ❌ No Discord/Slack links
- ❌ No email addresses
- ❌ No donation/sponsor links
- ✅ Only GitHub repo and documentation site allowed

### 6. BUNDLE SIZE TARGET
- Core package: < 3KB minified + gzipped
- With React adapter: < 5KB
- Tree-shakeable

---

## CORE TYPES

```typescript
// ============ TOAST TYPES ============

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

// ============ TOAST ============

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

// ============ TOAST OPTIONS ============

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

// ============ TOAST ACTION ============

interface ToastAction {
  label: string
  onClick: (toast: Toast) => void
  className?: string
  style?: Record<string, string>
}

// ============ PROMISE OPTIONS ============

interface PromiseMessages<T> {
  loading: string | ToastOptions
  success: string | ToastOptions | ((data: T) => string | ToastOptions)
  error: string | ToastOptions | ((error: Error) => string | ToastOptions)
}

// ============ TOASTER CONFIG ============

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

// ============ THEME CONFIG ============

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

// ============ RENDERER ============

type ToastRenderer = (props: {
  toast: Toast
  dismiss: () => void
  update: (options: Partial<ToastOptions>) => void
}) => HTMLElement | string

// ============ EVENTS ============

type ToasterEvent = 'show' | 'dismiss' | 'update' | 'pause' | 'resume'

interface ToasterEventMap {
  show: Toast
  dismiss: Toast
  update: Toast
  pause: Toast
  resume: Toast
}

// ============ TOASTER INSTANCE ============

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

---

## FACTORY FUNCTION

```typescript
import { createToaster } from '@oxog/toastkeeper'

// ===== BASIC USAGE =====

const toaster = createToaster()

toaster.success('File saved successfully!')
toaster.error('Something went wrong')
toaster.warning('Your session will expire soon')
toaster.info('New updates available')


// ===== FULL CONFIGURATION =====

const toaster = createToaster({
  // Position
  position: 'top-right',
  
  // Timing
  duration: 4000,
  
  // Stacking
  maxVisible: 5,
  stackBehavior: 'stack',
  gap: 12,
  expand: false,
  
  // Animation
  animation: 'slide',
  animationDuration: 300,
  
  // Behavior
  pauseOnHover: true,
  pauseOnFocusLoss: true,
  dismissible: true,
  
  // Progress
  showProgress: false,
  
  // Accessibility
  role: 'status',
  ariaLive: 'polite',
  
  // Container
  containerClassName: 'my-toast-container',
  containerStyle: {
    zIndex: '9999',
  },
  
  // Offset from viewport edges
  offset: {
    top: 16,
    right: 16,
    bottom: 16,
    left: 16,
  },
  
  // Theme
  theme: 'auto',
  richColors: true,
  
  // Custom icons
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

---

## TOAST TYPES

```typescript
const toaster = createToaster()


// ============ SUCCESS ============

// Simple
toaster.success('Operation completed!')

// With title
toaster.success({
  title: 'Success',
  message: 'Your file has been saved',
})

// With options
toaster.success('Saved!', {
  duration: 3000,
  position: 'bottom-center',
})


// ============ ERROR ============

// Simple
toaster.error('Failed to save file')

// Persistent (no auto-dismiss)
toaster.error({
  title: 'Error',
  message: 'Please try again later',
  duration: 0,
  dismissible: true,
})

// With action
toaster.error({
  message: 'Network error',
  action: {
    label: 'Retry',
    onClick: () => retry(),
  },
})


// ============ WARNING ============

toaster.warning('Unsaved changes')

toaster.warning({
  title: 'Warning',
  message: 'Your session will expire in 5 minutes',
  duration: 10000,
})


// ============ INFO ============

toaster.info('Tip: You can drag items to reorder')

toaster.info({
  message: 'New features available',
  action: {
    label: 'Learn more',
    onClick: () => openDocs(),
  },
})


// ============ LOADING ============

// Show loading, get ID for update
const id = toaster.loading('Uploading file...')

// Update when done
setTimeout(() => {
  toaster.update(id, {
    type: 'success',
    message: 'Upload complete!',
    duration: 3000,
  })
}, 2000)


// ============ CUSTOM ============

toaster.custom('🎉 Party time!', {
  icon: false,
  className: 'party-toast',
  style: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
  },
})

toaster.show({
  type: 'custom',
  icon: '🚀',
  message: 'Launching...',
  className: 'launch-toast',
})
```

---

## PROMISE TOAST

```typescript
const toaster = createToaster()


// ============ BASIC PROMISE ============

// Auto-handles loading → success/error
toaster.promise(
  saveFile(),
  {
    loading: 'Saving file...',
    success: 'File saved!',
    error: 'Failed to save',
  }
)


// ============ WITH RESULT DATA ============

// Use result in success message
toaster.promise(
  createUser(userData),
  {
    loading: 'Creating user...',
    success: (user) => `User ${user.name} created!`,
    error: (err) => `Error: ${err.message}`,
  }
)


// ============ FULL OPTIONS ============

toaster.promise(
  submitForm(data),
  {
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
  },
  {
    // Base options for all states
    position: 'bottom-center',
  }
)


// ============ CHAINED PROMISES ============

const result = await toaster.promise(
  fetchData(),
  {
    loading: 'Loading...',
    success: 'Loaded!',
    error: 'Failed',
  }
)
// result is the resolved value


// ============ MULTIPLE OPERATIONS ============

async function uploadFiles(files: File[]) {
  for (const file of files) {
    await toaster.promise(
      uploadFile(file),
      {
        loading: `Uploading ${file.name}...`,
        success: `${file.name} uploaded!`,
        error: `Failed to upload ${file.name}`,
      }
    )
  }
  
  toaster.success(`All ${files.length} files uploaded!`)
}
```

---

## ACTIONS & BUTTONS

```typescript
const toaster = createToaster()


// ============ SINGLE ACTION ============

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


// ============ MULTIPLE ACTIONS ============

// Friend request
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


// ============ CONFIRMATION PATTERN ============

toaster.warning({
  title: 'Delete Item?',
  message: 'This action cannot be undone.',
  duration: 0,
  dismissible: false,
  action: [
    {
      label: 'Cancel',
      onClick: (toast) => {
        toaster.dismiss(toast.id)
      },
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


// ============ INLINE ACTIONS ============

// Action with styling
toaster.info({
  message: 'Update available',
  action: {
    label: 'Install Now',
    onClick: () => installUpdate(),
    style: {
      backgroundColor: '#3b82f6',
      color: 'white',
      padding: '4px 12px',
      borderRadius: '4px',
    },
  },
})
```

---

## TOAST MANAGEMENT

```typescript
const toaster = createToaster()


// ============ GET TOAST ID ============

const id = toaster.success('Saved!')
console.log(id)  // 'toast_1' or custom ID


// ============ CUSTOM ID ============

toaster.success('Saved!', { id: 'save-toast' })

// Prevent duplicates
if (!toaster.isActive('save-toast')) {
  toaster.success('Saved!', { id: 'save-toast' })
}


// ============ UPDATE TOAST ============

const id = toaster.loading('Processing...')

// Update message
toaster.update(id, {
  message: 'Almost done...',
})

// Change type
toaster.update(id, {
  type: 'success',
  message: 'Completed!',
  duration: 3000,
})

// Update action
toaster.update(id, {
  action: {
    label: 'View',
    onClick: () => viewResult(),
  },
})


// ============ DISMISS ============

// Dismiss by ID
toaster.dismiss(id)

// Dismiss all
toaster.dismissAll()


// ============ CHECK STATE ============

// Check if toast exists
toaster.isActive(id)  // boolean

// Get toast by ID
const toast = toaster.getById(id)

// Get all active toasts
const allToasts = toaster.getAll()
console.log(allToasts.length)


// ============ PAUSE / RESUME ============

// Pause timer for specific toast
toaster.pause(id)

// Resume timer
toaster.resume(id)

// Pause all toasts
toaster.pauseAll()

// Resume all toasts
toaster.resumeAll()


// ============ CLEANUP ============

// Destroy toaster instance
toaster.destroy()
```

---

## POSITIONING

```typescript
// ============ GLOBAL POSITION ============

const toaster = createToaster({
  position: 'top-right',  // Default
})

// Available positions:
// 'top-left'      'top-center'      'top-right'
// 'bottom-left'   'bottom-center'   'bottom-right'


// ============ PER-TOAST POSITION ============

// Override for specific toast
toaster.success('Saved!', {
  position: 'bottom-center',
})

toaster.error('Error!', {
  position: 'top-center',
})


// ============ OFFSET ============

const toaster = createToaster({
  position: 'top-right',
  offset: {
    top: 20,
    right: 20,
    bottom: 20,
    left: 20,
  },
})


// ============ MULTIPLE CONTAINERS ============

// Create toasters for different positions
const topToaster = createToaster({
  position: 'top-center',
})

const bottomToaster = createToaster({
  position: 'bottom-center',
})

// Success at bottom, errors at top
bottomToaster.success('Saved!')
topToaster.error('Error!')
```

---

## STACKING BEHAVIORS

```typescript
// ============ STACK (Default) ============

// Multiple toasts stack visually
const toaster = createToaster({
  stackBehavior: 'stack',
  maxVisible: 5,
  gap: 12,
})

toaster.info('First')
toaster.info('Second')
toaster.info('Third')
// All 3 visible, stacked


// ============ QUEUE ============

// One visible at a time, others queued
const toaster = createToaster({
  stackBehavior: 'queue',
  maxVisible: 1,
})

toaster.info('First')   // Shown
toaster.info('Second')  // Queued, shows after first dismisses
toaster.info('Third')   // Queued


// ============ REPLACE ============

// New toast replaces current
const toaster = createToaster({
  stackBehavior: 'replace',
})

toaster.info('First')   // Shown
toaster.info('Second')  // Replaces first
toaster.info('Third')   // Replaces second


// ============ EXPAND ON HOVER ============

// Stack collapses, expands on hover (Sonner-like)
const toaster = createToaster({
  stackBehavior: 'stack',
  maxVisible: 3,
  expand: true,  // Expand stack on hover
})


// ============ MAX VISIBLE ============

const toaster = createToaster({
  maxVisible: 3,  // Only 3 visible, rest queued
})

// Show 5 toasts
for (let i = 1; i <= 5; i++) {
  toaster.info(`Toast ${i}`)
}
// Toasts 1-3 visible, 4-5 queued
```

---

## PROGRESS BAR

```typescript
// ============ GLOBAL PROGRESS ============

const toaster = createToaster({
  showProgress: true,
})

toaster.success('Saved!')  // Has progress bar


// ============ PER-TOAST PROGRESS ============

toaster.success('Saved!', {
  progress: true,
})

// Disable for specific toast
toaster.error('Error!', {
  progress: false,
  duration: 0,  // Persistent
})


// ============ PROGRESS STYLING ============

// Via CSS
/*
.toast-progress {
  background: linear-gradient(90deg, #10b981, #34d399);
  height: 3px;
}
*/

// Via theme
const toaster = createToaster({
  theme: {
    success: {
      progressColor: '#10b981',
    },
    error: {
      progressColor: '#ef4444',
    },
  },
})
```

---

## EVENTS

```typescript
const toaster = createToaster()


// ============ GLOBAL EVENTS ============

// Toast shown
toaster.on('show', (toast) => {
  console.log('Toast shown:', toast.id, toast.message)
  analytics.track('toast_shown', { type: toast.type })
})

// Toast dismissed
toaster.on('dismiss', (toast) => {
  console.log('Toast dismissed:', toast.id)
})

// Toast updated
toaster.on('update', (toast) => {
  console.log('Toast updated:', toast.id)
})

// Toast paused
toaster.on('pause', (toast) => {
  console.log('Toast paused:', toast.id)
})

// Toast resumed
toaster.on('resume', (toast) => {
  console.log('Toast resumed:', toast.id)
})


// ============ UNSUBSCRIBE ============

const unsubscribe = toaster.on('show', handler)

// Later...
unsubscribe()

// Or use off
toaster.off('show', handler)


// ============ PER-TOAST EVENTS ============

toaster.success('Saved!', {
  onDismiss: (toast) => {
    console.log('This specific toast was dismissed')
  },
  onAutoClose: (toast) => {
    console.log('This toast auto-closed (timer expired)')
  },
})


// ============ PRACTICAL EXAMPLES ============

// Analytics
toaster.on('show', (toast) => {
  if (toast.type === 'error') {
    Sentry.captureMessage(toast.message, 'error')
  }
})

// Logging
toaster.on('dismiss', (toast) => {
  logger.info('User dismissed toast', {
    id: toast.id,
    message: toast.message,
    shownFor: Date.now() - toast.createdAt,
  })
})
```

---

## ANIMATIONS

```typescript
// ============ ANIMATION TYPES ============

const toaster = createToaster({
  animation: 'slide',  // Default
  animationDuration: 300,
})

// Available animations:
// - 'slide': Slide in from edge
// - 'fade': Fade in/out
// - 'pop': Scale + fade
// - 'none': No animation


// ============ PER-TOAST ANIMATION ============

toaster.success('Saved!', {
  animation: 'pop',
})

toaster.error('Error!', {
  animation: 'fade',
})


// ============ ANIMATION BASED ON POSITION ============

// slide-left for left positions
// slide-right for right positions
// slide-up for bottom positions
// slide-down for top positions


// ============ CUSTOM ANIMATION (CSS) ============

/*
.toast-enter {
  animation: slideIn 0.3s ease-out;
}

.toast-exit {
  animation: slideOut 0.3s ease-in;
}

@keyframes slideIn {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

@keyframes slideOut {
  from {
    transform: translateX(0);
    opacity: 1;
  }
  to {
    transform: translateX(100%);
    opacity: 0;
  }
}
*/
```

---

## THEMES & PRESETS

```typescript
import { createToaster, presets, themes } from '@oxog/toastkeeper'


// ============ BUILT-IN THEMES ============

// Light theme
const toaster = createToaster({
  theme: 'light',
})

// Dark theme
const toaster = createToaster({
  theme: 'dark',
})

// Auto (follows system preference)
const toaster = createToaster({
  theme: 'auto',
})


// ============ RICH COLORS ============

// More saturated colors for toast types
const toaster = createToaster({
  richColors: true,
})


// ============ PRESETS ============

// Default look
const toaster = createToaster({
  ...presets.default,
})

// Minimal, clean
const toaster = createToaster({
  ...presets.minimal,
})

// Rich colors, shadows
const toaster = createToaster({
  ...presets.rich,
})

// Bordered style
const toaster = createToaster({
  ...presets.bordered,
})


// ============ CUSTOM THEME ============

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


// ============ CUSTOM ICONS ============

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

---

## HEADLESS MODE

```typescript
import { createHeadlessToaster } from '@oxog/toastkeeper'


// ============ CREATE HEADLESS TOASTER ============

const toaster = createHeadlessToaster({
  duration: 4000,
  maxVisible: 5,
})


// ============ SUBSCRIBE TO STATE ============

// Get reactive toast state
const unsubscribe = toaster.subscribe((toasts) => {
  console.log('Toasts updated:', toasts)
  renderToasts(toasts)
})


// ============ VANILLA JS RENDERING ============

function renderToasts(toasts: Toast[]) {
  const container = document.getElementById('toast-container')
  container.innerHTML = ''
  
  toasts.forEach(toast => {
    const el = document.createElement('div')
    el.className = `toast toast-${toast.type}`
    el.innerHTML = `
      <div class="toast-icon">${toast.icon}</div>
      <div class="toast-content">
        ${toast.title ? `<strong>${toast.title}</strong>` : ''}
        <p>${toast.message}</p>
      </div>
      ${toast.dismissible ? `
        <button onclick="toaster.dismiss('${toast.id}')">×</button>
      ` : ''}
      ${toast.progress ? `
        <div class="toast-progress" style="width: ${getProgress(toast)}%"></div>
      ` : ''}
    `
    container.appendChild(el)
  })
}

function getProgress(toast: Toast): number {
  const elapsed = Date.now() - toast.createdAt
  const remaining = Math.max(0, toast.duration - elapsed)
  return (remaining / toast.duration) * 100
}


// ============ WITH ANY FRAMEWORK ============

// Vue
const toasts = ref<Toast[]>([])
toaster.subscribe((t) => { toasts.value = t })

// Svelte
const toasts = writable<Toast[]>([])
toaster.subscribe((t) => toasts.set(t))

// Solid
const [toasts, setToasts] = createSignal<Toast[]>([])
toaster.subscribe(setToasts)
```

---

## REACT INTEGRATION

```tsx
import {
  // Provider & Container
  ToastProvider,
  Toaster,
  
  // Hooks
  useToaster,
  useToasts,
  
  // Standalone
  toast,
} from '@oxog/toastkeeper/react'


// ============ PROVIDER SETUP ============

function App() {
  return (
    <ToastProvider
      position="top-right"
      duration={4000}
      maxVisible={5}
      richColors
    >
      <MyApp />
      <Toaster />  {/* Renders the toasts */}
    </ToastProvider>
  )
}


// ============ useToaster HOOK ============

function MyComponent() {
  const toaster = useToaster()
  
  const handleSave = async () => {
    try {
      await saveData()
      toaster.success('Saved!')
    } catch (err) {
      toaster.error('Failed to save')
    }
  }
  
  const handleUpload = async (file: File) => {
    await toaster.promise(uploadFile(file), {
      loading: 'Uploading...',
      success: 'Uploaded!',
      error: 'Upload failed',
    })
  }
  
  return (
    <div>
      <button onClick={handleSave}>Save</button>
      <button onClick={() => handleUpload(file)}>Upload</button>
    </div>
  )
}


// ============ useToasts HOOK ============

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


// ============ STANDALONE (No Provider) ============

import { toast, Toaster } from '@oxog/toastkeeper/react'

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


// ============ CUSTOM TOASTER COMPONENT ============

function CustomToaster() {
  const { toasts, dismiss } = useToasts()
  
  return (
    <div className="custom-toast-container">
      <AnimatePresence>
        {toasts.map(toast => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`custom-toast custom-toast-${toast.type}`}
          >
            {toast.icon && <span className="icon">{toast.icon}</span>}
            <div className="content">
              {toast.title && <strong>{toast.title}</strong>}
              <p>{toast.message}</p>
            </div>
            {toast.action && (
              <button onClick={() => toast.action.onClick(toast)}>
                {toast.action.label}
              </button>
            )}
            {toast.dismissible && (
              <button onClick={() => dismiss(toast.id)}>×</button>
            )}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}


// ============ CUSTOM RENDER PER TOAST ============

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

---

## ACCESSIBILITY

```typescript
const toaster = createToaster({
  // ARIA role
  role: 'status',  // or 'alert' for important messages
  
  // ARIA live region
  ariaLive: 'polite',  // or 'assertive' for urgent
})


// ============ PER-TOAST ACCESSIBILITY ============

// Important error - assertive
toaster.error('Payment failed!', {
  role: 'alert',
  ariaLive: 'assertive',
})

// Regular info - polite
toaster.info('New message', {
  role: 'status',
  ariaLive: 'polite',
})


// ============ KEYBOARD NAVIGATION ============

// Toasts are focusable
// Escape key dismisses focused toast
// Tab navigates through action buttons


// ============ SCREEN READER FRIENDLY ============

// Toasts are announced when shown
// Type is announced (Success, Error, etc.)
// Actions are properly labeled
```

---

## TECHNICAL REQUIREMENTS

| Requirement | Value |
|-------------|-------|
| Runtime | Browser (SSR safe) |
| Module | ESM + CJS |
| TypeScript | Strict mode |
| Dependencies | ZERO |
| Test Coverage | 100% |
| Bundle Size | < 3KB core |

---

## PROJECT STRUCTURE

```
toastkeeper/
├── src/
│   ├── index.ts                    # Main exports
│   ├── types.ts                    # Type definitions
│   │
│   ├── core/
│   │   ├── toaster.ts              # Main toaster class
│   │   ├── toast.ts                # Toast entity
│   │   ├── queue.ts                # Toast queue management
│   │   ├── timer.ts                # Timer management
│   │   └── events.ts               # Event emitter
│   │
│   ├── headless/
│   │   ├── index.ts                # Headless toaster
│   │   └── store.ts                # State store
│   │
│   ├── render/
│   │   ├── container.ts            # DOM container
│   │   ├── toast.ts                # Toast renderer
│   │   ├── progress.ts             # Progress bar
│   │   └── animation.ts            # Animation helpers
│   │
│   ├── themes/
│   │   ├── index.ts                # Theme exports
│   │   ├── light.ts                # Light theme
│   │   ├── dark.ts                 # Dark theme
│   │   └── presets.ts              # Style presets
│   │
│   ├── styles/
│   │   ├── base.css                # Base styles
│   │   └── animations.css          # Animation keyframes
│   │
│   ├── adapters/
│   │   └── react/
│   │       ├── index.ts
│   │       ├── provider.tsx
│   │       ├── context.ts
│   │       ├── hooks/
│   │       │   ├── useToaster.ts
│   │       │   └── useToasts.ts
│   │       ├── components/
│   │       │   ├── Toaster.tsx
│   │       │   └── Toast.tsx
│   │       └── standalone.ts        # Global toast
│   │
│   └── utils/
│       ├── id.ts                   # ID generation
│       ├── dom.ts                  # DOM helpers
│       └── position.ts             # Position calculation
│
├── tests/
│   ├── unit/
│   │   ├── core/
│   │   ├── render/
│   │   └── themes/
│   ├── integration/
│   │   ├── toaster.test.ts
│   │   ├── promise.test.ts
│   │   ├── queue.test.ts
│   │   └── react.test.tsx
│   └── fixtures/
│
├── examples/
│   ├── basic/
│   ├── promise/
│   ├── actions/
│   ├── custom-render/
│   └── react/
│
├── website/
│   └── [See WEBSITE section]
│
├── .github/
│   └── workflows/
│       └── deploy-website.yml
│
├── SPECIFICATION.md
├── IMPLEMENTATION.md
├── TASKS.md
├── README.md
├── CHANGELOG.md
├── LICENSE
├── package.json
├── tsconfig.json
├── tsup.config.ts
└── vitest.config.ts
```

---

## DOCUMENTATION WEBSITE

Build a modern documentation site using React + Vite.

### Technology Stack (MANDATORY)

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 18+ | UI framework |
| **Vite** | 5+ | Build tool |
| **TypeScript** | 5+ | Type safety |
| **Tailwind CSS** | 3+ | Styling (npm, NOT CDN) |
| **shadcn/ui** | Latest | UI components |
| **React Router** | 6+ | Routing |
| **Lucide React** | Latest | Icons |
| **Framer Motion** | Latest | Animations |
| **Prism.js** | Latest | Syntax highlighting |

### Fonts (MANDATORY)

- **JetBrains Mono** - ALL code
- **Inter** - Body text

### Required Pages

1. **Home** (`/`)
   - Hero with toast demo
   - Interactive playground
   - Comparison with alternatives
   - Install command
   - Feature highlights

2. **Getting Started** (`/docs/getting-started`)
   - Installation
   - Quick start
   - Basic usage

3. **Toast Types** (`/docs/types/*`)
   - Success, Error, Warning, Info
   - Loading
   - Custom

4. **Features** (`/docs/features/*`)
   - Promise toasts
   - Actions & buttons
   - Progress bar
   - Stacking
   - Positioning
   - Animations

5. **API Reference** (`/docs/api/*`)
   - createToaster
   - ToastOptions
   - Events
   - Types

6. **Customization** (`/docs/customization/*`)
   - Themes
   - Presets
   - Custom rendering
   - Headless mode

7. **React Guide** (`/docs/react/*`)
   - ToastProvider
   - useToaster
   - useToasts
   - Standalone toast

8. **Examples** (`/examples`)
   - Basic notifications
   - Form submission
   - File upload
   - Undo actions
   - Confirmation dialogs

9. **Playground** (`/playground`)
   - Interactive toast builder
   - Live preview
   - Code export

### Design Theme

- Orange/amber accent (#f59e0b) - Notification theme
- Dark mode default
- Light mode support

### GitHub Actions

```yaml
# .github/workflows/deploy-website.yml
name: Deploy Website

on:
  push:
    branches: [main]
    paths:
      - 'website/**'
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
          cache-dependency-path: website/package-lock.json
      - run: cd website && npm ci
      - run: cd website && npm run build
      - run: echo "toastkeeper.oxog.dev" > website/dist/CNAME
      - uses: actions/configure-pages@v4
      - uses: actions/upload-pages-artifact@v3
        with:
          path: website/dist

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - uses: actions/deploy-pages@v4
        id: deployment
```

---

## README.md

````markdown
# ToastKeeper

<div align="center">
  <img src="website/public/logo.svg" alt="ToastKeeper" width="120" />
  <h3>Zero-dependency toast notifications for any framework</h3>
  <p>
    <a href="https://toastkeeper.oxog.dev">Documentation</a> •
    <a href="https://toastkeeper.oxog.dev/docs/getting-started">Getting Started</a> •
    <a href="https://toastkeeper.oxog.dev/examples">Examples</a>
  </p>
</div>

<div align="center">

[![npm version](https://img.shields.io/npm/v/@oxog/toastkeeper.svg)](https://www.npmjs.com/package/@oxog/toastkeeper)
[![bundle size](https://img.shields.io/bundlephobia/minzip/@oxog/toastkeeper)](https://bundlephobia.com/package/@oxog/toastkeeper)
[![license](https://img.shields.io/npm/l/@oxog/toastkeeper.svg)](LICENSE)

</div>

---

## Features

- 🔔 **All Types** - Success, error, warning, info, loading
- ⏳ **Promise** - Auto loading → success/error
- 📍 **6 Positions** - Any corner or center
- 🔘 **Actions** - Undo, confirm, custom buttons
- 📊 **Progress** - Visual countdown bar
- 📚 **Stacking** - Stack, queue, or replace
- ⏸️ **Pause** - On hover & focus loss
- 🎨 **Themes** - Light, dark, custom
- 🎭 **Headless** - Full control
- ⚛️ **React** - Hooks & components
- 📦 **Zero Dependencies**
- ⚡ **< 3KB** - Tiny bundle

## Installation

```bash
npm install @oxog/toastkeeper
```

## Quick Start

```typescript
import { createToaster } from '@oxog/toastkeeper'

const toaster = createToaster()

toaster.success('Saved!')
toaster.error('Failed')
toaster.promise(saveData(), {
  loading: 'Saving...',
  success: 'Done!',
  error: 'Error',
})
```

## React

```tsx
import { toast, Toaster } from '@oxog/toastkeeper/react'

function App() {
  return (
    <>
      <button onClick={() => toast.success('Hello!')}>
        Show Toast
      </button>
      <Toaster />
    </>
  )
}
```

## Documentation

Visit [toastkeeper.oxog.dev](https://toastkeeper.oxog.dev) for full documentation.

## License

MIT © [Ersin KOÇ](https://github.com/ersinkoc)
````

---

## IMPLEMENTATION CHECKLIST

### Before Implementation
- [ ] Create SPECIFICATION.md
- [ ] Create IMPLEMENTATION.md
- [ ] Create TASKS.md

### Core
- [ ] Toaster factory
- [ ] Toast entity
- [ ] Queue management
- [ ] Timer management
- [ ] Event emitter

### Toast Types
- [ ] success, error, warning, info
- [ ] loading
- [ ] custom
- [ ] promise

### Features
- [ ] Actions & buttons
- [ ] Progress bar
- [ ] Stacking (stack, queue, replace)
- [ ] Positioning (6 positions)
- [ ] Animations
- [ ] Pause/Resume
- [ ] Update/Dismiss

### Rendering
- [ ] DOM container
- [ ] Toast renderer
- [ ] Animation system
- [ ] Progress bar

### Themes
- [ ] Light theme
- [ ] Dark theme
- [ ] Auto (system)
- [ ] Custom themes
- [ ] Presets

### Headless
- [ ] Headless toaster
- [ ] State subscription

### React Adapter
- [ ] ToastProvider
- [ ] Toaster component
- [ ] useToaster hook
- [ ] useToasts hook
- [ ] Standalone toast

### Testing
- [ ] 100% coverage
- [ ] All tests passing

### Website
- [ ] React + Vite setup
- [ ] All pages
- [ ] Interactive playground
- [ ] GitHub Actions

---

## BEGIN IMPLEMENTATION

Start by creating SPECIFICATION.md with the complete package specification. Then proceed with IMPLEMENTATION.md and TASKS.md before writing any actual code.

Remember: This package will be published to NPM. It must be production-ready, zero-dependency, fully tested, and professionally documented.

**Date: 2025-12-29**
**Author: Ersin KOÇ**
**Repository: github.com/ersinkoc/toastkeeper**
**Website: toastkeeper.oxog.dev**
