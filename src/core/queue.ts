import type { Toast, ToastPosition, StackBehavior, RequiredToasterConfig } from '../types'
import { getStackingAxis, getAnimationDirection } from '../utils/position'

export interface QueueState {
  active: Toast[]
  queued: Toast[]
  visible: Toast[]
}

export interface ToastQueue {
  add(toast: Toast): void
  remove(id: string): void
  update(id: string, toast: Toast): void
  clear(): void
  getAll(): Toast[]
  getVisible(): Toast[]
  getQueued(): Toast[]
  getById(id: string): Toast | undefined
  isVisible(id: string): boolean
  isQueued(id: string): boolean
  isEmpty(): boolean
  getState(): QueueState
  hasRoom(): boolean
  getNextInQueue(): Toast | undefined
  moveFromQueueToVisible(): void
}

/**
 * Create a toast queue manager
 */
export function createToastQueue(config: Required<ToasterConfig>): ToastQueue {
  const toasts = new Map<string, Toast>()
  const visible: Toast[] = []
  const queued: Toast[] = []

  /**
   * Add a toast to the queue
   */
  function add(toast: Toast): void {
    // Check if we need to replace existing toast
    if (config.stackBehavior === 'replace') {
      clear()
    }

    toasts.set(toast.id, toast)

    // Check if we have room for more visible toasts
    if (visible.length < config.maxVisible) {
      visible.push(toast)
    } else {
      queued.push(toast)
    }
  }

  /**
   * Remove a toast from the queue
   */
  function remove(id: string): void {
    // Remove from main map
    toasts.delete(id)

    // Remove from visible array
    const visibleIndex = visible.findIndex((t) => t.id === id)
    if (visibleIndex !== -1) {
      visible.splice(visibleIndex, 1)

      // Move next toast from queue to visible if available
      if (queued.length > 0) {
        const nextToast = queued.shift()
        if (nextToast) {
          visible.push(nextToast)
        }
      }
    } else {
      // Remove from queued array
      const queuedIndex = queued.findIndex((t) => t.id === id)
      if (queuedIndex !== -1) {
        queued.splice(queuedIndex, 1)
      }
    }
  }

  /**
   * Update a toast
   */
  function update(id: string, updatedToast: Toast): void {
    const existingToast = toasts.get(id)
    if (!existingToast) {
      return
    }

    toasts.set(id, updatedToast)

    // Update in visible array
    const visibleIndex = visible.findIndex((t) => t.id === id)
    if (visibleIndex !== -1) {
      visible[visibleIndex] = updatedToast
    }

    // Update in queued array
    const queuedIndex = queued.findIndex((t) => t.id === id)
    if (queuedIndex !== -1) {
      queued[queuedIndex] = updatedToast
    }
  }

  /**
   * Clear all toasts
   */
  function clear(): void {
    toasts.clear()
    visible.length = 0
    queued.length = 0
  }

  /**
   * Get all toasts
   */
  function getAll(): Toast[] {
    return Array.from(toasts.values())
  }

  /**
   * Get visible toasts
   */
  function getVisible(): Toast[] {
    return [...visible]
  }

  /**
   * Get queued toasts
   */
  function getQueued(): Toast[] {
    return [...queued]
  }

  /**
   * Get toast by ID
   */
  function getById(id: string): Toast | undefined {
    return toasts.get(id)
  }

  /**
   * Check if a toast is visible
   */
  function isVisible(id: string): boolean {
    return visible.some((t) => t.id === id)
  }

  /**
   * Check if a toast is queued
   */
  function isQueued(id: string): boolean {
    return queued.some((t) => t.id === id)
  }

  /**
   * Check if queue is empty
   */
  function isEmpty(): boolean {
    return toasts.size === 0
  }

  /**
   * Check if there's room for more visible toasts
   */
  function hasRoom(): boolean {
    return visible.length < config.maxVisible
  }

  /**
   * Get the next toast in queue
   */
  function getNextInQueue(): Toast | undefined {
    return queued.length > 0 ? queued[0] : undefined
  }

  /**
   * Move next toast from queue to visible
   */
  function moveFromQueueToVisible(): void {
    if (queued.length > 0 && visible.length < config.maxVisible) {
      const nextToast = queued.shift()
      if (nextToast) {
        visible.push(nextToast)
      }
    }
  }

  /**
   * Get current queue state
   */
  function getState(): QueueState {
    return {
      active: getAll(),
      visible: getVisible(),
      queued: getQueued(),
    }
  }

  return {
    add,
    remove,
    update,
    clear,
    getAll,
    getVisible,
    getQueued,
    getById,
    isVisible,
    isQueued,
    isEmpty,
    hasRoom,
    getNextInQueue,
    moveFromQueueToVisible,
    getState,
  }
}

