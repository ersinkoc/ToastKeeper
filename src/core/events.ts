import type { ToasterEvent, ToasterEventMap } from '../types'

export interface EventHandler<T> {
  (data: T): void | Promise<void>
}

export interface EventSubscription {
  (): void
}

/**
 * Event emitter for toast lifecycle events
 */
export class EventEmitter<Events extends Record<string, any>> {
  private listeners = new Map<keyof Events, Set<EventHandler<Events[keyof Events]>>>()

  /**
   * Subscribe to an event
   */
  on<K extends keyof Events>(event: K, handler: EventHandler<Events[K]>): EventSubscription {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set())
    }

    this.listeners.get(event)!.add(handler)

    // Return unsubscribe function
    return () => {
      this.off(event, handler)
    }
  }

  /**
   * Subscribe to an event once (auto-unsubscribe after first emit)
   */
  once<K extends keyof Events>(event: K, handler: EventHandler<Events[K]>): EventSubscription {
    const subscription = this.on(event, (data) => {
      handler(data)
      subscription()
    })

    return subscription
  }

  /**
   * Unsubscribe from an event
   */
  off<K extends keyof Events>(event: K, handler: EventHandler<Events[K]>): void {
    const eventListeners = this.listeners.get(event)
    if (eventListeners) {
      eventListeners.delete(handler)

      // Clean up empty listener sets
      if (eventListeners.size === 0) {
        this.listeners.delete(event)
      }
    }
  }

  /**
   * Emit an event
   */
  emit<K extends keyof Events>(event: K, data: Events[K]): void {
    const eventListeners = this.listeners.get(event)
    if (!eventListeners) {
      return
    }

    // Create a copy to avoid issues with listeners being removed during iteration
    const handlers = Array.from(eventListeners)

    handlers.forEach((handler) => {
      try {
        handler(data)
      } catch (error) {
        // Log error but don't break other handlers
        console.error(`Error in event handler for "${String(event)}":`, error)
      }
    })
  }

  /**
   * Remove all listeners for a specific event
   */
  removeAllListeners(event?: keyof Events): void {
    if (event) {
      this.listeners.delete(event)
    } else {
      this.listeners.clear()
    }
  }

  /**
   * Get the count of listeners for an event
   */
  listenerCount(event: keyof Events): number {
    const eventListeners = this.listeners.get(event)
    return eventListeners ? eventListeners.size : 0
  }

  /**
   * Get all event names that have listeners
   */
  eventNames(): Array<keyof Events> {
    return Array.from(this.listeners.keys()) as Array<keyof Events>
  }

  /**
   * Check if there are any listeners for an event
   */
  hasListeners(event: keyof Events): boolean {
    return this.listenerCount(event) > 0
  }

  /**
   * Get all listeners for an event
   */
  getListeners<K extends keyof Events>(event: K): EventHandler<Events[K]>[] {
    const eventListeners = this.listeners.get(event)
    return eventListeners ? Array.from(eventListeners) : []
  }
}

/**
 * Create a typed event emitter
 */
export function createEventEmitter<Events extends Record<string, any>>(): EventEmitter<Events> {
  return new EventEmitter<Events>()
}

/**
 * Create a toaster event emitter with proper typing
 */
export function createToasterEventEmitter(): EventEmitter<ToasterEventMap> {
  return new EventEmitter<ToasterEventMap>()
}

/**
 * Event handler factory for common patterns
 */
export const EventHandlers = {
  /**
   * Wrap an async handler to catch and log errors
   */
  asyncSafe: <T>(handler: EventHandler<T>): EventHandler<T> => {
    return async (data: T) => {
      try {
        await handler(data)
      } catch (error) {
        console.error('Event handler error:', error)
      }
    }
  },

  /**
   * Create a handler that only fires once
   */
  once: <T>(handler: EventHandler<T>): EventHandler<T> => {
    let fired = false
    return (data: T) => {
      if (!fired) {
        fired = true
        handler(data)
      }
    }
  },

  /**
   * Create a handler that debounces rapid emissions
   */
  debounce: <T>(handler: EventHandler<T>, delay: number): EventHandler<T> => {
    let timeout: number | undefined

    return (data: T) => {
      if (timeout !== undefined) {
        clearTimeout(timeout)
      }

      timeout = window.setTimeout(() => {
        handler(data)
      }, delay)
    }
  },

  /**
   * Create a handler that throttles emissions
   */
  throttle: <T>(handler: EventHandler<T>, limit: number): EventHandler<T> => {
    let lastTime = 0
    let timeout: number | undefined

    return (data: T) => {
      const now = Date.now()
      const timeSinceLastCall = now - lastTime

      if (timeSinceLastCall >= limit) {
        lastTime = now
        handler(data)
      } else {
        if (timeout !== undefined) {
          clearTimeout(timeout)
        }

        timeout = window.setTimeout(() => {
          lastTime = Date.now()
          handler(data)
        }, limit - timeSinceLastCall)
      }
    }
  },

  /**
   * Create a conditional handler
   */
  when: <T>(condition: (data: T) => boolean, handler: EventHandler<T>): EventHandler<T> => {
    return (data: T) => {
      if (condition(data)) {
        handler(data)
      }
    }
  },

  /**
   * Create a handler that filters data
   */
  filter: <T, U extends T>(handler: EventHandler<U>, typeGuard: (data: T) => data is U): EventHandler<T> => {
    return (data: T) => {
      if (typeGuard(data)) {
        handler(data)
      }
    }
  },
}

/**
 * Event utility functions
 */
export const EventUtils = {
  /**
   * Wait for a specific event to fire
   */
  waitFor: <Events extends Record<string, any>, K extends keyof Events>(
    emitter: EventEmitter<Events>,
    event: K
  ): Promise<Events[K]> => {
    return new Promise((resolve) => {
      emitter.once(event, (data) => {
        resolve(data)
      })
    })
  },

  /**
   * Wait for multiple events
   */
  waitForAll: <Events extends Record<string, any>>(
    emitter: EventEmitter<Events>,
    events: Array<keyof Events>
  ): Promise<Record<keyof Events, any>> => {
    const promises = events.map((event) => EventUtils.waitFor(emitter, event))
    return Promise.all(promises).then((results) => {
      return events.reduce((acc, event, index) => {
        acc[event] = results[index]
        return acc
      }, {} as Record<keyof Events, any>)
    })
  },

  /**
   * Create an event middleware that transforms events
   */
  middleware: <Events extends Record<string, any>, T extends keyof Events>(
    emitter: EventEmitter<Events>,
    event: T,
    transform: (data: Events[T]) => Events[T]
  ): EventSubscription => {
    return emitter.on(event, (data) => {
      emitter.emit(event, transform(data))
    })
  },

  /**
   * Create an event logger
   */
  logger: <Events extends Record<string, any>>(
    emitter: EventEmitter<Events>,
    prefix?: string
  ): EventSubscription => {
    const subscriptions: EventSubscription[] = []

    emitter.eventNames().forEach((event) => {
      const subscription = emitter.on(event, (data) => {
        console.log(`[ToastKeeper${prefix ? ` ${prefix}` : ''}] Event "${String(event)}":`, data)
      })
      subscriptions.push(subscription)
    })

    return () => {
      subscriptions.forEach((sub) => sub())
    }
  },
}
