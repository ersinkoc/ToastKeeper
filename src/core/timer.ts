export interface Timer {
  id: string
  startTime: number
  endTime: number
  onExpire: () => void
  pausedAt?: number
  remaining?: number
}

export interface TimerManager {
  start(id: string, duration: number, onExpire: () => void): void
  pause(id: string): void
  resume(id: string): void
  clear(id: string): void
  clearAll(): void
  isActive(id: string): boolean
  getRemaining(id: string): number
}

/**
 * Create a timer manager for toast auto-dismiss
 */
export function createTimerManager(): TimerManager {
  const timers = new Map<string, Timer>()
  const intervals = new Map<string, number>()

  /**
   * Start a timer for a toast
   */
  function start(id: string, duration: number, onExpire: () => void): void {
    // Clear existing timer if any
    if (timers.has(id)) {
      clear(id)
    }

    // Don't start timer for duration 0 (persistent)
    if (duration === 0) {
      return
    }

    const now = Date.now()
    const startTime = now
    const endTime = now + duration

    const timer: Timer = {
      id,
      startTime,
      endTime,
      onExpire,
    }

    timers.set(id, timer)

    // Use setTimeout for the actual expiration
    const timeoutId = window.setTimeout(() => {
      if (timers.has(id)) {
        onExpire()
        clear(id)
      }
    }, duration)

    // Store the timeout ID
    intervals.set(id, timeoutId)
  }

  /**
   * Pause a timer
   */
  function pause(id: string): void {
    const timer = timers.get(id)
    if (!timer) {
      return
    }

    if (timer.pausedAt !== undefined) {
      return // Already paused
    }

    const now = Date.now()
    const remaining = Math.max(0, timer.endTime - now)

    // Clear the timeout
    const timeoutId = intervals.get(id)
    if (timeoutId) {
      clearTimeout(timeoutId)
      intervals.delete(id)
    }

    timer.pausedAt = now
    timer.remaining = remaining
  }

  /**
   * Resume a paused timer
   */
  function resume(id: string): void {
    const timer = timers.get(id)
    if (!timer) {
      return
    }

    if (timer.pausedAt === undefined) {
      return // Not paused
    }

    const now = Date.now()
    const pauseDuration = now - timer.pausedAt

    // Adjust start and end times
    timer.startTime += pauseDuration
    timer.endTime += pauseDuration
    timer.pausedAt = undefined

    // Resume with remaining time
    if (timer.remaining && timer.remaining > 0) {
      const timeoutId = window.setTimeout(() => {
        if (timers.has(id)) {
          timer.onExpire()
          clear(id)
        }
      }, timer.remaining)

      intervals.set(id, timeoutId)
      timer.remaining = undefined
    }
  }

  /**
   * Clear a specific timer
   */
  function clear(id: string): void {
    const timeoutId = intervals.get(id)
    if (timeoutId) {
      clearTimeout(timeoutId)
      intervals.delete(id)
    }

    timers.delete(id)
  }

  /**
   * Clear all timers
   */
  function clearAll(): void {
    intervals.forEach((timeoutId) => {
      clearTimeout(timeoutId)
    })
    intervals.clear()
    timers.clear()
  }

  /**
   * Check if a timer is active
   */
  function isActive(id: string): boolean {
    return timers.has(id)
  }

  /**
   * Get remaining time for a timer
   */
  function getRemaining(id: string): number {
    const timer = timers.get(id)
    if (!timer) {
      return 0
    }

    if (timer.pausedAt !== undefined) {
      return timer.remaining || 0
    }

    const now = Date.now()
    return Math.max(0, timer.endTime - now)
  }

  return {
    start,
    pause,
    resume,
    clear,
    clearAll,
    isActive,
    getRemaining,
  }
}

/**
 * Create a progress tracker for toast progress bars
 */
export interface ProgressTracker {
  update(id: string, toast: { duration: number; createdAt: number; pausedAt?: number }): number
  getProgress(id: string): number
  reset(id: string): void
  clear(id: string): void
}

export function createProgressTracker(): ProgressTracker {
  const progressMap = new Map<string, number>()

  /**
   * Update progress for a toast
   */
  function update(id: string, toast: { duration: number; createdAt: number; pausedAt?: number }): number {
    if (toast.duration === 0) {
      progressMap.set(id, 0)
      return 0
    }

    const now = Date.now()
    const elapsed = toast.pausedAt ? toast.pausedAt - toast.createdAt : now - toast.createdAt
    const progress = Math.min(100, Math.max(0, (elapsed / toast.duration) * 100))

    progressMap.set(id, progress)
    return progress
  }

  /**
   * Get current progress
   */
  function getProgress(id: string): number {
    return progressMap.get(id) || 0
  }

  /**
   * Reset progress
   */
  function reset(id: string): void {
    progressMap.set(id, 0)
  }

  /**
   * Clear progress tracking
   */
  function clear(id: string): void {
    progressMap.delete(id)
  }

  return {
    update,
    getProgress,
    reset,
    clear,
  }
}

/**
 * Debounce function for rapid updates
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: number | undefined

  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = undefined
      func(...args)
    }

    if (timeout !== undefined) {
      clearTimeout(timeout)
    }

    timeout = window.setTimeout(later, wait)
  }
}

/**
 * Throttle function for rate-limited updates
 */
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean

  return function executedFunction(...args: Parameters<T>) {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      window.setTimeout(() => (inThrottle = false), limit)
    }
  }
}
