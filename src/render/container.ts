import type { ToastPosition, RequiredToasterConfig } from '../types'
import { getPositionStyles, getContainerClass } from '../utils/position'
import { createElement, appendChild, removeElement, hasClass, addClass, removeClass } from '../utils/dom'

export interface Container {
  element: HTMLElement
  position: ToastPosition
  toasts: Map<string, HTMLElement>
}

export interface ContainerManager {
  getContainer(position: ToastPosition): HTMLElement | null
  createContainer(position: ToastPosition, config: Required<ToasterConfig>): HTMLElement
  removeContainer(position: ToastPosition): void
  clearContainers(): void
  getAllContainers(): HTMLElement[]
  hasContainer(position: ToastPosition): boolean
}

/**
 * Create a container manager for toast containers
 */
export function createContainerManager(): ContainerManager {
  const containers = new Map<ToastPosition, HTMLElement>()

  /**
   * Get a container by position
   */
  function getContainer(position: ToastPosition): HTMLElement | null {
    return containers.get(position) || null
  }

  /**
   * Create a new container
   */
  function createContainer(position: ToastPosition, config: Required<ToasterConfig>): HTMLElement {
    // Remove existing container if any
    removeContainer(position)

    // Create container element
    const containerId = `toast-container-${position}`
    const className = getContainerClass(position)
    const styles = getPositionStyles(position, config.offset)

    const container = createElement('div', className, {
      id: containerId,
      role: config.role,
      'aria-live': config.ariaLive,
      'data-position': position,
    })

    // Apply styles
    Object.assign(container.style, {
      position: styles.position,
      pointerEvents: 'none',
      zIndex: '9999',
    })

    if (styles.top) container.style.top = styles.top
    if (styles.right) container.style.right = styles.right
    if (styles.bottom) container.style.bottom = styles.bottom
    if (styles.left) container.style.left = styles.left
    if (styles.transform) container.style.transform = styles.transform

    // Apply custom container class
    if (config.containerClassName) {
      container.className += ` ${config.containerClassName}`
    }

    // Apply custom container styles
    if (config.containerStyle) {
      Object.assign(container.style, config.containerStyle)
    }

    // Set expand attribute
    if (config.expand) {
      container.setAttribute('data-expand', 'true')
    }

    // Add to document
    appendChild(document.body, container)

    // Store container
    containers.set(position, container)

    return container
  }

  /**
   * Remove a container
   */
  function removeContainer(position: ToastPosition): void {
    const container = containers.get(position)
    if (container) {
      removeElement(container)
      containers.delete(position)
    }
  }

  /**
   * Clear all containers
   */
  function clearContainers(): void {
    containers.forEach((container) => {
      removeElement(container)
    })
    containers.clear()
  }

  /**
   * Get all containers
   */
  function getAllContainers(): HTMLElement[] {
    return Array.from(containers.values())
  }

  /**
   * Check if a container exists
   */
  function hasContainer(position: ToastPosition): boolean {
    return containers.has(position)
  }

  return {
    getContainer,
    createContainer,
    removeContainer,
    clearContainers,
    getAllContainers,
    hasContainer,
  }
}

/**
 * Add a toast to a container
 */
export function addToastToContainer(container: HTMLElement, toastElement: HTMLElement, config: Required<ToasterConfig>): void {
  // Add toast element to container
  appendChild(container, toastElement)

  // Add enter animation class
  const animationClass = `toast-enter-${toastElement.getAttribute('data-animation')}`
  addClass(toastElement, animationClass)

  // Force reflow
  toastElement.offsetHeight

  // Add active class
  addClass(toastElement, 'toast-enter-active')

  // Remove enter class after animation
  setTimeout(() => {
    removeClass(toastElement, animationClass)
    removeClass(toastElement, 'toast-enter-active')
  }, config.animationDuration)
}

/**
 * Remove a toast from a container
 */
