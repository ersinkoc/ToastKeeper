import type { ToastPosition, Animation } from '../types'
import { getAnimationDirection } from '../utils/position'

export interface AnimationController {
  enter(element: HTMLElement, animation: Animation, position: ToastPosition): Promise<void>
  exit(element: HTMLElement, animation: Animation, position: ToastPosition): Promise<void>
}

/**
 * Create an animation controller
 */
export function createAnimationController(duration: number = 300): AnimationController {
  /**
   * Handle enter animation
   */
  async function enter(element: HTMLElement, animation: Animation, position: ToastPosition): Promise<void> {
    if (animation === 'none') {
      return
    }

    const direction = getAnimationDirection(position)
    const enterClass = `toast-enter-${animation}-${direction}`

    // Add enter class
    element.classList.add(enterClass)

    // Force reflow
    element.offsetHeight

    // Add active class
    element.classList.add('toast-enter-active')

    // Wait for animation to complete
    await waitForAnimation(element, duration)

    // Cleanup
    element.classList.remove(enterClass)
    element.classList.remove('toast-enter-active')
  }

  /**
   * Handle exit animation
   */
  async function exit(element: HTMLElement, animation: Animation, position: ToastPosition): Promise<void> {
    if (animation === 'none') {
      element.remove()
      return
    }

    const direction = getAnimationDirection(position)
    const exitClass = `toast-exit-${animation}-${direction}`

    // Add exit class
    element.classList.add(exitClass)
    element.classList.add('toast-exit-active')

    // Wait for animation to complete
    await waitForAnimation(element, duration)

    // Remove element
    element.remove()
  }

  return {
    enter,
    exit,
  }
}

/**
 * Wait for CSS animation to complete
 */
function waitForAnimation(element: HTMLElement, timeout: number = 300): Promise<void> {
  return new Promise((resolve) => {
    let timeoutId: number

    const handleAnimationEnd = (event: AnimationEvent) => {
      if (event.target === element) {
        clearTimeout(timeoutId)
        element.removeEventListener('animationend', handleAnimationEnd)
        resolve()
      }
    }

    element.addEventListener('animationend', handleAnimationEnd)

    // Fallback timeout
    timeoutId = window.setTimeout(() => {
      element.removeEventListener('animationend', handleAnimationEnd)
      resolve()
    }, timeout)
  })
}

/**
 * Get animation class for enter animation
 */
export function getEnterAnimationClass(animation: Animation, position: ToastPosition): string {
  const direction = getAnimationDirection(position)
  return `toast-enter-${animation}-${direction}`
}

/**
 * Get animation class for exit animation
 */
export function getExitAnimationClass(animation: Animation, position: ToastPosition): string {
  const direction = getAnimationDirection(position)
  return `toast-exit-${animation}-${direction}`
}

/**
 * Validate animation type
 */
export function isValidAnimation(animation: string): animation is Animation {
  const validAnimations: Animation[] = ['slide', 'fade', 'pop', 'none']
  return validAnimations.includes(animation as Animation)
}

/**
 * Get default animation based on position
 */
export function getDefaultAnimation(position: ToastPosition): Animation {
  // Slide is default for all positions
  return 'slide'
}

/**
 * Stagger animation for multiple toasts
 */
export function applyStaggerAnimation(toasts: HTMLElement[], delay: number = 50): void {
  toasts.forEach((toast, index) => {
    toast.style.animationDelay = `${index * delay}ms`
  })
}

/**
 * Apply custom CSS animation
 */
export function applyCustomAnimation(
  element: HTMLElement,
  animationName: string,
  duration: number,
  fillMode: 'forwards' | 'backwards' | 'both' | 'none' = 'forwards'
): void {
  element.style.animation = `${animationName} ${duration}ms ${fillMode}`
}

/**
 * Remove custom animation
 */
export function removeCustomAnimation(element: HTMLElement): void {
  element.style.animation = ''
}

