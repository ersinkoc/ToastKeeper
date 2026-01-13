import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { CodeBlock } from '@/components/code/CodeBlock'

const STEP1 = `import { createToaster } from '@oxog/toastkeeper'

// Create a toaster instance
const toaster = createToaster()

// Use it anywhere in your app
toaster.success('Hello, World!')`

const STEP2 = `// Simple toasts
toaster.success('Success!')
toaster.error('Something went wrong')
toaster.info('Here is some info')
toaster.warning('Be careful')

// With custom options
toaster('Custom message', {
  type: 'success',
  duration: 5000,
  position: 'top-right'
})`

const STEP3 = `// Show promise state automatically
toaster.promise(saveData(), {
  loading: 'Saving data...',
  success: 'Data saved successfully!',
  error: 'Failed to save data'
})

// Custom promise handler
toaster.promise(fetchUserData(userId), {
  loading: 'Loading user...',
  success: (data) => \`Welcome, \${data.name}!\`,
  error: 'Failed to load user'
})`

const STEP4 = `import { Toaster } from '@oxog/toastkeeper/react'

function App() {
  return (
    <div>
      <button onClick={() => toaster.success('Clicked!')}>
        Show Toast
      </button>

      {/* Add Toaster component to render toasts */}
      <Toaster toaster={toaster} position="top-right" />
    </div>
  )
}`

const STEP5 = `// Custom toast with actions
toaster('Update available', {
  description: 'A new version is ready to install',
  action: {
    label: 'Update',
    onClick: () => window.location.reload()
  }
})

// Toast with icon
toaster.success('File uploaded', {
  icon: '📁',
  duration: 3000
})

// Toast with custom component
toaster.custom(<MyCustomToast />, {
  duration: 5000
})`

export function QuickStart() {
  return (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <h1>Quick Start</h1>
      <p>
        Get started with ToastKeeper in minutes. This guide will walk you through
        the basics of creating and displaying toast notifications.
      </p>

      <h2>Step 1: Create a Toaster Instance</h2>
      <p>
        First, import and create a toaster instance. You typically create this
        once at the root level of your application:
      </p>

      <CodeBlock
        code={STEP1}
        language="typescript"
        filename="toaster.ts"
      />

      <h2>Step 2: Show Basic Toasts</h2>
      <p>
        Now you can show toasts anywhere in your application. ToastKeeper
        provides convenience methods for common toast types:
      </p>

      <CodeBlock
        code={STEP2}
        language="typescript"
        filename="basic-toasts.ts"
      />

      <div className="not-prose my-6 rounded-lg bg-muted p-4">
        <p className="text-sm">
          <strong>Available methods:</strong> <code>success</code>,{' '}
          <code>error</code>, <code>info</code>, <code>warning</code>
        </p>
      </div>

      <h2>Step 3: Handle Promises</h2>
      <p>
        One of ToastKeeper's killer features is built-in promise support. Show
        different messages based on the promise state:
      </p>

      <CodeBlock
        code={STEP3}
        language="typescript"
        filename="promise-toasts.ts"
      />

      <h2>Step 4: Add the Toaster Component (React)</h2>
      <p>
        For React applications, add the Toaster component to your JSX. This is
        where toasts will be rendered:
      </p>

      <CodeBlock
        code={STEP4}
        language="tsx"
        filename="App.tsx"
      />

      <h2>Step 5: Customize Your Toasts</h2>
      <p>
        ToastKeeper is highly customizable. Add actions, icons, or even use your
        own components:
      </p>

      <CodeBlock
        code={STEP5}
        language="typescript"
        filename="custom-toasts.ts"
      />

      <h2>Common Patterns</h2>

      <h3>Form Submission</h3>
      <CodeBlock
        code={`const handleSubmit = async (data) => {
  try {
    await submitForm(data)
    toaster.success('Form submitted successfully!')
  } catch (error) {
    toaster.error('Failed to submit form. Please try again.')
  }
}`}
        language="typescript"
      />

      <h3>File Upload</h3>
      <CodeBlock
        code={`const handleUpload = async (file) => {
  toaster.promise(uploadFile(file), {
    loading: 'Uploading file...',
    success: 'File uploaded successfully!',
    error: 'Upload failed'
  })
}`}
        language="typescript"
      />

      <h3>API Calls</h3>
      <CodeBlock
        code={`const fetchData = async () => {
  const response = await api.getData()
  toaster.info(\`Loaded \${response.count} items\`)
}`}
        language="typescript"
      />

      <div className="not-prose mt-12 flex gap-4">
        <Link to="/docs/configuration">
          <Button>Learn Configuration</Button>
        </Link>
        <Link to="/examples">
          <Button variant="outline">View Examples</Button>
        </Link>
      </div>
    </div>
  )
}