export async function removeToastFromContainer(
  container: HTMLElement,
  toastElement: HTMLElement,
  animation: string
): Promise<void> {
  return new Promise((resolve) => {
    const exitClass = `toast-exit-${animation}`
    addClass(toastElement, exitClass)
    addClass(toastElement, 'toast-exit-active')

    const handleAnimationEnd = (event: AnimationEvent) => {
      if (event.target === toastElement) {
        toastElement.removeEventListener('animationend', handleAnimationEnd)
        removeElement(toastElement)
        resolve()
      }
    }

    toastElement.addEventListener('animationend', handleAnimationEnd)

    // Fallback in case animationend doesn't fire
    setTimeout(() => {
      if (document.body.contains(toastElement)) {
        removeElement(toastElement)
      }
      resolve()
    }, 500)
  })
}

/**
 * Update container position styles
 */
export function updateContainerPosition(container: HTMLElement, position: ToastPosition, config: Required<ToasterConfig>): void {
  const styles = getPositionStyles(position, config.offset)

  // Clear existing position styles
  container.style.top = ''
  container.style.right = ''
  container.style.bottom = ''
  container.style.left = ''
  container.style.transform = ''

  // Apply new styles
  Object.assign(container.style, styles)

  // Update data attribute
  container.setAttribute('data-position', position)

  // Update class name
  const newClassName = getContainerClass(position)
  container.className = newClassName
}

/**
 * Get container dimensions
 */
export function getContainerDimensions(container: HTMLElement): {
  width: number
  height: number
  top: number
  left: number
} {
  const rect = container.getBoundingClientRect()
  return {
    width: rect.width,
    height: rect.height,
    top: rect.top,
    left: rect.left,
  }
}

/**
 * Check if container is visible
 */
export function isContainerVisible(container: HTMLElement): boolean {
  const rect = container.getBoundingClientRect()
  const windowHeight = window.innerHeight || document.documentElement.clientHeight
  const windowWidth = window.innerWidth || document.documentElement.clientWidth

  return (
    rect.bottom >= 0 &&
    rect.right >= 0 &&
    rect.top <= windowHeight &&
    rect.left <= windowWidth
  )
}

/**
 * Get container z-index
 */
export function getContainerZIndex(container: HTMLElement): number {
  const zIndex = window.getComputedStyle(container).zIndex
  return parseInt(zIndex, 10) || 9999
}

/**
 * Set container z-index
 */
export function setContainerZIndex(container: HTMLElement, zIndex: number): void {
  container.style.zIndex = String(zIndex)
}

/**
 * Check if container is RTL
 */
export function isContainerRTL(container: HTMLElement): boolean {
  const direction = window.getComputedStyle(container).direction
  return direction === 'rtl'
}

/**
 * Toggle container expand state
 */
export function toggleContainerExpand(container: HTMLElement, expand: boolean): void {
  if (expand) {
    container.setAttribute('data-expand', 'true')
  } else {
    container.removeAttribute('data-expand')
  }
}

/**
 * Get toast count in container
 */
export function getToastCount(container: HTMLElement): number {
  return container.querySelectorAll('.toast').length
}

/**
 * Get visible toast count in container
 */
export function getVisibleToastCount(container: HTMLElement): number {
  const toasts = container.querySelectorAll('.toast')
  let count = 0

  toasts.forEach((toast) => {
    const style = window.getComputedStyle(toast)
    if (style.display !== 'none' && style.visibility !== 'hidden') {
      count++
    }
  })

  return count
}

/**
 * Clear all toasts from a container
 */
export function clearContainer(container: HTMLElement): void {
  const toasts = container.querySelectorAll('.toast')
  toasts.forEach((toast) => {
    removeElement(toast)
  })
}

/**
 * Scroll container into view if needed
 */
export function scrollContainerIntoView(container: HTMLElement): void {
  const rect = container.getBoundingClientRect()
  const isVisible = rect.top >= 0 && rect.bottom <= window.innerHeight

  if (!isVisible) {
    container.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }
}

/**
 * Update container accessibility attributes
 */
export function updateContainerAccessibility(container: HTMLElement, role: 'alert' | 'status', ariaLive: 'polite' | 'assertive'): void {
  container.setAttribute('role', role)
  container.setAttribute('aria-live', ariaLive)
}
