import { generateId, resetIdCounter } from '../../../src/utils/id'

describe('ID Generator', () => {
  beforeEach(() => {
    resetIdCounter()
  })

  it('should generate unique IDs', () => {
    const id1 = generateId()
    const id2 = generateId()
    expect(id1).not.toBe(id2)
  })

  it('should generate IDs with prefix', () => {
    const id = generateId('custom')
    expect(id).toMatch(/^custom_/)
  })

  it('should increment counter for each ID', () => {
    const id1 = generateId()
    const id2 = generateId()
    const id3 = generateId()

    expect(id1).toContain('_0')
    expect(id2).toContain('_1')
    expect(id3).toContain('_2')
  })

  it('should include timestamp in ID', () => {
    const id = generateId()
    expect(id).toMatch(/_[0-9]+_[0-9]+$/)
  })

  it('should generate IDs in expected format', () => {
    const id = generateId()
    const parts = id.split('_')
    expect(parts.length).toBeGreaterThanOrEqual(2)
  })

  it('should reset counter', () => {
    generateId()
    resetIdCounter()
    const id = generateId()
    expect(id).toContain('_0')
  })
})
