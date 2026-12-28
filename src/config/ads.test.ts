import { describe, expect, it } from 'vitest'
import { resolveAdConfig } from './ads'

describe('AdSense slot configuration', () => {
  it('stays disabled when slot IDs are not configured', () => {
    const config = resolveAdConfig('home', {})

    expect(config.enabled).toBe(false)
    expect(config.client).toBe('ca-pub-9947178424375704')
    expect(config.slot).toBe('')
  })

  it('ignores whitespace-only slot IDs', () => {
    const config = resolveAdConfig('tool', { VITE_AD_SLOT_TOOL: '   ' })

    expect(config.enabled).toBe(false)
    expect(config.slot).toBe('')
  })

  it('enables a slot when a valid ID is provided', () => {
    const config = resolveAdConfig('guide', {
      VITE_ADSENSE_CLIENT: 'ca-pub-1234567890123456',
      VITE_AD_SLOT_GUIDE: '9876543210',
    })

    expect(config).toEqual({
      enabled: true,
      client: 'ca-pub-1234567890123456',
      slot: '9876543210',
    })
  })
})
