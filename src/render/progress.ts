import type { Toast } from '../types'
import { createProgressTracker } from '../core/timer'

export interface ProgressBar {
  element: HTMLElement
  update(progress: number): void
  setDuration(duration: number): void
  reset(): void
  destroy(): void
}

export interface ProgressManager {
  create(toast: Toast): ProgressBar
  update(id: string, progress: number): void
  remove(id: string): void
  clear(): void
}

/**
 * Create a progress bar manager
 */
export function createProgressManager(): ProgressManager {
  const progressBars = new Map<string, ProgressBar>()
  const tracker = createProgressTracker()

  /**
   * Create a new progress bar
   */
  function create(toast: Toast): ProgressBar {
    const element = createProgressElement(toast)
    const progressBar: ProgressBar = {
      element,
      update: (progress: number) => updateProgress(element, progress),
      setDuration: (duration: number) => setProgressDuration(element, duration),
      reset: () => resetProgress(element),
      destroy: () => destroyProgress(element),
    }

    progressBars.set(toast.id, progressBar)

    return progressBar
  }

  /**
   * Update progress bar
   */
  function update(id: string, progress: number): void {
    const progressBar = progressBars.get(id)
    if (progressBar) {
      progressBar.update(progress)
    }
  }

  /**
   * Remove progress bar
   */
  function remove(id: string): void {
    const progressBar = progressBars.get(id)
    if (progressBar) {
      progressBar.destroy()
      progressBars.delete(id)
    }
    tracker.clear(id)
  }

  /**
   * Clear all progress bars
   */
  function clear(): void {
    progressBars.forEach((progressBar) => {
      progressBar.destroy()
    })
    progressBars.clear()
  }

  return {
    create,
    update,
    remove,
    clear,
  }
}

/**
 * Create progress bar element
 */
function createProgressElement(toast: Toast): HTMLElement {
  const element = document.createElement('div')
  element.className = 'toast-progress'
  element.setAttribute('role', 'progressbar')
  element.setAttribute('aria-valuenow', '100')
  element.setAttribute('aria-valuemin', '0')
  element.setAttribute('aria-valuemax', '100')

  // Set initial width
  element.style.width = '100%'

  // Set animation duration
  if (toast.duration > 0) {
    setProgressDuration(element, toast.duration)
  }

  return element
}

/**
 * Update progress bar width and aria values
 */
function updateProgress(element: HTMLElement, progress: number): void {
  const clampedProgress = Math.max(0, Math.min(100, progress))
  element.style.width = `${clampedProgress}%`
  element.setAttribute('aria-valuenow', String(Math.round(clampedProgress)))
}

/**
 * Set progress bar animation duration
 */
function setProgressDuration(element: HTMLElement, duration: number): void {
  element.style.setProperty('--duration', `${duration}ms`)
  element.style.animationDuration = `${duration}ms`
}

/**
 * Reset progress bar to 100%
 */
function resetProgress(element: HTMLElement): void {
  updateProgress(element, 100)
}

/**
 * Destroy progress bar
 */
function destroyProgress(element: HTMLElement): void {
  element.remove()
}

/**
 * Calculate progress based on time elapsed
 */
export function calculateProgress(toast: Toast, now: number = Date.now()): number {
  if (toast.duration === 0) {
    return 0
  }

  if (toast.pausedAt !== undefined) {
    // If paused, use remaining time
    const elapsedBeforePause = toast.pausedAt - toast.createdAt
    return ((toast.duration - toast.remaining) / toast.duration) * 100
  }

  const elapsed = now - toast.createdAt
  const remaining = Math.max(0, toast.duration - elapsed)
  const progress = ((toast.duration - remaining) / toast.duration) * 100

  return Math.min(100, Math.max(0, progress))
}

/**
 * Create an animated progress bar
 */
export function createAnimatedProgressBar(toast: Toast): HTMLElement {
  const element = createProgressElement(toast)

  // Add animation class
  if (toast.duration > 0) {
    element.classList.add('toast-progress-animated')
    setProgressDuration(element, toast.duration)
  }

  return element
}

/**
 * Update progress with easing
 */