/**
 * Check if animations are reduced
 */
export function shouldReduceMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Pause animations on element
 */
export function pauseAnimations(element: HTMLElement): void {
  element.style.animationPlayState = 'paused'
}

/**
 * Resume animations on element
 */
export function resumeAnimations(element: HTMLElement): void {
  element.style.animationPlayState = 'running'
}

/**
 * Get animation duration from CSS custom property
 */
export function getAnimationDuration(element: HTMLElement, fallback: number = 300): number {
  const style = window.getComputedStyle(element)
  const animationDuration = style.getPropertyValue('animation-duration')

  if (animationDuration) {
    const match = animationDuration.match(/(\d+(?:\.\d+)?)ms/)
    if (match) {
      return parseFloat(match[1])
    }
  }

  return fallback
}

/**
 * Create a sequence of animations
 */
export async function animateSequence(
  element: HTMLElement,
  animations: Array<{ name: string; duration: number; delay?: number }>
): Promise<void> {
  for (const anim of animations) {
    applyCustomAnimation(element, anim.name, anim.duration)

    if (anim.delay) {
      await wait(anim.delay)
    }

    await waitForAnimation(element, anim.duration)
  }
}

/**
 * Chain animations (one after another)
 */
export async function animateChain(
  elements: HTMLElement[],
  animationName: string,
  duration: number,
  delay: number = 50
): Promise<void> {
  for (let i = 0; i < elements.length; i++) {
    const element = elements[i]
    applyCustomAnimation(element, animationName, duration)
    await wait(delay)
  }

  // Wait for last animation
  await waitForAnimation(elements[elements.length - 1], duration)
}

/**
 * Parallel animations
 */
export async function animateParallel(
  elements: HTMLElement[],
  animationName: string,
  duration: number
): Promise<void> {
  elements.forEach((element) => {
    applyCustomAnimation(element, animationName, duration)
  })

  // Wait for all animations
  await Promise.all(elements.map((element) => waitForAnimation(element, duration)))
}

/**
 * Utility function to wait
 */
function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/**
 * Easing functions for custom animations
 */
export const Easing = {
  linear: 'linear',
  ease: 'ease',
  easeIn: 'ease-in',
  easeOut: 'ease-out',
  easeInOut: 'ease-in-out',
  cubicBezier: (x1: number, y1: number, x2: number, y2: number): string =>
    `cubic-bezier(${x1}, ${y1}, ${x2}, ${y2})`,
}

/**
 * Keyframe animation factory
 */
export function createKeyframes(name: string, keyframes: Keyframe[]): void {
  const styleSheet = document.createElement('style')
  styleSheet.textContent = `
    @keyframes ${name} {
      ${keyframes.map((frame) => {
        const offset = typeof frame.offset === 'number' ? `${frame.offset * 100}%` : frame.offset
        const styles = Object.entries(frame)
          .filter(([key]) => key !== 'offset')
          .map(([key, value]) => `${key}: ${value};`)
          .join(' ')
        return `${offset} { ${styles} }`
      }).join('\n')}
    }
  `
  document.head.appendChild(styleSheet)
}

/**
 * Animate CSS properties
 */
export function animateCSSProperties(
  element: HTMLElement,
  properties: Record<string, string>,
  duration: number,
  easing: string = Easing.ease
): Promise<void> {
  return new Promise((resolve) => {
    // Store current values
    const currentValues: Record<string, string> = {}
    Object.keys(properties).forEach((prop) => {
      currentValues[prop] = element.style.getPropertyValue(prop)
    })

    // Apply new values
    Object.entries(properties).forEach(([prop, value]) => {
      element.style.setProperty(prop, value)
    })

    // Wait for transition
    const timeout = window.setTimeout(() => {
      resolve()
    }, duration)

    // Handle early cleanup
    element.addEventListener('transitionend', () => {
      window.clearTimeout(timeout)
      resolve()
    }, { once: true })
  })
}
