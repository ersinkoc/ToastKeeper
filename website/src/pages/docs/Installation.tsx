import { InstallTabs } from '@/components/common/InstallTabs'
import { CodeBlock } from '@/components/code/CodeBlock'

const CDN_EXAMPLE = `<!DOCTYPE html>
<html>
<head>
  <title>My App</title>
</head>
<body>
  <div id="app"></div>

  <!-- ToastKeeper from CDN -->
  <script src="https://cdn.jsdelivr.net/npm/@oxog/toastkeeper@0.1.0/dist/headless.js"></script>
  <script>
    const toaster = window.ToastKeeper.createToaster()
    toaster.success('Hello from CDN!')
  </script>
</body>
</html>`

const REACT_SETUP = `import { createRoot } from 'react-dom/client'
import { createToaster, Toaster } from '@oxog/toastkeeper'

// Create toaster instance
const toaster = createToaster()

// Use in your components
function App() {
  const handleSave = async () => {
    try {
      await saveData()
      toaster.success('Data saved!')
    } catch (error) {
      toaster.error('Failed to save data')
    }
  }

  return (
    <div>
      <button onClick={handleSave}>Save</button>
      {/* Add Toaster component to render toasts */}
      <Toaster toaster={toaster} />
    </div>
  )
}`

export function Installation() {
  return (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <h1>Installation</h1>
      <p>
        Install ToastKeeper using your preferred package manager, or include it
        directly via CDN.
      </p>

      <h2>Package Managers</h2>
      <p>
        Choose your favorite package manager to install ToastKeeper:
      </p>

      <InstallTabs />

      <h2>CDN</h2>
      <p>
        For quick prototyping or simple HTML pages, you can include ToastKeeper
        directly from a CDN:
      </p>

      <CodeBlock
        code={CDN_EXAMPLE}
        language="html"
        filename="index.html"
      />

      <h2>React Setup</h2>
      <p>
        For React applications, you'll need to import both the core library and
        the React adapter. The React adapter provides a component for rendering
        toasts in your React tree:
      </p>

      <CodeBlock
        code={REACT_SETUP}
        language="tsx"
        filename="App.tsx"
      />

      <h2>TypeScript</h2>
      <p>
        ToastKeeper is written in TypeScript and includes comprehensive type
        definitions. No additional types package is needed - types are included
        with the main package.
      </p>

      <h2>Framework Support</h2>
      <p>
        ToastKeeper is framework-agnostic and works with:
      </p>
      <ul>
        <li>React (with adapter)</li>
        <li>Vue (with adapter)</li>
        <li>Angular (with adapter)</li>
        <li>Svelte (with adapter)</li>
        <li>Vanilla JavaScript</li>
      </ul>
      <p>
        Adapters for popular frameworks are available and automatically handle
        the rendering and lifecycle management of toasts.
      </p>

      <h2>Verification</h2>
      <p>
        Verify your installation by checking that you can import and use the
        library:
      </p>

      <CodeBlock
        code={`import { createToaster } from '@oxog/toastkeeper'

const toaster = createToaster()
console.log(toaster) // Should output the toaster instance`}
        language="typescript"
        filename="verify.ts"
      />

      <h2>Next Steps</h2>
      <p>
        Now that you have ToastKeeper installed, you're ready to start using it:
      </p>
      <ul>
        <li>
          <a href="/docs/quick-start">Quick Start Guide</a> - Learn the basics
          in 5 minutes
        </li>
        <li>
          <a href="/docs/api">API Reference</a> - Complete API documentation
        </li>
        <li>
          <a href="/examples">Examples</a> - See ToastKeeper in action
        </li>
      </ul>
    </div>
  )
}
