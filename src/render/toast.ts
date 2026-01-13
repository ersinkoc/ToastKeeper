import type { Toast, ToastAction, ToastRenderer, RequiredToasterConfig } from '../types'
import { getToastMessage, getToastActions } from '../core/toast'
import {
  createElement,
  addClass,
  removeClass,
  hasClass,
  setAttributes,
  safeFocus,
  safeBlur,
} from '../utils/dom'
import { getAnimationDirection } from '../utils/position'

export interface RenderedToast {
  element: HTMLElement
  contentElement: HTMLElement
  actionsElement: HTMLElement | null
  progressElement: HTMLElement | null
}

/**
 * Create a toast renderer
 */
export function createToastRenderer(config: Required<ToasterConfig>) {
  /**
   * Render a toast to DOM
   */
  function render(toast: Toast): RenderedToast {
    // Create toast element
    const element = createToastElement(toast, config)

    // Render content
    const contentElement = renderContent(toast, config)
    element.appendChild(contentElement)

    // Render actions
    let actionsElement: HTMLElement | null = null
    if (hasActions(toast)) {
      actionsElement = renderActions(toast, config)
      element.appendChild(actionsElement)
    }

    // Render progress
    let progressElement: HTMLElement | null = null
    if (toast.progress) {
      progressElement = renderProgress(toast)
      element.appendChild(progressElement)
    }

    // Attach event listeners
    attachEventListeners(element, toast, config)

    return {
      element,
      contentElement,
      actionsElement,
      progressElement,
    }
  }

  /**
   * Update a rendered toast
   */
  function update(renderedToast: RenderedToast, toast: Toast): void {
    // Update content
    updateContent(renderedToast.contentElement, toast, config)

    // Update actions
    if (renderedToast.actionsElement) {
      renderedToast.element.removeChild(renderedToast.actionsElement)
      renderedToast.actionsElement = null
    }

    if (hasActions(toast)) {
      renderedToast.actionsElement = renderActions(toast, config)
      renderedToast.element.appendChild(renderedToast.actionsElement)
    }

    // Update progress
    if (renderedToast.progressElement) {
      renderedToast.element.removeChild(renderedToast.progressElement)
      renderedToast.progressElement = null
    }

    if (toast.progress) {
      renderedToast.progressElement = renderProgress(toast)
      renderedToast.element.appendChild(renderedToast.progressElement)
    }

    // Update element classes and styles
    updateElement(renderedToast.element, toast, config)
  }

  /**
   * Render a custom toast using custom renderer
   */
  function renderCustom(toast: Toast, dismiss: () => void, update: (options: Partial<Toast>) => void): HTMLElement | string {
    if (!toast.render) {
      throw new Error('Custom renderer not provided')
    }

    return toast.render({
      toast,
      dismiss,
      update,
    })
  }

  return {
    render,
    update,
    renderCustom,
  }
}

/**
 * Create the main toast element
 */
function createToastElement(toast: Toast, config: Required<ToasterConfig>): HTMLElement {
  const element = createElement('div', `toast toast-${toast.type}`, {
    'data-toast-id': toast.id,
    'data-toast-type': toast.type,
    'data-animation': toast.animation,
    role: toast.role,
    'aria-live': toast.ariaLive,
    'aria-label': `${toast.type} notification`,
    tabindex: '0',
  })

  // Apply position-specific styles
  const direction = getAnimationDirection(toast.position)
  element.setAttribute('data-direction', direction)

  // Apply animation
  addClass(element, `toast-${toast.animation}`)

  // Apply custom class name
  if (toast.className) {
    addClass(element, toast.className)
  }

  // Apply custom styles
  if (toast.style) {
    Object.assign(element.style, toast.style)
  }

  // Set theme attributes
  element.setAttribute('data-theme', typeof config.theme === 'string' ? config.theme : 'auto')

  return element
}

/**
 * Render toast content (icon, title, message)
 */
