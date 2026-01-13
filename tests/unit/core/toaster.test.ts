
import { createToaster } from '../../../src/core/toaster'

describe('Toaster', () => {
  let toaster: ReturnType<typeof createToaster>

  beforeEach(() => {
    vi.clearAllMocks()
    toaster = createToaster()
  })

  describe('show', () => {
    it('should show a basic toast', () => {
      const id = toaster.show('Test message')
      expect(id).toBeTruthy()
      expect(typeof id).toBe('string')
      expect(toaster.isActive(id)).toBe(true)
    })

    it('should show a toast with custom options', () => {
      const id = toaster.show('Test message', {
        duration: 5000,
        position: 'top-center',
      })
      expect(id).toBeTruthy()
      const toast = toaster.getById(id)
      expect(toast?.duration).toBe(5000)
      expect(toast?.position).toBe('top-center')
    })

    it('should return a unique ID for each toast', () => {
      const id1 = toaster.show('Message 1')
      const id2 = toaster.show('Message 2')
      expect(id1).not.toBe(id2)
    })
  })

  describe('Toast types', () => {
    it('should show success toast', () => {
      const id = toaster.success('Success!')
      expect(id).toBeTruthy()
      const toast = toaster.getById(id)
      expect(toast?.type).toBe('success')
    })

    it('should show error toast', () => {
      const id = toaster.error('Error!')
      expect(id).toBeTruthy()
      const toast = toaster.getById(id)
      expect(toast?.type).toBe('error')
    })

    it('should show warning toast', () => {
      const id = toaster.warning('Warning!')
      expect(id).toBeTruthy()
      const toast = toaster.getById(id)
      expect(toast?.type).toBe('warning')
    })

    it('should show info toast', () => {
      const id = toaster.info('Info!')
      expect(id).toBeTruthy()
      const toast = toaster.getById(id)
      expect(toast?.type).toBe('info')
    })

    it('should show loading toast', () => {
      const id = toaster.loading('Loading...')
      expect(id).toBeTruthy()
      const toast = toaster.getById(id)
      expect(toast?.type).toBe('loading')
    })

    it('should show custom toast', () => {
      const id = toaster.custom('Custom!')
      expect(id).toBeTruthy()
      const toast = toaster.getById(id)
      expect(toast?.type).toBe('custom')
    })
  })

  describe('dismiss', () => {
    it('should dismiss a toast by ID', () => {
      const id = toaster.show('Test')
      expect(toaster.isActive(id)).toBe(true)
      toaster.dismiss(id)
      expect(toaster.isActive(id)).toBe(false)
    })

    it('should dismiss all toasts', () => {
      toaster.show('Toast 1')
      toaster.show('Toast 2')
      toaster.show('Toast 3')
      expect(toaster.getAll()).toHaveLength(3)
      toaster.dismissAll()
      expect(toaster.getAll()).toHaveLength(0)
    })

    it('should not throw when dismissing non-existent toast', () => {
      expect(() => toaster.dismiss('non-existent')).not.toThrow()
    })
  })

  describe('update', () => {
    it('should update a toast', () => {
      const id = toaster.show('Original')
      toaster.update(id, { message: 'Updated' })
      const toast = toaster.getById(id)
      expect(toast?.message).toBe('Updated')
    })

    it('should update toast type', () => {
      const id = toaster.show('Message')
      toaster.update(id, { type: 'success' })
      const toast = toaster.getById(id)
      expect(toast?.type).toBe('success')
    })

    it('should not throw when updating non-existent toast', () => {
      expect(() => toaster.update('non-existent', { message: 'Test' })).not.toThrow()
    })
  })

  describe('pause and resume', () => {
    it('should pause a toast', () => {
      const id = toaster.show('Test', { duration: 5000 })
      toaster.pause(id)
      const toast = toaster.getById(id)
      expect(toast?.pausedAt).toBeDefined()
    })

    it('should resume a paused toast', () => {
      const id = toaster.show('Test', { duration: 5000 })
      toaster.pause(id)
      toaster.resume(id)
      const toast = toaster.getById(id)
      expect(toast?.pausedAt).toBeUndefined()
    })

    it('should pause all toasts', () => {
      const id1 = toaster.show('Toast 1', { duration: 5000 })
      const id2 = toaster.show('Toast 2', { duration: 5000 })
      toaster.pauseAll()
      const toast1 = toaster.getById(id1)
      const toast2 = toaster.getById(id2)
      expect(toast1?.pausedAt).toBeDefined()
      expect(toast2?.pausedAt).toBeDefined()
    })

    it('should resume all toasts', () => {
      const id1 = toaster.show('Toast 1', { duration: 5000 })
      const id2 = toaster.show('Toast 2', { duration: 5000 })
      toaster.pauseAll()
      toaster.resumeAll()
      const toast1 = toaster.getById(id1)
      const toast2 = toaster.getById(id2)
      expect(toast1?.pausedAt).toBeUndefined()
      expect(toast2?.pausedAt).toBeUndefined()
    })
  })

  describe('promise', () => {
    it('should handle promise success', async () => {
      const promise = Promise.resolve('success')
      const id = toaster.promise(promise, {
        loading: 'Loading...',
        success: 'Done!',
        error: 'Failed!',
      })
      expect(id).toBeTruthy()
      const result = await promise
      expect(result).toBe('success')
    })

    it('should handle promise error', async () => {
      const error = new Error('Test error')
      const promise = Promise.reject(error)
      try {
        await toaster.promise(promise, {
          loading: 'Loading...',
          success: 'Done!',
          error: 'Failed!',
        })
      } catch (e) {
        expect(e).toBe(error)
      }
    })
  })

  describe('events', () => {
    it('should emit show event', () => {
      const handler = vi.fn()
      toaster.on('show', handler)
      toaster.show('Test')
      expect(handler).toHaveBeenCalled()
    })

    it('should emit dismiss event', () => {
      const handler = vi.fn()
      toaster.on('dismiss', handler)
      const id = toaster.show('Test')
      toaster.dismiss(id)
      expect(handler).toHaveBeenCalled()
    })

    it('should unsubscribe from events', () => {
      const handler = vi.fn()
      const unsubscribe = toaster.on('show', handler)
      toaster.show('Test')
      expect(handler).toHaveBeenCalledTimes(1)
      unsubscribe()
      toaster.show('Test 2')
      expect(handler).toHaveBeenCalledTimes(1)
    })
  })

  describe('destroy', () => {
    it('should destroy the toaster', () => {
      toaster.show('Test')
      expect(toaster.getAll()).toHaveLength(1)
      toaster.destroy()
      expect(toaster.getAll()).toHaveLength(0)
    })
  })
})
