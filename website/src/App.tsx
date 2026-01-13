import { useState } from 'react'

function App() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">ToastKeeper</h1>
          <nav className="flex gap-4">
            <a href="/docs" className="text-sm text-muted-foreground hover:text-foreground">
              Docs
            </a>
            <a href="/examples" className="text-sm text-muted-foreground hover:text-foreground">
              Examples
            </a>
            <a href="/playground" className="text-sm text-muted-foreground hover:text-foreground">
              Playground
            </a>
            <a href="https://github.com/ersinkoc/toastkeeper" className="text-sm text-muted-foreground hover:text-foreground">
              GitHub
            </a>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-5xl font-bold tracking-tight mb-4">
            Zero-Dependency Toast Notifications
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Lightweight, framework-agnostic toast notification library with promise support
            and custom renderers. Under 3KB with zero runtime dependencies.
          </p>
          <div className="flex gap-4 justify-center mb-12">
            <button className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold">
              Get Started
            </button>
            <button className="border border-input px-6 py-3 rounded-lg font-semibold">
              View on GitHub
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-16">
            <div className="p-6 border rounded-lg">
              <h3 className="font-semibold mb-2">🔔 All Types</h3>
              <p className="text-sm text-muted-foreground">
                Success, error, warning, info, loading, and custom toasts
              </p>
            </div>
            <div className="p-6 border rounded-lg">
              <h3 className="font-semibold mb-2">⏳ Promise Support</h3>
              <p className="text-sm text-muted-foreground">
                Auto loading → success/error flow for async operations
              </p>
            </div>
            <div className="p-6 border rounded-lg">
              <h3 className="font-semibold mb-2">📦 Zero Dependencies</h3>
              <p className="text-sm text-muted-foreground">
                No runtime dependencies, just pure JavaScript
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
