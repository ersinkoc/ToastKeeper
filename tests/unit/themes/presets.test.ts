import { presets, getPreset, createPresetVariant } from '../../../src/themes/presets'

describe('Presets', () => {
  it('should export all presets', () => {
    expect(presets).toHaveProperty('default')
    expect(presets).toHaveProperty('minimal')
    expect(presets).toHaveProperty('rich')
    expect(presets).toHaveProperty('bordered')
  })

  it('should have default preset', () => {
    const preset = presets.default
    expect(preset.position).toBe('top-right')
    expect(preset.duration).toBe(4000)
    expect(preset.maxVisible).toBe(5)
    expect(preset.stackBehavior).toBe('stack')
  })

  it('should have minimal preset', () => {
    const preset = presets.minimal
    expect(preset.animation).toBe('fade')
    expect(preset.animationDuration).toBe(200)
    expect(preset.gap).toBe(8)
    expect(preset.theme).toBe('light')
  })

  it('should have rich preset', () => {
    const preset = presets.rich
    expect(preset.theme).toBe('auto')
    expect(preset.richColors).toBe(true)
    expect(preset.animation).toBe('pop')
    expect(preset.showProgress).toBe(true)
  })

  it('should have bordered preset', () => {
    const preset = presets.bordered
    expect(preset.theme).toBe('light')
    expect(preset.animation).toBe('slide')
    expect(preset.showProgress).toBe(false)
  })

  it('should have compact preset', () => {
    const preset = presets.compact
    expect(preset.gap).toBe(6)
    expect(preset.maxVisible).toBe(3)
    expect(preset.duration).toBe(3000)
  })

  it('should have large preset', () => {
    const preset = presets.large
    expect(preset.gap).toBe(16)
    expect(preset.maxVisible).toBe(7)
    expect(preset.duration).toBe(6000)
    expect(preset.theme).toBe('dark')
  })

  it('should have center preset', () => {
    const preset = presets.center
    expect(preset.position).toBe('top-center')
    expect(preset.animation).toBe('fade')
  })

  it('should have bottom preset', () => {
    const preset = presets.bottom
    expect(preset.position).toBe('bottom-center')
    expect(preset.animation).toBe('slide')
  })

  it('should have loading preset', () => {
    const preset = presets.loading
    expect(preset.duration).toBe(0)
    expect(preset.dismissible).toBe(true)
    expect(preset.showProgress).toBe(false)
  })

  it('should have error preset', () => {
    const preset = presets.error
    expect(preset.duration).toBe(0)
    expect(preset.dismissible).toBe(true)
    expect(preset.richColors).toBe(true)
  })

  it('should have success preset', () => {
    const preset = presets.success
    expect(preset.duration).toBe(3000)
    expect(preset.showProgress).toBe(true)
    expect(preset.theme).toBe('light')
  })

  it('should have notification preset', () => {
    const preset = presets.notification
    expect(preset.position).toBe('bottom-right')
    expect(preset.maxVisible).toBe(3)
    expect(preset.duration).toBe(5000)
    expect(preset.showProgress).toBe(true)
  })

  it('should have chat preset', () => {
    const preset = presets.chat
    expect(preset.position).toBe('bottom-left')
    expect(preset.maxVisible).toBe(5)
    expect(preset.duration).toBe(8000)
    expect(preset.showProgress).toBe(false)
  })

  it('should have system preset', () => {
    const preset = presets.system
    expect(preset.position).toBe('top-center')
    expect(preset.maxVisible).toBe(2)
    expect(preset.duration).toBe(0)
    expect(preset.dismissible).toBe(false)
    expect(preset.animation).toBe('none')
    expect(preset.theme).toBe('dark')
  })

  it('should get preset by name', () => {
    const preset = getPreset('minimal')
    expect(preset).toStrictEqual(presets.minimal)
  })

  it('should create preset variant', () => {
    const variant = createPresetVariant('minimal', {
      duration: 6000,
      position: 'bottom-center',
    })
    expect(variant.duration).toBe(6000)
    expect(variant.position).toBe('bottom-center')
    expect(variant.animation).toBe('fade') // From minimal preset
  })

  it('should have corporate preset', () => {
    const preset = presets.corporate
    expect(preset.theme).toBe('light')
    expect(preset.richColors).toBe(false)
    expect(preset.animation).toBe('fade')
  })

  it('should have gaming preset', () => {
    const preset = presets.gaming
    expect(preset.theme).toBe('dark')
    expect(preset.richColors).toBe(true)
    expect(preset.animation).toBe('pop')
    expect(preset.showProgress).toBe(true)
  })

  it('should have medical preset', () => {
    const preset = presets.medical
    expect(preset.theme).toBe('light')
    expect(preset.richColors).toBe(false)
    expect(preset.animation).toBe('fade')
    expect(preset.maxVisible).toBe(3)
    expect(preset.duration).toBe(5000)
  })

  it('should have social preset', () => {
    const preset = presets.social
    expect(preset.theme).toBe('auto')
    expect(preset.richColors).toBe(true)
    expect(preset.showProgress).toBe(false)
  })

  it('should get all preset names', () => {
    const names = Object.keys(presets)
    expect(names).toContain('default')
    expect(names).toContain('minimal')
    expect(names).toContain('rich')
    expect(names).toContain('bordered')
  })

  it('should create custom preset', () => {
    const custom = presets.corporate
    expect(custom.theme).toBe('light')
    expect(custom.richColors).toBe(false)
  })

  it('should have proper default values', () => {
    const preset = presets.default
    expect(preset.position).toBeDefined()
    expect(preset.duration).toBeDefined()
    expect(preset.maxVisible).toBeDefined()
    expect(preset.stackBehavior).toBeDefined()
    expect(preset.animation).toBeDefined()
  })

  it('should have gap values', () => {
    expect(presets.default.gap).toBe(12)
    expect(presets.minimal.gap).toBe(8)
    expect(presets.rich.gap).toBe(12)
    expect(presets.bordered.gap).toBe(10)
    expect(presets.compact.gap).toBe(6)
    expect(presets.large.gap).toBe(16)
  })

  it('should have animation durations', () => {
    expect(presets.default.animationDuration).toBe(300)
    expect(presets.minimal.animationDuration).toBe(200)
    expect(presets.rich.animationDuration).toBe(400)
  })
})
