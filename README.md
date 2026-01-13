# ToastKeeper

<div align="center">
  <img src="website/public/logo.svg" alt="ToastKeeper" width="120" />
  <h3>Zero-dependency toast notifications for any framework</h3>
  <p>
    <a href="https://toastkeeper.oxog.dev">Documentation</a> •
    <a href="https://toastkeeper.oxog.dev/docs/getting-started">Getting Started</a> •
    <a href="https://toastkeeper.oxog.dev/examples">Examples</a>
  </p>
</div>

<div align="center">

[![npm version](https://img.shields.io/npm/v/@oxog/toastkeeper.svg)](https://www.npmjs.com/package/@oxog/toastkeeper)
[![bundle size](https://img.shields.io/bundlephobia/minzip/@oxog/toastkeeper)](https://bundlephobia.com/package/@oxog/toastkeeper)
[![license](https://img.shields.io/npm/l/@oxog/toastkeeper.svg)](LICENSE)

</div>

---

## Features

- 🔔 **All Types** - Success, error, warning, info, loading
- ⏳ **Promise** - Auto loading → success/error
- 📍 **6 Positions** - Any corner or center
- 🔘 **Actions** - Undo, confirm, custom buttons
- 📊 **Progress** - Visual countdown bar
- 📚 **Stacking** - Stack, queue, or replace
- ⏸️ **Pause** - On hover & focus loss
- 🎨 **Themes** - Light, dark, custom
- 🎭 **Headless** - Full control
- ⚛️ **React** - Hooks & components
- 📦 **Zero Dependencies**
- ⚡ **< 3KB** - Tiny bundle

## Installation

```bash
npm install @oxog/toastkeeper
```

## Quick Start

```typescript
import { createToaster } from '@oxog/toastkeeper'

const toaster = createToaster()

toaster.success('Saved!')
toaster.error('Failed')
toaster.promise(saveData(), {
  loading: 'Saving...',
  success: 'Done!',
  error: 'Error',
})
```

## React

```tsx
import { toast, Toaster } from '@oxog/toastkeeper/react'

function App() {
  return (
    <>
      <button onClick={() => toast.success('Hello!')}>
        Show Toast
      </button>
      <Toaster />
    </>
  )
}
```

## Documentation

Visit [toastkeeper.oxog.dev](https://toastkeeper.oxog.dev) for full documentation.

## License

MIT © [Ersin KOÇ](https://github.com/ersinkoc)
