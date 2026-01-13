/// <reference types="vitest" />

// Mock DOM APIs
beforeAll(() => {
  // Ensure global object exists
  const g = global as any

  // Mock requestAnimationFrame
  if (typeof g.requestAnimationFrame === 'undefined') {
    g.requestAnimationFrame = vi.fn((cb: any) => {
      return setTimeout(cb, 16)
    })
  }

  // Mock cancelAnimationFrame
  if (typeof g.cancelAnimationFrame === 'undefined') {
    g.cancelAnimationFrame = vi.fn()
  }

  // Mock IntersectionObserver
  g.IntersectionObserver = vi.fn().mockImplementation(() => ({
    observe: vi.fn(),
    unobserve: vi.fn(),
    disconnect: vi.fn(),
  }))

  // Mock ResizeObserver
  g.ResizeObserver = vi.fn().mockImplementation(() => ({
    observe: vi.fn(),
    unobserve: vi.fn(),
    disconnect: vi.fn(),
  }))

  // Mock matchMedia
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query: any) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  })

  // Mock getComputedStyle
  g.getComputedStyle = vi.fn().mockImplementation(() => ({
    getPropertyValue: vi.fn(),
  }))

  // Mock Element methods
  Element.prototype.appendChild = vi.fn()
  Element.prototype.removeChild = vi.fn()
  Element.prototype.insertBefore = vi.fn()
  Element.prototype.replaceChild = vi.fn()
  Element.prototype.remove = vi.fn()
  Element.prototype.setAttribute = vi.fn()
  Element.prototype.removeAttribute = vi.fn()
  Element.prototype.classList = {
    add: vi.fn(),
    remove: vi.fn(),
    toggle: vi.fn(),
    contains: vi.fn(),
  } as any

  // Mock EventTarget methods
  EventTarget.prototype.addEventListener = vi.fn()
  EventTarget.prototype.removeEventListener = vi.fn()

  // Mock Document methods
  Document.prototype.querySelector = vi.fn()
  Document.prototype.querySelectorAll = vi.fn()

  // Mock document methods
  document.getElementById = vi.fn()
  document.createElement = vi.fn().mockImplementation((tagName: any) => {
    const element = {
      tagName: tagName.toUpperCase(),
      className: '',
      classList: {
        add: vi.fn(),
        remove: vi.fn(),
        toggle: vi.fn(),
        contains: vi.fn(),
      },
      style: {},
      setAttribute: vi.fn(),
      removeAttribute: vi.fn(),
      appendChild: vi.fn(),
      removeChild: vi.fn(),
      insertBefore: vi.fn(),
      replaceChild: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      querySelector: vi.fn(),
      querySelectorAll: vi.fn(),
      textContent: '',
      innerHTML: '',
      offsetHeight: 100,
      offsetWidth: 100,
      scrollHeight: 100,
      scrollWidth: 100,
      focus: vi.fn(),
      blur: vi.fn(),
      getBoundingClientRect: vi.fn().mockReturnValue({
        top: 0,
        left: 0,
        bottom: 0,
        right: 0,
        width: 0,
        height: 0,
      }),
      remove: vi.fn(),
    }
    return element as any
  })

  document.body = {
    appendChild: vi.fn(),
    removeChild: vi.fn(),
    insertBefore: vi.fn(),
    style: {},
  } as any

  // Mock CSS
  Object.defineProperty(window, 'CSS', {
    value: {
      escape: vi.fn((str: string) => str),
    },
  })
})

afterEach(() => {
  vi.clearAllMocks()
  vi.restoreAllMocks()
})
