import { CodeBlock } from '@/components/code/CodeBlock'

const CREATE_INSTANCE = `import { createToaster } from '@oxog/toastkeeper'

const toaster = createToaster(config?)`

const SUCCESS_METHOD = `toaster.success(message: string, options?): string`

const ERROR_METHOD = `toaster.error(message: string, options?): string`

const INFO_METHOD = `toaster.info(message: string, options?): string`

const WARNING_METHOD = `toaster.warning(message: string, options?): string`

const PROMISE_METHOD = `toaster.promise<T>(
  promise: Promise<T>,
  options: PromiseToastOptions<T>
): string`

const PROMISE_OPTIONS = `interface PromiseToastOptions<T> {
  loading: string | ((input?: T) => string)
  success: string | ((result: T) => string)
  error: string | ((error: any) => string)
  duration?: number
  position?: ToastPosition
}`

const CUSTOM_METHOD = `toaster.custom(content: React.ReactNode | HTMLElement, options?): string`

const UPDATE_METHOD = `toaster.update(id: string, content: React.ReactNode | HTMLElement): void`

const DISMISS_METHOD = `toaster.dismiss(id?: string): void`

const TOAST_OPTIONS = `interface ToastOptions {
  id?: string
  duration?: number
  position?: ToastPosition
  title?: string
  description?: string
  icon?: React.ReactNode | string
  action?: {
    label: string
    onClick: () => void
  }
  onDismiss?: () => void
}`

const TOAST_TYPES = `type ToastPosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right'

type StackBehavior = 'stack' | 'queue' | 'replace'`

const CONFIG_TYPE = `interface ToasterConfig {
  position?: ToastPosition
  maxVisible?: number
  duration?: number
  gap?: number
  stackBehavior?: StackBehavior
  theme?: {
    primary?: string
    success?: string
    error?: string
    warning?: string
    info?: string
  }
}`

export function ApiReference() {
  return (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <h1>API Reference</h1>
      <p>
        Complete API documentation for ToastKeeper. Find all methods, types,
        and configuration options.
      </p>

      <h2>Methods</h2>

      <h3>createToaster</h3>
      <p>Create a new toaster instance with optional configuration.</p>
      <CodeBlock code={CREATE_INSTANCE} language="typescript" />

      <h3>success</h3>
      <p>Display a success toast.</p>
      <CodeBlock code={SUCCESS_METHOD} language="typescript" />
      <CodeBlock
        code={`toaster.success('Operation completed successfully!')`}
        language="typescript"
      />

      <h3>error</h3>
      <p>Display an error toast.</p>
      <CodeBlock code={ERROR_METHOD} language="typescript" />
      <CodeBlock
        code={`toaster.error('Something went wrong')`}
        language="typescript"
      />

      <h3>info</h3>
      <p>Display an info toast.</p>
      <CodeBlock code={INFO_METHOD} language="typescript" />
      <CodeBlock
        code={`toaster.info('New message received')`}
        language="typescript"
      />

      <h3>warning</h3>
      <p>Display a warning toast.</p>
      <CodeBlock code={WARNING_METHOD} language="typescript" />
      <CodeBlock
        code={`toaster.warning('Please check your input')`}
        language="typescript"
      />

      <h3>promise</h3>
      <p>
        Handle a promise and show different messages for loading, success, and
        error states.
      </p>
      <CodeBlock code={PROMISE_METHOD} language="typescript" />
      <CodeBlock code={PROMISE_OPTIONS} language="typescript" />
      <CodeBlock
        code={`toaster.promise(saveData(), {
  loading: 'Saving data...',
  success: 'Data saved!',
  error: 'Failed to save'
})`}
        language="typescript"
      />

      <h3>custom</h3>
      <p>Display a custom toast with your own content.</p>
      <CodeBlock code={CUSTOM_METHOD} language="typescript" />
      <CodeBlock
        code={`toaster.custom(<MyCustomToast />)`}
        language="typescript"
      />

      <h3>update</h3>
      <p>Update an existing toast with new content.</p>
      <CodeBlock code={UPDATE_METHOD} language="typescript" />
      <CodeBlock
        code={`toaster.update(toastId, 'Updated message')`}
        language="typescript"
      />

      <h3>dismiss</h3>
      <p>Dismiss a specific toast by ID, or dismiss all toasts if no ID provided.</p>
      <CodeBlock code={DISMISS_METHOD} language="typescript" />
      <CodeBlock
        code={`toaster.dismiss() // Dismiss all
toaster.dismiss(toastId) // Dismiss specific toast`}
        language="typescript"
      />

      <h2>Types</h2>

      <h3>ToastOptions</h3>
      <p>Configuration options for individual toasts.</p>
      <CodeBlock code={TOAST_OPTIONS} language="typescript" />

      <h3>ToastPosition</h3>
      <p>Valid positions for toasts.</p>
      <CodeBlock code={`type ToastPosition = 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'`} language="typescript" />

      <h3>StackBehavior</h3>
      <p>How to handle multiple toasts.</p>
      <CodeBlock code={`type StackBehavior = 'stack' | 'queue' | 'replace'`} language="typescript" />

      <h3>ToasterConfig</h3>
      <p>Configuration for creating a toaster instance.</p>
      <CodeBlock code={CONFIG_TYPE} language="typescript" />

      <h2>Return Values</h2>
      <p>
        Methods that create toasts (success, error, info, warning, custom,
        promise) return a toast ID string that can be used to update or dismiss
        the toast later.
      </p>

      <CodeBlock
        code={`const toastId = toaster.success('Hello!')

// Later...
toaster.update(toastId, 'Updated!')
toaster.dismiss(toastId)`}
        language="typescript"
      />

      <h2>React Adapter</h2>
      <p>For React applications, use the Toaster component to render toasts.</p>

      <CodeBlock
        code={`import { Toaster } from '@oxog/toastkeeper/react'

function App() {
  return (
    <div>
      <button onClick={() => toaster.success('Clicked!')}>
        Show Toast
      </button>
      <Toaster toaster={toaster} position="top-right" />
    </div>
  )
}`}
        language="tsx"
      />

      <h3>Toaster Component Props</h3>
      <CodeBlock
        code={`interface ToasterProps {
  toaster: Toaster
  position?: ToastPosition
  maxVisible?: number
  gap?: number
  reverseOrder?: boolean
  container?: HTMLElement | null
}`}
        language="tsx"
      />
    </div>
  )
}