export function updateProgressWithEasing(
  element: HTMLElement,
  currentProgress: number,
  targetProgress: number,
  duration: number,
  easing: (t: number) => number = easeOutCubic
): number {
  const startTime = Date.now()
  const startProgress = currentProgress

  function animate() {
    const elapsed = Date.now() - startTime
    const progress = Math.min(1, elapsed / duration)
    const easedProgress = easing(progress)
    const newProgress = startProgress + (targetProgress - startProgress) * easedProgress

    updateProgress(element, newProgress)

    if (progress < 1) {
      requestAnimationFrame(animate)
    }
  }

  animate()
  return targetProgress
}

/**
 * Easing functions
 */
function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3)
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

function easeOutQuart(t: number): number {
  return 1 - Math.pow(1 - t, 4)
}

/**
 * Animate progress bar to completion
 */
export async function animateProgressToCompletion(
  element: HTMLElement,
  duration: number,
  easing: (t: number) => number = easeOutCubic
): Promise<void> {
  return new Promise((resolve) => {
    updateProgressWithEasing(element, 100, 0, duration, easing)
    setTimeout(resolve, duration)
  })
}

/**
 * Create indeterminate progress bar
 */
export function createIndeterminateProgressBar(): HTMLElement {
  const element = document.createElement('div')
  element.className = 'toast-progress toast-progress-indeterminate'
  element.setAttribute('role', 'progressbar')
  element.setAttribute('aria-valuetext', 'Loading...')

  return element
}

/**
 * Set progress bar color
 */
export function setProgressColor(element: HTMLElement, color: string): void {
  element.style.setProperty('--progress-color', color)
  element.style.backgroundColor = color
}

/**
 * Set progress bar height
 */
export function setProgressHeight(element: HTMLElement, height: number): void {
  element.style.height = `${height}px`
}

/**
 * Create stacked progress bar (for multiple operations)
 */
export function createStackedProgressBar(): HTMLElement {
  const element = document.createElement('div')
  element.className = 'toast-progress-stacked'

  return element
}

/**
 * Add segment to stacked progress bar
 */
export function addProgressSegment(
  stackedBar: HTMLElement,
  progress: number,
  color: string,
  label?: string
): HTMLElement {
  const segment = document.createElement('div')
  segment.className = 'toast-progress-segment'
  segment.style.width = `${progress}%`
  segment.style.backgroundColor = color

  if (label) {
    segment.setAttribute('aria-label', label)
  }

  stackedBar.appendChild(segment)
  return segment
}

/**
 * Update progress segment
 */
export function updateProgressSegment(segment: HTMLElement, progress: number): void {
  segment.style.width = `${progress}%`
}

/**
 * Remove progress segment
 */
export function removeProgressSegment(stackedBar: HTMLElement, segment: HTMLElement): void {
  stackedBar.removeChild(segment)
}

/**
 * Check if progress bar is complete
 */
export function isProgressComplete(element: HTMLElement): boolean {
  const currentProgress = parseFloat(element.getAttribute('aria-valuenow') || '0')
  return currentProgress <= 0
}

/**
 * Get progress from element
 */
export function getProgress(element: HTMLElement): number {
  return parseFloat(element.getAttribute('aria-valuenow') || '0')
}

/**
 * Create pulse effect for loading state
 */
export function createPulseEffect(element: HTMLElement): void {
  element.style.animation = 'pulse 1.5s ease-in-out infinite'
}

/**
 * Remove pulse effect
 */
export function removePulseEffect(element: HTMLElement): void {
  element.style.animation = ''
}

/**
 * Create shimmer effect for loading state
 */
export function createShimmerEffect(element: HTMLElement): void {
  const shimmer = document.createElement('div')
  shimmer.className = 'toast-progress-shimmer'
  shimmer.style.position = 'absolute'
  shimmer.style.top = '0'
  shimmer.style.left = '0'
  shimmer.style.right = '0'
  shimmer.style.bottom = '0'
  shimmer.style.background = 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)'
  shimmer.style.animation = 'shimmer 1.5s infinite'
  shimmer.style.pointerEvents = 'none'

  element.appendChild(shimmer)
}

/**
 * Remove shimmer effect
 */
export function removeShimmerEffect(element: HTMLElement): void {
  const shimmer = element.querySelector('.toast-progress-shimmer')
  if (shimmer) {
    shimmer.remove()
  }
}
