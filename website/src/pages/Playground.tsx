import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { CodeBlock } from '@/components/code/CodeBlock'

const PLAYGROUND_CODE = `import { createToaster } from '@oxog/toastkeeper'

const toaster = createToaster({
  position: 'top-right',
  maxVisible: 5,
  duration: 4000
})

// Try these examples!
toaster.success('Success message')
toaster.error('Error message')
toaster.info('Info message')
toaster.warning('Warning message')

// With promise
toaster.promise(fakeApiCall(), {
  loading: 'Loading...',
  success: 'Success!',
  error: 'Failed!'
})

// Custom position
toaster.success('Bottom center', {
  position: 'bottom-center'
})`

export function Playground() {
  const [selectedDemo, setSelectedDemo] = useState<string>('basic')

  const demos = [
    {
      id: 'basic',
      title: 'Basic Toasts',
      description: 'Try the basic toast types',
    },
    {
      id: 'promise',
      title: 'Promise Handling',
      description: 'Test async operation handling',
    },
    {
      id: 'positions',
      title: 'Positions',
      description: 'Test different screen positions',
    },
    {
      id: 'custom',
      title: 'Custom Options',
      description: 'Try custom duration and options',
    },
  ]

  const handleBasicDemo = () => {
    // Simulate toaster actions for demo
    console.log('Demo: Basic toasts would appear here')
  }

  const handlePromiseDemo = () => {
    console.log('Demo: Promise toast would appear here')
  }

  const handlePositionsDemo = () => {
    console.log('Demo: Position-based toasts would appear here')
  }

  const handleCustomDemo = () => {
    console.log('Demo: Custom toasts would appear here')
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Playground</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Experiment with ToastKeeper in an interactive environment. Try different
          options and see how toasts behave.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Try It Out</h2>
          <p className="text-muted-foreground">
            Click the buttons below to see ToastKeeper in action:
          </p>

          <div className="space-y-4">
            <div className="rounded-lg border p-4">
              <h3 className="font-semibold">Basic Toasts</h3>
              <p className="text-sm text-muted-foreground">
                Test the basic toast types
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button size="sm" onClick={handleBasicDemo}>
                  Success
                </Button>
                <Button size="sm" variant="destructive" onClick={handleBasicDemo}>
                  Error
                </Button>
                <Button size="sm" variant="outline" onClick={handleBasicDemo}>
                  Info
                </Button>
                <Button size="sm" variant="secondary" onClick={handleBasicDemo}>
                  Warning
                </Button>
              </div>
            </div>

            <div className="rounded-lg border p-4">
              <h3 className="font-semibold">Promise Handling</h3>
              <p className="text-sm text-muted-foreground">
                See automatic loading, success, and error states
              </p>
              <Button className="mt-4" onClick={handlePromiseDemo}>
                Run Promise
              </Button>
            </div>

            <div className="rounded-lg border p-4">
              <h3 className="font-semibold">Positions</h3>
              <p className="text-sm text-muted-foreground">
                Try different screen positions
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button size="sm" onClick={handlePositionsDemo}>
                  Top Left
                </Button>
                <Button size="sm" onClick={handlePositionsDemo}>
                  Top Center
                </Button>
                <Button size="sm" onClick={handlePositionsDemo}>
                  Top Right
                </Button>
                <Button size="sm" onClick={handlePositionsDemo}>
                  Bottom Left
                </Button>
                <Button size="sm" onClick={handlePositionsDemo}>
                  Bottom Center
                </Button>
                <Button size="sm" onClick={handlePositionsDemo}>
                  Bottom Right
                </Button>
              </div>
            </div>

            <div className="rounded-lg border p-4">
              <h3 className="font-semibold">Custom Options</h3>
              <p className="text-sm text-muted-foreground">
                Test custom duration and styling
              </p>
              <Button className="mt-4" onClick={handleCustomDemo}>
                Quick Dismiss
              </Button>
              <Button className="mt-4 ml-2" onClick={handleCustomDemo}>
                Persistent
              </Button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Code Example</h2>
          <p className="text-muted-foreground">
            Here's the code for the examples above. Try modifying it and running
            it in your own project:
          </p>

          <CodeBlock
            code={PLAYGROUND_CODE}
            language="typescript"
            filename="playground.ts"
            showLineNumbers
          />

          <div className="rounded-lg bg-muted p-4">
            <h3 className="font-semibold">Note</h3>
            <p className="text-sm text-muted-foreground">
              This is a static demo for documentation purposes. In a real
              application, clicking these buttons would show actual toasts on the
              page. The interactive functionality is available when you install
              ToastKeeper in your project.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
