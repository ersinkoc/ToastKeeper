import { Link } from 'react-router-dom'
import { InstallTabs } from '@/components/common/InstallTabs'
import { CodeBlock } from '@/components/code/CodeBlock'
import { Button } from '@/components/ui/button'
import { GITHUB_REPO } from '@/lib/constants'

const QUICK_START_CODE = `import { createToaster } from '@oxog/toastkeeper'

const toaster = createToaster()

toaster.success('File saved successfully!')
toaster.error('Something went wrong')

toaster.promise(saveData(), {
  loading: 'Saving data...',
  success: 'Data saved!',
  error: 'Failed to save data'
})`

export function Hero() {
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
      
      <div className="container relative mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border bg-background/80 px-4 py-1.5 text-sm backdrop-blur">
            <span className="text-primary font-semibold">@oxog</span>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground font-semibold">toastkeeper</span>
          </div>
          
          {/* Title */}
          <h1 className="mt-6 bg-gradient-to-b from-foreground to-foreground/60 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-6xl md:text-7xl">
            Zero-Dependency Toast Notifications
          </h1>
          
          {/* Description */}
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            Lightweight, framework-agnostic toast notification library with promise support
            and custom renderers. Under 3KB with zero runtime dependencies.
          </p>
          
          {/* Install */}
          <div className="mx-auto mt-8 max-w-xl">
            <InstallTabs />
          </div>
          
          {/* CTA Buttons */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <Link to="/docs">
              <Button size="lg" className="gap-2">
                Get Started
              </Button>
            </Link>
            <a
              href={`https://github.com/${GITHUB_REPO}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" size="lg" className="gap-2">
                View on GitHub
              </Button>
            </a>
          </div>
        </div>
        
        {/* Quick start code example */}
        <div className="mx-auto mt-16 max-w-3xl">
          <CodeBlock
            code={QUICK_START_CODE}
            language="typescript"
            filename="example.ts"
          />
        </div>
      </div>
    </section>
  )
}
