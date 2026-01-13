import { GitHubStar } from '@/components/common/GitHubStar'

const stats = [
  {
    label: 'Bundle Size',
    value: '< 3KB',
    description: 'Gzipped and minified',
  },
  {
    label: 'Dependencies',
    value: '0',
    description: 'Zero runtime deps',
  },
  {
    label: 'TypeScript',
    value: '100%',
    description: 'Full type coverage',
  },
  {
    label: 'Browser Support',
    value: 'ES2019+',
    description: 'Modern browsers',
  },
]

export function Stats() {
  return (
    <section className="border-y bg-muted/30 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold tracking-tight sm:text-4xl">
                  {stat.value}
                </div>
                <div className="mt-2 font-semibold">{stat.label}</div>
                <div className="mt-1 text-sm text-muted-foreground">
                  {stat.description}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex items-center justify-center gap-8">
            <GitHubStar />
          </div>
        </div>
      </div>
    </section>
  )
}
