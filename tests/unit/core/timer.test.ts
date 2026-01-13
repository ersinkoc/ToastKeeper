
import { createTimerManager, createProgressTracker } from '../../../src/core/timer'

describe('TimerManager', () => {
  let timerManager: ReturnType<typeof createTimerManager>
  let callback: ReturnType<typeof vi.fn>

  beforeEach(() => {
    vi.clearAllMocks()
    timerManager = createTimerManager()
    callback = vi.fn()
  })

  describe('start', () => {
    it('should start a timer', () => {
      timerManager.start('toast-1', 1000, callback)
      expect(timerManager.isActive('toast-1')).toBe(true)
    })

    it('should execute callback after duration', () => {
      vi.useFakeTimers()
      timerManager.start('toast-1', 1000, callback)
      expect(callback).not.toHaveBeenCalled()
      vi.advanceTimersByTime(1000)
      expect(callback).toHaveBeenCalled()
      vi.useRealTimers()
    })

    it('should not start timer for duration 0', () => {
      timerManager.start('toast-1', 0, callback)
      expect(timerManager.isActive('toast-1')).toBe(false)
    })

    it('should clear existing timer before starting new one', () => {
      vi.useFakeTimers()
      const callback1 = vi.fn()
      const callback2 = vi.fn()
      timerManager.start('toast-1', 1000, callback1)
      timerManager.start('toast-1', 2000, callback2)
      expect(callback1).not.toHaveBeenCalled()
      vi.advanceTimersByTime(2000)
      expect(callback2).toHaveBeenCalled()
      expect(callback1).not.toHaveBeenCalled()
    })
  })

  describe('pause', () => {
    it('should pause an active timer', () => {
      vi.useFakeTimers()
      timerManager.start('toast-1', 1000, callback)
      timerManager.pause('toast-1')
      vi.advanceTimersByTime(500)
      expect(callback).not.toHaveBeenCalled()
    })

    it('should not pause non-existent timer', () => {
      expect(() => timerManager.pause('non-existent')).not.toThrow()
    })

    it('should not pause already paused timer', () => {
      vi.useFakeTimers()
      timerManager.start('toast-1', 1000, callback)
      timerManager.pause('toast-1')
      timerManager.pause('toast-1') // Should not error
      vi.advanceTimersByTime(500)
      expect(callback).not.toHaveBeenCalled()
    })
  })

  describe('resume', () => {
    it('should resume a paused timer', () => {
      vi.useFakeTimers()
      timerManager.start('toast-1', 1500, callback)
      vi.advanceTimersByTime(500)
      timerManager.pause('toast-1')
      vi.advanceTimersByTime(500)
      timerManager.resume('toast-1')
      vi.advanceTimersByTime(1000)
      expect(callback).toHaveBeenCalled()
    })

    it('should not resume non-existent timer', () => {
      expect(() => timerManager.resume('non-existent')).not.toThrow()
    })

    it('should not resume active timer', () => {
      vi.useFakeTimers()
      timerManager.start('toast-1', 1000, callback)
      timerManager.resume('toast-1') // Should not error
      vi.advanceTimersByTime(1000)
      expect(callback).toHaveBeenCalled()
    })
  })

  describe('clear', () => {
    it('should clear a timer', () => {
      vi.useFakeTimers()
      timerManager.start('toast-1', 1000, callback)
      timerManager.clear('toast-1')
      expect(timerManager.isActive('toast-1')).toBe(false)
      vi.advanceTimersByTime(1000)
      expect(callback).not.toHaveBeenCalled()
    })

    it('should handle clearing non-existent timer', () => {
      expect(() => timerManager.clear('non-existent')).not.toThrow()
    })
  })

  describe('clearAll', () => {
    it('should clear all timers', () => {
      vi.useFakeTimers()
      timerManager.start('toast-1', 1000, callback)
      timerManager.start('toast-2', 2000, callback)
      timerManager.clearAll()
      expect(timerManager.isActive('toast-1')).toBe(false)
      expect(timerManager.isActive('toast-2')).toBe(false)
      vi.advanceTimersByTime(2000)
      expect(callback).not.toHaveBeenCalled()
    })
  })

  describe('isActive', () => {
    it('should return true for active timer', () => {
      timerManager.start('toast-1', 1000, callback)
      expect(timerManager.isActive('toast-1')).toBe(true)
    })

    it('should return false for inactive timer', () => {
      expect(timerManager.isActive('non-existent')).toBe(false)
    })
  })

  describe('getRemaining', () => {
    it('should return remaining time for active timer', () => {
      vi.useFakeTimers()
      timerManager.start('toast-1', 2000, callback)
      vi.advanceTimersByTime(500)
      const remaining = timerManager.getRemaining('toast-1')
      expect(remaining).toBeGreaterThan(0)
      expect(remaining).toBeLessThanOrEqual(2000)
    })

    it('should return 0 for inactive timer', () => {
      expect(timerManager.getRemaining('non-existent')).toBe(0)
    })

    it('should return paused remaining time', () => {
      vi.useFakeTimers()
      timerManager.start('toast-1', 2000, callback)
      vi.advanceTimersByTime(500)
      timerManager.pause('toast-1')
      const remaining = timerManager.getRemaining('toast-1')
      expect(remaining).toBeGreaterThan(0)
      expect(remaining).toBeLessThanOrEqual(1500)
    })
  })
})

describe('ProgressTracker', () => {
  let progressTracker: ReturnType<typeof createProgressTracker>

  beforeEach(() => {
    progressTracker = createProgressTracker()
  })

  describe('update', () => {
    it('should update progress', () => {
      const progress = progressTracker.update('toast-1', {
        duration: 2000,
        createdAt: Date.now(),
      })
      expect(progress).toBe(0)
    })

    it('should calculate progress based on elapsed time', () => {
      vi.useFakeTimers()
      const startTime = Date.now()
      progressTracker.update('toast-1', {
        duration: 2000,
        createdAt: startTime,
      })
      vi.advanceTimersByTime(1000)
      const progress = progressTracker.update('toast-1', {
        duration: 2000,
        createdAt: startTime,
      })
      expect(progress).toBeGreaterThanOrEqual(45)
      expect(progress).toBeLessThanOrEqual(55)
    })

    it('should return 0 for duration 0', () => {
      const progress = progressTracker.update('toast-1', {
        duration: 0,
        createdAt: Date.now(),
      })
      expect(progress).toBe(0)
    })
  })

  describe('getProgress', () => {
    it('should return current progress', () => {
      progressTracker.update('toast-1', {
        duration: 2000,
        createdAt: Date.now(),
      })
      const progress = progressTracker.getProgress('toast-1')
      expect(progress).toBe(0)
    })

    it('should return 0 for non-existent toast', () => {
      const progress = progressTracker.getProgress('non-existent')
      expect(progress).toBe(0)
    })
  })

  describe('reset', () => {
    it('should reset progress', () => {
      progressTracker.update('toast-1', {
        duration: 2000,
        createdAt: Date.now(),
      })
      progressTracker.reset('toast-1')
      const progress = progressTracker.getProgress('toast-1')
      expect(progress).toBe(0)
    })
  })

  describe('clear', () => {
    it('should clear progress tracking', () => {
      progressTracker.update('toast-1', {
        duration: 2000,
        createdAt: Date.now(),
      })
      progressTracker.clear('toast-1')
      const progress = progressTracker.getProgress('toast-1')
      expect(progress).toBe(0)
    })
  })
})
