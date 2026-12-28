import { describe, expect, it } from 'vitest'
import { parseStoredToolIds, prependRecentToolId, toggleFavoriteToolId } from './useToolPrefs'

describe('tool preferences helpers', () => {
  it('filters invalid and duplicate IDs from stored JSON', () => {
    const raw = JSON.stringify(['pdf-merge', 'non-existent', 'pdf-merge', 'image-compress', 123])
    expect(parseStoredToolIds(raw)).toEqual(['pdf-merge', 'image-compress'])
  })

  it('returns an empty list for malformed JSON', () => {
    expect(parseStoredToolIds('{broken')).toEqual([])
  })

  it('prepends recent tools without duplicates and enforces the cap', () => {
    const initial = ['pdf-merge', 'pdf-split', 'image-compress', 'image-convert', 'image-resize']
    expect(prependRecentToolId(initial, 'image-compress', 5)).toEqual([
      'image-compress',
      'pdf-merge',
      'pdf-split',
      'image-convert',
      'image-resize',
    ])
  })

  it('toggles favorite tool IDs cleanly', () => {
    const added = toggleFavoriteToolId([], 'pdf-merge')
    expect(added).toEqual(['pdf-merge'])
    expect(toggleFavoriteToolId(added, 'pdf-merge')).toEqual([])
  })
})
