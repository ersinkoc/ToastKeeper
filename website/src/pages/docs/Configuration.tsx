import { CodeBlock } from '@/components/code/CodeBlock'

const BASIC_CONFIG = `import { createToaster } from '@oxog/toastkeeper'

const toaster = createToaster({
  position: 'top-right',
  maxVisible: 5,
  duration: 4000,
  gap: 8,
  stackBehavior: 'stack'
})`

const POSITIONS = `// Available positions
toaster.success('Top Right (default)')
toaster.error('Top Center')
toaster.warning('Top Left')
toaster.info('Bottom Right')
toaster.success('Bottom Center')
toaster.error('Bottom Left')`

const BEHAVIORS = `// Stack behavior (default)
// New toasts stack below existing ones
toaster.success('First toast')
toaster.success('Second toast')
// Result: Both visible, stacked vertically

// Queue behavior
// New toasts wait for existing toasts to disappear
toaster.create({ stackBehavior: 'queue' })
toaster.success('First toast')
toaster.success('Second toast')
// Result: Only first visible, second waits in queue

// Replace behavior
// New toasts replace existing ones
toaster.create({ stackBehavior: 'replace' })
toaster.success('First toast')
toaster.success('Second toast')
// Result: Only second toast visible, first replaced`

const GLOBAL_THEME = `import { createToaster } from '@oxog/toastkeeper'

const toaster = createToaster({
  theme: {
    primary: '#3b82f6',
    success: '#10b981',
    error: '#ef4444',
    warning: '#f59e0b',
    info: '#6366f1'
  }
})`

const CUSTOM_STYLES = `import { createToaster } from '@oxog/toastkeeper'

const toaster = createToaster({
  styles: {
    toast: {
      backgroundColor: '#1f2937',
      color: '#f9fafb',
      borderRadius: '8px',
      padding: '16px'
    }
  }
})`

export function Configuration() {
  return (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <h1>Configuration</h1>
      <p>
        Learn how to configure ToastKeeper to match your application's needs.
        You can configure behavior, appearance, and positioning.
      </p>

      <h2>Basic Configuration</h2>
      <p>
        Pass a configuration object when creating your toaster instance:
      </p>

      <CodeBlock
        code={BASIC_CONFIG}
        language="typescript"
        filename="config.ts"
      />

      <h2>Configuration Options</h2>

      <h3>position</h3>
      <p>
        Where toasts appear on the screen. Available positions:
        <code>top-left</code>, <code>top-center</code>, <code>top-right</code>,
        <code>bottom-left</code>, <code>bottom-center</code>,{' '}
        <code>bottom-right</code>
      </p>

      <CodeBlock
        code={POSITIONS}
        language="typescript"
      />

      <h3>maxVisible</h3>
      <p>
        Maximum number of toasts visible at once. Default: <code>5</code>
      </p>

      <h3>duration</h3>
      <p>
        How long toasts stay visible (in milliseconds). Default:{' '}
        <code>4000</code>. Set to <code>Infinity</code> for toasts that never
        auto-dismiss.
      </p>

      <h3>gap</h3>
      <p>
        Space between stacked toasts (in pixels). Default: <code>8</code>
      </p>

      <h3>stackBehavior</h3>
      <p>
        How to handle multiple toasts. Three options available:
      </p>

      <CodeBlock
        code={BEHAVIORS}
        language="typescript"
      />

      <h2>Theming</h2>
      <p>
        Customize the appearance of your toasts with theme colors:
      </p>

      <CodeBlock
        code={GLOBAL_THEME}
        language="typescript"
      />

      <h2>Custom Styles</h2>
      <p>
        Apply custom CSS styles to toasts:
      </p>

      <CodeBlock
        code={CUSTOM_STYLES}
        language="typescript"
      />

      <h2>Per-Toast Configuration</h2>
      <p>
        You can override global configuration for individual toasts:
      </p>

      <CodeBlock
        code={`toaster.success('Quick dismiss', {
  duration: 1000
})

toaster.error('Persistent error', {
  duration: Infinity
})

toaster('Custom position', {
  position: 'bottom-left',
  duration: 5000
})`}
        language="typescript"
      />

      <h2>Type Definitions</h2>
      <p>
        Full TypeScript support is included. Here's the complete configuration
        type:
      </p>

      <CodeBlock
        code={`interface ToasterConfig {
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
  styles?: {
    toast?: CSSProperties
    title?: CSSProperties
    description?: CSSProperties
  }
}`}
        language="typescript"
      />
    </div>
  )
}
