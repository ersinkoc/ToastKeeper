import {
  Zap,
  Layers,
  Palette,
  Code2,
  Shield,
  Gauge,
  Sparkles,
  Workflow
} from 'lucide-react'

const features = [
  {
    icon: Zap,
    title: 'Zero Dependencies',
    description: 'Pure JavaScript/TypeScript implementation with no runtime dependencies. Keep your bundle size minimal.',
  },
  {
    icon: Workflow,
    title: 'Promise Support',
    description: 'Built-in promise handling for async operations. Automatically shows loading, success, and error states.',
  },
  {
    icon: Palette,
    title: 'Custom Renderers',
    description: 'Fully customizable rendering with your own React components or plain HTML. Complete control over appearance.',
  },
  {
    icon: Gauge,
    title: 'Ultra Lightweight',
    description: 'Under 3KB gzipped. Perfect for performance-critical applications where every kilobyte matters.',
  },
  {
    icon: Code2,
    title: 'Framework Agnostic',
    description: 'Works with React, Vue, Angular, or vanilla JavaScript. Choose your preferred rendering approach.',
  },
  {
    icon: Shield,
    title: 'TypeScript First',
    description: 'Full TypeScript support with comprehensive type definitions. Perfect IntelliSense and type safety.',
  },
  {
    icon: Layers,
    title: 'Smart Queueing',
    description: 'Intelligent toast management with configurable stacking, queuing, and replacement behaviors.',
  },
  {
    icon: Sparkles,
    title: 'Beautiful by Default',
    description: 'Thoughtfully designed defaults with smooth animations. Looks great out of the box or fully customizable.',
  },
]

export function Features() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Everything you need for notifications
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Powerful features without the bloat. ToastKeeper gives you just what you need,
            nothing more.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-6xl">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="relative overflow-hidden rounded-xl border bg-background p-6 transition-colors hover:bg-muted/50"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mt-4 font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
