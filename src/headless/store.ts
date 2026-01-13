import type { Toast } from '../types'

export interface StoreState {
  toasts: Toast[]
}

export interface StoreSubscriber {
  (state: StoreState): void
}

export interface HeadlessStore {
  getState(): StoreState
  subscribe(subscriber: StoreSubscriber): () => void
  notify(): void
  setToasts(toasts: Toast[]): void
  getToasts(): Toast[]
  addToast(toast: Toast): void
  updateToast(id: string, toast: Toast): void
  removeToast(id: string): void
  clear(): void
  subscribeOnce(subscriber: StoreSubscriber): () => void
}

/**
 * Create a reactive store for headless toaster
 */
export function createHeadlessStore(): HeadlessStore {
  let state: StoreState = {
    toasts: [],
  }

  const subscribers = new Set<StoreSubscriber>()

  /**
   * Get current state
   */
  function getState(): StoreState {
    return { ...state, toasts: [...state.toasts] }
  }

  /**
   * Subscribe to state changes
   */
  function subscribe(subscriber: StoreSubscriber): () => void {
    subscribers.add(subscriber)

    // Immediately call with current state
    subscriber(getState())

    // Return unsubscribe function
    return () => {
      subscribers.delete(subscriber)
    }
  }

  /**
   * Subscribe once (auto-unsubscribe after first call)
   */
  function subscribeOnce(subscriber: StoreSubscriber): () => void {
    const unsubscribe = subscribe((state) => {
      subscriber(state)
      unsubscribe()
    })
    return unsubscribe
  }

  /**
   * Notify all subscribers
   */
  function notify(): void {
    const currentState = getState()
    subscribers.forEach((subscriber) => {
      try {
        subscriber(currentState)
      } catch (error) {
        console.error('Error in store subscriber:', error)
      }
    })
  }

  /**
   * Set toasts (replace all)
   */
  function setToasts(toasts: Toast[]): void {
    state = {
      toasts: [...toasts],
    }
    notify()
  }

  /**
   * Get all toasts
   */
  function getToasts(): Toast[] {
    return [...state.toasts]
  }

  /**
   * Add a toast
   */
  function addToast(toast: Toast): void {
    state = {
      toasts: [...state.toasts, toast],
    }
    notify()
  }

  /**
   * Update a toast
   */
  function updateToast(id: string, updatedToast: Toast): void {
    const index = state.toasts.findIndex((t) => t.id === id)
    if (index === -1) {
      return
    }

    const newToasts = [...state.toasts]
    newToasts[index] = updatedToast

    state = {
      toasts: newToasts,
    }
    notify()
  }

  /**
   * Remove a toast
   */
  function removeToast(id: string): void {
    const newToasts = state.toasts.filter((t) => t.id !== id)

    if (newToasts.length === state.toasts.length) {
      return // Toast not found
    }

    state = {
      toasts: newToasts,
    }
    notify()
  }

  /**
   * Clear all toasts
   */
  function clear(): void {
    state = {
      toasts: [],
    }
    notify()
  }

  return {
    getState,
    subscribe,
    subscribeOnce,
    notify,
    setToasts,
    getToasts,
    addToast,
    updateToast,
    removeToast,
    clear,
  }
}

/**
 * Create a derived store that computes values
 */
export function createDerivedStore<T>(
  sourceStore: HeadlessStore,
  derive: (state: StoreState) => T
): {
  getValue(): T
  subscribe: (subscriber: (value: T) => void) => () => void
} {
  let currentValue = derive(sourceStore.getState())

  const unsubscribeSource = sourceStore.subscribe((state) => {
    currentValue = derive(state)
    subscribers.forEach((subscriber) => {
      subscriber(currentValue)
    })
  })

  const subscribers = new Set<(value: T) => void>()

  function subscribe(subscriber: (value: T) => void): () => void {
    subscribers.add(subscriber)

    // Immediately call with current value
    subscriber(currentValue)

    // Return unsubscribe function
    return () => {
      subscribers.delete(subscriber)
    }
  }

  function getValue(): T {
    return currentValue
  }

  return {
    getValue,
    subscribe,
  }
}

/**
 * Create a filtered store
 */
