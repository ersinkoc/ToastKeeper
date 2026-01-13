import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { CodeBlock } from '@/components/code/CodeBlock'

const BASIC_EXAMPLE = `import { createToaster } from '@oxog/toastkeeper'

const toaster = createToaster()

// Simple toast
toaster.success('File saved successfully!')

// Toast with options
toaster.error('Something went wrong', {
  duration: 6000,
  position: 'top-right'
})

// Promise toast
toaster.promise(saveData(), {
  loading: 'Saving data...',
  success: 'Data saved successfully!',
  error: 'Failed to save data'
})`

export function Introduction() {
  return (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <h1>Introduction</h1>
      <p>
        ToastKeeper is a lightweight, zero-dependency toast notification library
        designed for modern web applications. Built with TypeScript and framework-agnostic
        architecture, it provides a clean API for showing notifications with promise support
        and custom renderers.
      </p>

      <div className="not-prose my-8 rounded-lg bg-muted p-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-semibold">Current Version</div>
            <div className="text-2xl font-bold">0.1.0</div>
          </div>
          <div>
            <div className="text-sm font-semibold">Bundle Size</div>
            <div className="text-2xl font-bold">&lt; 3KB</div>
          </div>
          <div>
            <div className="text-sm font-semibold">Dependencies</div>
            <div className="text-2xl font-bold">0</div>
          </div>
        </div>
      </div>

      <h2>Key Features</h2>
      <ul>
        <li>
          <strong>Zero Dependencies</strong> - No runtime dependencies, keeping your
          bundle size minimal
        </li>
        <li>
          <strong>Promise Support</strong> - Built-in promise handling for async
          operations
        </li>
        <li>
          <strong>Custom Renderers</strong> - Use your own React components or HTML
        </li>
        <li>
          <strong>Framework Agnostic</strong> - Works with React, Vue, Angular, or
          vanilla JavaScript
        </li>
        <li>
          <strong>TypeScript First</strong> - Full TypeScript support with comprehensive
          type definitions
        </li>
        <li>
          <strong>Smart Queueing</strong> - Intelligent toast management with configurable
          behaviors
        </li>
      </ul>

      <h2>Quick Example</h2>
      <p>
        Here's a simple example of how to use ToastKeeper in your application:
      </p>

      <CodeBlock
        code={BASIC_EXAMPLE}
        language="typescript"
        filename="example.ts"
      />

      <div className="not-prose mt-8 flex gap-4">
        <Link to="/docs/installation">
          <Button>Get Started</Button>
        </Link>
        <Link to="/docs/api">
          <Button variant="outline">View API</Button>
        </Link>
      </div>

      <h2>Why ToastKeeper?</h2>
      <p>
        There are many toast notification libraries out there, but ToastKeeper was
        created to fill a specific gap: providing a powerful, flexible notification
        system without the bloat. Many popular libraries include features you might
        never use, or require large dependencies that impact your application's
        performance.
      </p>
      <p>
        ToastKeeper takes a different approach. It's designed to be small, fast, and
        focused on the core notification patterns that most applications need. With
        promise support built-in and the ability to customize rendering, it provides
        just the right balance of simplicity and power.
      </p>

      <h2>Browser Support</h2>
      <p>
        ToastKeeper supports all modern browsers that support ES2019+ features.
        This includes:
      </p>
      <ul>
        <li>Chrome 79+</li>
        <li>Firefox 67+</li>
        <li>Safari 13.1+</li>
        <li>Edge 79+</li>
      </ul>
    </div>
  )
}
