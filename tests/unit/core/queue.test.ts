import { createToastQueue } from '../../../src/core/queue'
import { createToast } from '../../../src/core/toast'
import type { ToastPosition } from '../../../src/types'

const createTestToast = (id: string, position: ToastPosition = 'top-right') => {
  return createToast('Test', 'info', { id }, {
    position,
    duration: 4000,
    dismissible: true,
    pauseOnHover: true,
    pauseOnFocusLoss: true,
    progress: false,
    animation: 'slide',
    role: 'status',
    ariaLive: 'polite',
    remaining: 4000,
    createdAt: Date.now(),
  } as any)
}

describe('ToastQueue', () => {
  let queue: ReturnType<typeof createToastQueue>

  beforeEach(() => {
    queue = createToastQueue({
      position: 'top-right',
      duration: 4000,
      maxVisible: 5,
      stackBehavior: 'stack',
      gap: 12,
      expand: false,
      animation: 'slide',
      animationDuration: 300,
      pauseOnHover: true,
      pauseOnFocusLoss: true,
      dismissible: true,
      showProgress: false,
      role: 'status',
      ariaLive: 'polite',
      containerClassName: '',
      containerStyle: {},
      offset: { top: 16, right: 16, bottom: 16, left: 16 },
      theme: 'auto',
      richColors: false,
      icons: { success: '✓', error: '✕', warning: '⚠', info: 'ℹ', loading: '⟳', close: '×' },
    } as any)
  })

  describe('add', () => {
    it('should add a toast to the queue', () => {
      const toast = createTestToast('1')
      queue.add(toast)
      expect(queue.getAll()).toHaveLength(1)
      expect(queue.getById('1')).toBe(toast)
    })

    it('should add multiple toasts', () => {
      queue.add(createTestToast('1'))
      queue.add(createTestToast('2'))
      queue.add(createTestToast('3'))
      expect(queue.getAll()).toHaveLength(3)
    })
  })

  describe('remove', () => {
    it('should remove a toast from the queue', () => {
      queue.add(createTestToast('1'))
      expect(queue.getAll()).toHaveLength(1)
      queue.remove('1')
      expect(queue.getAll()).toHaveLength(0)
    })

    it('should move next toast from queue to visible', () => {
      // Add toasts beyond max visible
      for (let i = 1; i <= 7; i++) {
        queue.add(createTestToast(String(i)))
      }
      expect(queue.getVisible()).toHaveLength(5)
      expect(queue.getQueued()).toHaveLength(2)

      // Remove one visible toast
      queue.remove('1')
      expect(queue.getVisible()).toHaveLength(5)
      expect(queue.getQueued()).toHaveLength(1)

      // Verify next queued toast moved to visible
      const nextToast = queue.getById('6')
      expect(queue.getVisible()).toContain(nextToast)
    })
  })

  describe('update', () => {
    it('should update a toast', () => {
      const toast = createTestToast('1')
      queue.add(toast)
      const updatedToast = { ...toast, message: 'Updated' }
      queue.update('1', updatedToast)
      expect(queue.getById('1')?.message).toBe('Updated')
    })
  })

  describe('clear', () => {
    it('should clear all toasts', () => {
      queue.add(createTestToast('1'))
      queue.add(createTestToast('2'))
      queue.add(createTestToast('3'))
      expect(queue.getAll()).toHaveLength(3)
      queue.clear()
      expect(queue.getAll()).toHaveLength(0)
    })
  })

  describe('getAll', () => {
    it('should return all toasts', () => {
      queue.add(createTestToast('1'))
      queue.add(createTestToast('2'))
      const all = queue.getAll()
      expect(all).toHaveLength(2)
    })
  })

  describe('getVisible', () => {
    it('should return visible toasts', () => {
      for (let i = 1; i <= 7; i++) {
        queue.add(createTestToast(String(i)))
      }
      const visible = queue.getVisible()
      expect(visible).toHaveLength(5)
    })
  })

  describe('getQueued', () => {
    it('should return queued toasts', () => {
      for (let i = 1; i <= 7; i++) {
        queue.add(createTestToast(String(i)))
      }
      const queued = queue.getQueued()
      expect(queued).toHaveLength(2)
    })
  })

  describe('getById', () => {
    it('should return toast by ID', () => {
      const toast = createTestToast('1')
      queue.add(toast)
      const found = queue.getById('1')
      expect(found).toBe(toast)
    })

    it('should return undefined for non-existent ID', () => {
      const found = queue.getById('non-existent')
      expect(found).toBeUndefined()
    })
  })

  describe('isVisible', () => {
    it('should check if toast is visible', () => {
      queue.add(createTestToast('1'))
      expect(queue.isVisible('1')).toBe(true)
    })

    it('should return false for queued toast', () => {
      for (let i = 1; i <= 7; i++) {
        queue.add(createTestToast(String(i)))
      }
      expect(queue.isVisible('6')).toBe(false)
      expect(queue.isVisible('7')).toBe(false)
    })
  })

  describe('isQueued', () => {
    it('should check if toast is queued', () => {
      for (let i = 1; i <= 7; i++) {
        queue.add(createTestToast(String(i)))
      }
      expect(queue.isQueued('1')).toBe(false)
      expect(queue.isQueued('7')).toBe(true)
    })
  })

  describe('isEmpty', () => {
    it('should return true for empty queue', () => {
      expect(queue.isEmpty()).toBe(true)
    })

    it('should return false for non-empty queue', () => {
      queue.add(createTestToast('1'))
      expect(queue.isEmpty()).toBe(false)
    })
  })

  describe('hasRoom', () => {
    it('should return true when there is room', () => {
      expect(queue.hasRoom()).toBe(true)
    })

    it('should return false when at max visible', () => {
      for (let i = 1; i <= 5; i++) {
        queue.add(createTestToast(String(i)))
      }
      expect(queue.hasRoom()).toBe(false)
    })
  })

  describe('getNextInQueue', () => {
    it('should return next queued toast', () => {
      for (let i = 1; i <= 7; i++) {
        queue.add(createTestToast(String(i)))
      }
      const next = queue.getNextInQueue()
      expect(next?.id).toBe('6')
    })

    it('should return undefined when queue is empty', () => {
      const next = queue.getNextInQueue()
      expect(next).toBeUndefined()
    })
  })

  describe('getState', () => {
    it('should return current queue state', () => {
      queue.add(createTestToast('1'))
      queue.add(createTestToast('2'))
      const state = queue.getState()
      expect(state.active).toHaveLength(2)
      expect(state.visible).toHaveLength(2)
      expect(state.queued).toHaveLength(0)
    })
  })

  describe('stack behaviors', () => {
    it('should handle stack behavior', () => {
      queue = createToastQueue({
        position: 'top-right',
        duration: 4000,
        maxVisible: 3,
        stackBehavior: 'stack',
        gap: 12,
        expand: false,
        animation: 'slide',
        animationDuration: 300,
        pauseOnHover: true,
        pauseOnFocusLoss: true,
        dismissible: true,
        showProgress: false,
        role: 'status',
        ariaLive: 'polite',
        containerClassName: '',
        containerStyle: {},
        offset: { top: 16, right: 16, bottom: 16, left: 16 },
        theme: 'auto',
        richColors: false,
        icons: { success: '✓', error: '✕', warning: '⚠', info: 'ℹ', loading: '⟳', close: '×' },
      } as any)

      for (let i = 1; i <= 5; i++) {
        queue.add(createTestToast(String(i)))
      }

      expect(queue.getVisible()).toHaveLength(3)
      expect(queue.getQueued()).toHaveLength(2)
    })

    it('should handle queue behavior', () => {
      queue = createToastQueue({
        position: 'top-right',
        duration: 4000,
        maxVisible: 1,
        stackBehavior: 'queue',
        gap: 12,
        expand: false,
        animation: 'slide',
        animationDuration: 300,
        pauseOnHover: true,
        pauseOnFocusLoss: true,
        dismissible: true,
        showProgress: false,
        role: 'status',
        ariaLive: 'polite',
        containerClassName: '',
        containerStyle: {},
        offset: { top: 16, right: 16, bottom: 16, left: 16 },
        theme: 'auto',
        richColors: false,
        icons: { success: '✓', error: '✕', warning: '⚠', info: 'ℹ', loading: '⟳', close: '×' },
      } as any)

      queue.add(createTestToast('1'))
      queue.add(createTestToast('2'))

      expect(queue.getVisible()).toHaveLength(1)
      expect(queue.getQueued()).toHaveLength(1)
    })

    it('should handle replace behavior', () => {
      queue = createToastQueue({
        position: 'top-right',
        duration: 4000,
        maxVisible: 5,
        stackBehavior: 'replace',
        gap: 12,
        expand: false,
        animation: 'slide',
        animationDuration: 300,
        pauseOnHover: true,
        pauseOnFocusLoss: true,
        dismissible: true,
        showProgress: false,
        role: 'status',
        ariaLive: 'polite',
        containerClassName: '',
        containerStyle: {},
        offset: { top: 16, right: 16, bottom: 16, left: 16 },
        theme: 'auto',
        richColors: false,
        icons: { success: '✓', error: '✕', warning: '⚠', info: 'ℹ', loading: '⟳', close: '×' },
      } as any)

      queue.add(createTestToast('1'))
      queue.add(createTestToast('2'))
      queue.add(createTestToast('3'))

      expect(queue.getAll()).toHaveLength(1)
      expect(queue.getById('3')).toBeDefined()
    })
  })
})