export function createFilteredStore(
  sourceStore: HeadlessStore,
  filter: (toast: Toast) => boolean
): HeadlessStore {
  const filteredStore = createHeadlessStore()

  sourceStore.subscribe((state) => {
    const filteredToasts = state.toasts.filter(filter)
    filteredStore.setToasts(filteredToasts)
  })

  return filteredStore
}

/**
 * Create a store selector
 */
export function createStoreSelector<T>(
  store: HeadlessStore,
  selector: (state: StoreState) => T
): {
  getValue(): T
  subscribe(subscriber: (value: T) => void): () => void
} {
  let currentValue = selector(store.getState())

  const unsubscribe = store.subscribe((state) => {
    currentValue = selector(state)
    subscribers.forEach((subscriber) => {
      subscriber(currentValue)
    })
  })

  const subscribers = new Set<(value: T) => void>()

  function subscribe(subscriber: (value: T) => void): () => void {
    subscribers.add(subscriber)
    subscriber(currentValue)

    return () => {
      subscribers.delete(subscriber)
    }
  }

  function getValue(): T {
    return currentValue
  }

  return {
    getValue,
    subscribe,
  }
}

/**
 * Combine multiple stores
 */
export function combineStores<T extends Record<string, HeadlessStore>>(
  stores: T
): {
  getValue(): { [K in keyof T]: ReturnType<T[K]['getState']> }
  subscribe(subscriber: (value: { [K in keyof T]: ReturnType<T[K]['getState']> }) => void): () => void
} {
  const keys = Object.keys(stores) as Array<keyof T>

  let currentValue = keys.reduce((acc, key) => {
    acc[key] = stores[key].getState()
    return acc
  }, {} as { [K in keyof T]: ReturnType<T[K]['getState']> })

  const unsubscribers = keys.map((key) =>
    stores[key].subscribe((state) => {
      currentValue = { ...currentValue, [key]: state }
      subscribers.forEach((subscriber) => {
        subscriber(currentValue)
      })
    })
  )

  const subscribers = new Set<(value: { [K in keyof T]: ReturnType<T[K]['getState']> }) => void>()

  function subscribe(subscriber: (value: { [K in keyof T]: ReturnType<T[K]['getState']> }) => void): () => void {
    subscribers.add(subscriber)
    subscriber(currentValue)

    return () => {
      subscribers.delete(subscriber)
      if (subscribers.size === 0) {
        unsubscribers.forEach((unsub) => unsub())
      }
    }
  }

  function getValue(): { [K in keyof T]: ReturnType<T[K]['getState']> } {
    return currentValue
  }

  return {
    getValue,
    subscribe,
  }
}

/**
 * Create a memoized selector
 */
export function memoizeSelector<T extends any[], R>(
  selector: (...args: T) => R
): (...args: T) => R {
  let lastArgs: T | null = null
  let lastResult: R | null = null

  return (...args: T): R => {
    // Check if arguments changed
    if (
      lastArgs === null ||
      args.length !== lastArgs.length ||
      !args.every((arg, index) => arg === lastArgs![index])
    ) {
      lastArgs = args
      lastResult = selector(...args)
    }

    return lastResult as R
  }
}

/**
 * Create a store middleware
 */
export function createStoreMiddleware<State>(
  store: HeadlessStore,
  middleware: (action: string, state: State, next: () => void) => void
): () => void {
  return store.subscribe((state) => {
    // This is a simplified middleware - in a real implementation,
    // you'd have actions and a more sophisticated middleware system
    middleware('update', state as unknown as State, () => {})
  })
}

/**
 * Create a time-based store (for testing)
 */
export function createTimeBasedStore(
  initialDelay: number = 0
): {
  store: HeadlessStore
  advanceTime: (ms: number) => void
  getTime: () => number
} {
  let currentTime = 0
  const timers = new Map<number, () => void>()
  let timerId = 0

  const store = createHeadlessStore()

  function advanceTime(ms: number): void {
    currentTime += ms

    // Trigger timers that should fire
    timers.forEach((callback, id) => {
      if (id <= currentTime) {
        callback()
        timers.delete(id)
      }
    })
  }

  function setTimeout(callback: () => void, delay: number): number {
    const fireAt = currentTime + delay
    timers.set(fireAt, callback)
    return fireAt
  }

  function getTime(): number {
    return currentTime
  }

  // Expose setTimeout for use in tests
  ;(global as any).setTimeout = setTimeout

  return {
    store,
    advanceTime,
    getTime,
  }
}