function renderContent(toast: Toast, config: Required<ToasterConfig>): HTMLElement {
  const content = createElement('div', 'toast-content')

  // Icon
  if (toast.icon !== false) {
    const icon = createElement('span', 'toast-icon', {
      'aria-hidden': 'true',
    })

    const iconContent = toast.icon || config.icons[toast.type] || ''
    icon.textContent = iconContent

    if (toast.type === 'loading') {
      addClass(icon, 'toast-icon-spinning')
    }

    content.appendChild(icon)
  }

  // Message container
  const messageContainer = createElement('div', 'toast-message')

  // Title
  if (toast.title) {
    const title = createElement('strong', 'toast-title')
    title.textContent = toast.title
    messageContainer.appendChild(title)
  }

  // Message text
  const message = createElement('p', 'toast-text')
  message.textContent = getToastMessage(toast)
  messageContainer.appendChild(message)

  content.appendChild(messageContainer)

  return content
}

/**
 * Render toast actions
 */
function renderActions(toast: Toast, config: Required<ToasterConfig>): HTMLElement {
  const actions = createElement('div', 'toast-actions')

  const actionList = getToastActions(toast)

  actionList.forEach((action) => {
    const button = createElement('button', 'toast-action', {
      type: 'button',
    })

    button.textContent = action.label

    if (action.className) {
      addClass(button, action.className)
    }

    if (action.style) {
      Object.assign(button.style, action.style)
    }

    // Attach click handler
    button.addEventListener('click', (e) => {
      e.stopPropagation()
      action.onClick(toast)
    })

    actions.appendChild(button)
  })

  return actions
}

/**
 * Render progress bar
 */
function renderProgress(toast: Toast): HTMLElement {
  const progress = createElement('div', 'toast-progress', {
    role: 'progressbar',
    'aria-valuenow': '100',
    'aria-valuemin': '0',
    'aria-valuemax': '100',
  })

  // Set animation duration
  if (toast.duration > 0) {
    progress.style.setProperty('--duration', `${toast.duration}ms`)
    addClass(progress, 'toast-progress-animated')
  }

  return progress
}

/**
 * Update content when toast is modified
 */
function updateContent(contentElement: HTMLElement, toast: Toast, config: Required<ToasterConfig>): void {
  // Update title
  const titleElement = contentElement.querySelector('.toast-title')
  if (titleElement) {
    if (toast.title) {
      titleElement.textContent = toast.title
    } else {
      titleElement.remove()
    }
  } else if (toast.title) {
    const newTitle = createElement('strong', 'toast-title')
    newTitle.textContent = toast.title
    contentElement.insertBefore(newTitle, contentElement.querySelector('.toast-text'))
  }

  // Update message
  const messageElement = contentElement.querySelector('.toast-text')
  if (messageElement) {
    messageElement.textContent = getToastMessage(toast)
  }

  // Update icon
  const iconElement = contentElement.querySelector('.toast-icon')
  if (iconElement) {
    if (toast.icon !== false) {
      const iconContent = toast.icon || config.icons[toast.type] || ''
      iconElement.textContent = iconContent

      // Update loading animation
      if (toast.type === 'loading') {
        addClass(iconElement, 'toast-icon-spinning')
      } else {
        removeClass(iconElement, 'toast-icon-spinning')
      }
    } else {
      iconElement.remove()
    }
  } else if (toast.icon !== false) {
    const newIcon = createElement('span', 'toast-icon', { 'aria-hidden': 'true' })
    newIcon.textContent = toast.icon || config.icons[toast.type] || ''
    contentElement.insertBefore(newIcon, contentElement.querySelector('.toast-message'))
  }
}

/**
 * Update element classes and styles
 */