/**
 * Filter toasts by position
 */
export function filterByPosition(toasts: Toast[], position: ToastPosition): Toast[] {
  return toasts.filter((toast) => toast.position === position)
}

/**
 * Sort toasts by creation time (oldest first)
 */
export function sortByCreationTime(toasts: Toast[]): Toast[] {
  return [...toasts].sort((a, b) => a.createdAt - b.createdAt)
}

/**
 * Sort toasts by creation time (newest first)
 */
export function sortByCreationTimeDesc(toasts: Toast[]): Toast[] {
  return [...toasts].sort((a, b) => b.createdAt - a.createdAt)
}

/**
 * Get the gap offset for a toast based on its position in the stack
 */
export function getToastGapOffset(toast: Toast, index: number, config: Required<ToasterConfig>): string {
  const gap = config.gap * index
  const axis = getStackingAxis(toast.position)

  if (axis === 'vertical') {
    return `${gap}px`
  }

  // For horizontal stacking (future feature)
  return `${gap}px`
}

/**
 * Calculate the number of visible toasts for a position
 */
export function getVisibleCountForPosition(toasts: Toast[], position: ToastPosition): number {
  const positionToasts = filterByPosition(toasts, position)
  return positionToasts.length
}

/**
 * Check if a toast can be shown based on queue behavior
 */
export function canShowToast(toast: Toast, queue: ToastQueue, config: Required<ToasterConfig>): boolean {
  switch (config.stackBehavior) {
    case 'replace':
      return queue.isEmpty()

    case 'queue':
      return queue.getVisible().length === 0

    case 'stack':
    default:
      return queue.getVisible().length < config.maxVisible
  }
}

/**
 * Get the maximum number of toasts that can be visible
 */
export function getMaxVisible(config: Required<ToasterConfig>): number {
  return config.maxVisible
}

/**
 * Get the queue position of a toast
 */
export function getQueuePosition(id: string, queued: Toast[]): number {
  const index = queued.findIndex((t) => t.id === id)
  return index === -1 ? 0 : index + 1
}

/**
 * Calculate remaining queue slots
 */
export function getRemainingQueueSlots(queue: ToastQueue, config: Required<ToasterConfig>): number {
  return Math.max(0, config.maxVisible - queue.getVisible().length)
}

/**
 * Get the estimated wait time for a queued toast
 */
export function getEstimatedWaitTime(id: string, queue: ToastQueue, averageDuration: number = 4000): number {
  const queued = queue.getQueued()
  const position = queue.getById(id)?.position

  if (!position) {
    return 0
  }

  const positionQueued = queued.filter((t) => t.position === position)
  const index = positionQueued.findIndex((t) => t.id === id)

  if (index === -1) {
    return 0
  }

  return index * averageDuration
}

/**
 * Validate queue configuration
 */
export function validateQueueConfig(config: Required<ToasterConfig>): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  if (config.maxVisible < 1) {
    errors.push('maxVisible must be at least 1')
  }

  if (config.gap < 0) {
    errors.push('gap must be non-negative')
  }

  const validBehaviors: StackBehavior[] = ['stack', 'queue', 'replace']
  if (!validBehaviors.includes(config.stackBehavior)) {
    errors.push('stackBehavior must be one of: stack, queue, replace')
  }

  return {
    valid: errors.length === 0,
    errors,
  }
}

/**
 * Merge multiple queues into a single array
 */
export function mergeQueues(...queues: ToastQueue[]): Toast[] {
  const allToasts: Toast[] = []
  queues.forEach((queue) => {
    allToasts.push(...queue.getAll())
  })
  return allToasts
}

/**
 * Split queue by position
 */
export function splitByPosition(queue: ToastQueue): Record<ToastPosition, Toast[]> {
  const result = {
    'top-left': [] as Toast[],
    'top-center': [] as Toast[],
    'top-right': [] as Toast[],
    'bottom-left': [] as Toast[],
    'bottom-center': [] as Toast[],
    'bottom-right': [] as Toast[],
  }

  queue.getAll().forEach((toast) => {
    result[toast.position].push(toast)
  })

  return result
}
