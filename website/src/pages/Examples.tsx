import { useState } from 'react'
import { CodeBlock } from '@/components/code/CodeBlock'
import { Button } from '@/components/ui/button'

const EXAMPLES = [
  {
    id: 'basic',
    title: 'Basic Usage',
    description: 'Simple toast notifications',
    category: 'basics',
    code: `import { createToaster } from '@oxog/toastkeeper'

const toaster = createToaster()

// Success toast
toaster.success('File saved successfully!')

// Error toast
toaster.error('Failed to save file')

// Info toast
toaster.info('New message received')

// Warning toast
toaster.warning('Please verify your email')`,
  },
  {
    id: 'promise',
    title: 'Promise Handling',
    description: 'Automatically handle async operations',
    category: 'patterns',
    code: `import { createToaster } from '@oxog/toastkeeper'

const toaster = createToaster()

// Handle promise states
toaster.promise(saveUserData(userData), {
  loading: 'Saving user data...',
  success: 'User data saved!',
  error: 'Failed to save user data'
})

// With custom duration
toaster.promise(uploadFile(file), {
  loading: 'Uploading...',
  success: 'Upload complete!',
  error: 'Upload failed',
  duration: 2000
})`,
  },
  {
    id: 'custom-position',
    title: 'Custom Positions',
    description: 'Display toasts in different screen positions',
    category: 'positioning',
    code: `import { createToaster } from '@oxog/toastkeeper'

const toaster = createToaster()

// Default position (top-right)
toaster.success('Default position')

// Top positions
toaster.success('Top center', { position: 'top-center' })
toaster.success('Top left', { position: 'top-left' })

// Bottom positions
toaster.success('Bottom right', { position: 'bottom-right' })
toaster.success('Bottom center', { position: 'bottom-center' })
toaster.success('Bottom left', { position: 'bottom-left' })`,
  },
  {
    id: 'with-actions',
    title: 'Action Buttons',
    description: 'Add interactive buttons to toasts',
    category: 'advanced',
    code: `import { createToaster } from '@oxog/toastkeeper'

const toaster = createToaster()

// With action button
toaster.success('Update available', {
  description: 'Click to install the latest version',
  action: {
    label: 'Update',
    onClick: () => {
      window.location.reload()
    }
  }
})

// With undo action
toaster.success('Item deleted', {
  description: 'The item has been removed',
  action: {
    label: 'Undo',
    onClick: () => restoreItem()
  }
})`,
  },
  {
    id: 'custom-styles',
    title: 'Custom Styling',
    description: 'Style your toasts with custom CSS',
    category: 'styling',
    code: `import { createToaster } from '@oxog/toastkeeper'

const toaster = createToaster({
  theme: {
    primary: '#3b82f6',
    success: '#10b981',
    error: '#ef4444',
    warning: '#f59e0b',
    info: '#6366f1'
  }
})

// Toast with custom options
toaster('Custom styled toast', {
  title: 'Styled Toast',
  description: 'This toast uses custom colors',
  icon: '✨'
})`,
  },
  {
    id: 'queue-behavior',
    title: 'Queue Management',
    description: 'Control how multiple toasts are handled',
    category: 'advanced',
    code: `import { createToaster } from '@oxog/toastkeeper'

// Stack behavior (default)
const stackToaster = createToaster({ stackBehavior: 'stack' })

// Queue behavior
const queueToaster = createToaster({ stackBehavior: 'queue' })

// Replace behavior
const replaceToaster = createToaster({ stackBehavior: 'replace' })

// Show multiple toasts
stackToaster.success('Toast 1')
stackToaster.success('Toast 2')
stackToaster.success('Toast 3')
// All three will be visible (stacked)`,
  },
  {
    id: 'form-submission',
    title: 'Form Submission',
    description: 'Real-world example with form handling',
    category: 'patterns',
    code: `import { createToaster } from '@oxog/toastkeeper'

const toaster = createToaster()

const handleSubmit = async (formData) => {
  try {
    await submitForm(formData)
    toaster.success('Form submitted successfully!')
  } catch (error) {
    toaster.error('Failed to submit form. Please try again.')
  }
}

const handleAsyncSubmit = async (formData) => {
  toaster.promise(submitForm(formData), {
    loading: 'Submitting form...',
    success: 'Form submitted successfully!',
    error: 'Submission failed. Please check your data.'
  })
}`,
  },
  {
    id: 'file-upload',
    title: 'File Upload',
    description: 'Handle file uploads with progress',
    category: 'patterns',
    code: `import { createToaster } from '@oxog/toastkeeper'

const toaster = createToaster()

const handleFileUpload = async (file) => {
  toaster.promise(uploadFile(file), {
    loading: 'Uploading file...',
    success: (\`File '\${file.name}' uploaded successfully!\`),
    error: (error) => \`Upload failed: \${error.message}\`
  })
}

const handleMultipleFiles = async (files) => {
  toaster.promise(uploadAllFiles(files), {
    loading: 'Uploading files...',
    success: (result) => \`Uploaded \${result.success} of \${files.length} files\`,
    error: 'Some files failed to upload'
  })
}`,
  },
]

const CATEGORIES = {
  all: 'All',
  basics: 'Basics',
  patterns: 'Patterns',
  positioning: 'Positioning',
  styling: 'Styling',
  advanced: 'Advanced',
}

export function Examples() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [selectedExample, setSelectedExample] = useState<string | null>(null)

  const filteredExamples =
    selectedCategory === 'all'
      ? EXAMPLES
      : EXAMPLES.filter((ex) => ex.category === selectedCategory)

  return (
    <div className="flex flex-col gap-8 lg:flex-row">
      {/* Sidebar */}
      <div className="w-full shrink-0 lg:w-64">
        <div className="sticky top-20">
          <h2 className="mb-4 text-lg font-semibold">Categories</h2>
          <div className="flex flex-wrap gap-2 lg:flex-col">
            {Object.entries(CATEGORIES).map(([key, label]) => (
              <Button
                key={key}
                variant={selectedCategory === key ? 'default' : 'ghost'}
                className="justify-start"
                onClick={() => setSelectedCategory(key)}
              >
                {label}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1">
        <div className="mb-8">
          <h1 className="text-4xl font-bold tracking-tight">Examples</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Learn by example. Explore common patterns and use cases for ToastKeeper.
          </p>
        </div>

        {/* Examples Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {filteredExamples.map((example) => (
            <div
              key={example.id}
              className="group cursor-pointer rounded-lg border bg-card p-6 transition-colors hover:bg-muted/50"
              onClick={() => setSelectedExample(example.id)}
            >
              <h3 className="text-xl font-semibold">{example.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {example.description}
              </p>
              <div className="mt-4">
                <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                  {CATEGORIES[example.category as keyof typeof CATEGORIES]}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Selected Example Modal/Detail */}
        {selectedExample && (
          <div className="mt-12">
            {(() => {
              const example = EXAMPLES.find((ex) => ex.id === selectedExample)
              if (!example) return null

              return (
                <div className="space-y-4">
                  <div>
                    <h2 className="text-2xl font-bold">{example.title}</h2>
                    <p className="mt-2 text-muted-foreground">
                      {example.description}
                    </p>
                  </div>
                  <CodeBlock
                    code={example.code}
                    language="typescript"
                    filename={`${example.id}.ts`}
                  />
                  <Button
                    variant="outline"
                    onClick={() => setSelectedExample(null)}
                  >
                    Close
                  </Button>
                </div>
              )
            })()}
          </div>
        )}
      </div>
    </div>
  )
}