function updateElement(element: HTMLElement, toast: Toast, config: Required<ToasterConfig>): void {
  // Update type class
  const oldType = element.getAttribute('data-toast-type')
  if (oldType !== toast.type) {
    if (oldType) {
      removeClass(element, `toast-${oldType}`)
    }
    addClass(element, `toast-${toast.type}`)
    element.setAttribute('data-toast-type', toast.type)
  }

  // Update animation class
  const oldAnimation = element.getAttribute('data-animation')
  if (oldAnimation !== toast.animation) {
    if (oldAnimation) {
      removeClass(element, `toast-${oldAnimation}`)
    }
    addClass(element, `toast-${toast.animation}`)
    element.setAttribute('data-animation', toast.animation)
  }

  // Update direction
  const direction = getAnimationDirection(toast.position)
  const oldDirection = element.getAttribute('data-direction')
  if (oldDirection !== direction) {
    element.setAttribute('data-direction', direction)
  }

  // Update theme
  element.setAttribute('data-theme', typeof config.theme === 'string' ? config.theme : 'auto')

  // Update custom class name
  const oldClassName = element.getAttribute('data-class-name')
  if (oldClassName !== toast.className) {
    if (oldClassName) {
      removeClass(element, oldClassName)
    }
    if (toast.className) {
      addClass(element, toast.className)
      element.setAttribute('data-class-name', toast.className)
    }
  }

  // Update custom styles
  if (toast.style) {
    Object.assign(element.style, toast.style)
  }

  // Update accessibility
  element.setAttribute('role', toast.role)
  element.setAttribute('aria-live', toast.ariaLive)
  element.setAttribute('aria-label', `${toast.type} notification`)
}

/**
 * Attach event listeners to toast element
 */
function attachEventListeners(element: HTMLElement, toast: Toast, config: Required<ToasterConfig>): void {
  // Dismiss on click (if dismissible)
  if (toast.dismissible) {
    element.addEventListener('click', () => {
      // This will be handled by the toaster
    })
  }

  // Pause on hover
  if (toast.pauseOnHover) {
    element.addEventListener('mouseenter', () => {
      // This will be handled by the toaster
    })

    element.addEventListener('mouseleave', () => {
      // This will be handled by the toaster
    })
  }

  // Pause on focus loss
  if (toast.pauseOnFocusLoss) {
    element.addEventListener('blur', () => {
      // This will be handled by the toaster
    })

    element.addEventListener('focus', () => {
      // This will be handled by the toaster
    })
  }

  // Keyboard navigation
  element.addEventListener('keydown', (e) => {
    switch (e.key) {
      case 'Escape':
        if (toast.dismissible) {
          e.preventDefault()
          // This will be handled by the toaster
        }
        break

      case 'Enter':
      case ' ':
        e.preventDefault()
        // Focus first action button
        const firstAction = element.querySelector('.toast-action') as HTMLElement
        if (firstAction) {
          safeFocus(firstAction)
        }
        break
    }
  })

  // Focus management
  element.addEventListener('focus', () => {
    addClass(element, 'toast-focused')
  })

  element.addEventListener('blur', () => {
    removeClass(element, 'toast-focused')
  })
}

/**
 * Check if toast has actions
 */
function hasActions(toast: Toast): boolean {
  return toast.action !== undefined && getToastActions(toast).length > 0
}

/**
 * Update progress bar
 */
export function updateProgressBar(progressElement: HTMLElement, progress: number): void {
  progressElement.style.width = `${progress}%`
  progressElement.setAttribute('aria-valuenow', String(progress))
}

/**
 * Reset progress bar
 */
export function resetProgressBar(progressElement: HTMLElement): void {
  progressElement.style.width = '100%'
  progressElement.setAttribute('aria-valuenow', '100')
}

/**
 * Animate progress bar
 */
export function animateProgressBar(progressElement: HTMLElement, duration: number): void {
  if (duration > 0) {
    progressElement.style.setProperty('--duration', `${duration}ms`)
    addClass(progressElement, 'toast-progress-animated')
  }
}

/**
 * Stop progress bar animation
 */
export function stopProgressBarAnimation(progressElement: HTMLElement): void {
  removeClass(progressElement, 'toast-progress-animated')
  progressElement.style.animation = 'none'
}
