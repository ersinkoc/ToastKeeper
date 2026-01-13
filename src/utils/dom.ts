/**
 * Create a new HTML element with optional className and attributes
 */
export function createElement<K extends keyof HTMLElementTagNameMap>(
  tagName: K,
  className?: string,
  attributes?: Record<string, string>
): HTMLElementTagNameMap[K] {
  const element = document.createElement(tagName)

  if (className) {
    element.className = className
  }

  if (attributes) {
    for (const [key, value] of Object.entries(attributes)) {
      element.setAttribute(key, value)
    }
  }

  return element
}

/**
 * Append a child element to a parent
 */
export function appendChild(parent: Element, child: Element): void {
  parent.appendChild(child)
}

/**
 * Remove a child element from a parent
 */
export function removeChild(parent: Element, child: Element): void {
  if (parent.contains(child)) {
    parent.removeChild(child)
  }
}

/**
 * Insert an element before another element
 */
export function insertBefore(parent: Element, newElement: Element, referenceElement: Element | null): void {
  parent.insertBefore(newElement, referenceElement)
}

/**
 * Replace a child element with a new element
 */
export function replaceChild(parent: Element, newChild: Element, oldChild: Element): void {
  parent.replaceChild(newChild, oldChild)
}

/**
 * Remove an element from the DOM
 */
export function removeElement(element: Element): void {
  if (element.parentNode) {
    element.parentNode.removeChild(element)
  }
}

/**
 * Add class(es) to an element
 */
export function addClass(element: Element, className: string | string[]): void {
  const classes = Array.isArray(className) ? className : [className]
  element.classList.add(...classes)
}

/**
 * Remove class(es) from an element
 */
export function removeClass(element: Element, className: string | string[]): void {
  const classes = Array.isArray(className) ? className : [className]
  element.classList.remove(...classes)
}

/**
 * Toggle a class on an element
 */
export function toggleClass(element: Element, className: string, force?: boolean): boolean {
  return element.classList.toggle(className, force)
}

/**
 * Check if an element has a class
 */
export function hasClass(element: Element, className: string): boolean {
  return element.classList.contains(className)
}

/**
 * Set multiple attributes on an element
 */
export function setAttributes(element: Element, attributes: Record<string, string | number | boolean>): void {
  for (const [key, value] of Object.entries(attributes)) {
    element.setAttribute(key, String(value))
  }
}

/**
 * Remove multiple attributes from an element
 */
export function removeAttributes(element: Element, attributes: string[]): void {
  attributes.forEach(attr => element.removeAttribute(attr))
}

/**
 * Check if an element is in the DOM
 */
export function isInDOM(element: Element): boolean {
  return document.body.contains(element)
}

/**
 * Find the first element matching a selector within a parent
 */
export function querySelector<T extends Element = Element>(parent: Document | Element, selector: string): T | null {
  return parent.querySelector(selector)
}

/**
 * Find all elements matching a selector within a parent
 */
export function querySelectorAll<T extends Element = Element>(parent: Document | Element, selector: string): T[] {
  return Array.from(parent.querySelectorAll(selector))
}

/**
 * Get or create a container element
 */
export function getOrCreateContainer(
  id: string,
  className?: string,
  attributes?: Record<string, string>
): HTMLElement {
  let container = document.getElementById(id)

  if (!container) {
    container = createElement('div', className, { id, ...attributes })
    document.body.appendChild(container)
  }

  return container
}

/**
 * Clean up all children of an element
 */
export function clearElement(element: Element): void {
  while (element.firstChild) {
    element.removeChild(element.firstChild)
  }
}

/**
 * Get element dimensions
 */
export interface Dimensions {
  width: number
  height: number
  top: number
  left: number
  bottom: number
  right: number
}

export function getDimensions(element: Element): Dimensions {
  const rect = element.getBoundingClientRect()
  return {
    width: rect.width,
    height: rect.height,
    top: rect.top,
    left: rect.left,
    bottom: rect.bottom,
    right: rect.right,
  }
}

/**
 * Check if an element is visible in the viewport
 */
export function isElementVisible(element: Element): boolean {
  const rect = element.getBoundingClientRect()
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  )
}

/**
 * Focus an element with error handling
 */
export function safeFocus(element: HTMLElement): void {
  try {
    element.focus()
  } catch {
    // Ignore focus errors
  }
}

/**
 * Blur (unfocus) an element with error handling
 */
export function safeBlur(element: HTMLElement): void {
  try {
    element.blur()
  } catch {
    // Ignore blur errors
  }
}
