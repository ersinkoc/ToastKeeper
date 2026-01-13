import { useState } from 'react'
import { CopyButton } from './CopyButton'

const PACKAGE_MANAGERS = [
  { name: 'npm', command: 'npm install @oxog/toastkeeper' },
  { name: 'yarn', command: 'yarn add @oxog/toastkeeper' },
  { name: 'pnpm', command: 'pnpm add @oxog/toastkeeper' },
  { name: 'bun', command: 'bun add @oxog/toastkeeper' },
]

export function InstallTabs() {
  const [activeTab, setActiveTab] = useState('npm')

  return (
    <div className="rounded-lg border bg-card">
      <div className="flex border-b">
        {PACKAGE_MANAGERS.map((pm) => (
          <button
            key={pm.name}
            onClick={() => setActiveTab(pm.name)}
            className={`px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground ${
              activeTab === pm.name ? 'bg-accent text-accent-foreground' : ''
            }`}
          >
            {pm.name}
          </button>
        ))}
      </div>
      <div className="flex items-center justify-between p-4">
        <code className="flex-1 text-sm font-mono">
          {PACKAGE_MANAGERS.find((pm) => pm.name === activeTab)?.command}
        </code>
        <CopyButton text={PACKAGE_MANAGERS.find((pm) => pm.name === activeTab)?.command || ''} />
      </div>
    </div>
  )
}
