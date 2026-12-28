import { ref } from 'vue'
import { getToolByPath, tools } from '../features/tools/catalog'
import type { ToolDefinition } from '../features/tools/types'

const RECENT_KEY = 'filetools-recent-tools'
const FAVORITE_KEY = 'filetools-favorite-tools'
const MAX_RECENT = 5

const validToolIds = new Set<string>(tools.map((tool) => tool.id))

/**
 * 安全读取 localStorage 中的工具 ID 列表，过滤掉无效或已下线的 ID。
 */
export function parseStoredToolIds(raw: string | null, limit = 20): string[] {
  if (!raw) return []
  try {
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    const unique: string[] = []
    for (const item of parsed) {
      if (typeof item === 'string' && validToolIds.has(item) && !unique.includes(item)) {
        unique.push(item)
        if (unique.length >= limit) break
      }
    }
    return unique
  } catch {
    return []
  }
}

/**
 * 将新的工具 ID 插入最近使用列表头部并去重截断。
 */
export function prependRecentToolId(ids: string[], toolId: string, limit = MAX_RECENT): string[] {
  if (!validToolIds.has(toolId)) return ids
  return [toolId, ...ids.filter((id) => id !== toolId)].slice(0, limit)
}

/**
 * 切换收藏状态并返回新的 ID 列表。
 */
export function toggleFavoriteToolId(ids: string[], toolId: string): string[] {
  if (!validToolIds.has(toolId)) return ids
  return ids.includes(toolId) ? ids.filter((id) => id !== toolId) : [toolId, ...ids]
}

const recentIds = ref<string[]>([])
const favoriteIds = ref<string[]>([])
let hydrated = false

function readStorage(key: string): string | null {
  if (typeof window === 'undefined') return null
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

function writeStorage(key: string, value: string[]) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // 忽略隐私模式或配额不足导致的存储写入失败
  }
}

function ensureHydrated() {
  if (hydrated || typeof window === 'undefined') return
  hydrated = true
  recentIds.value = parseStoredToolIds(readStorage(RECENT_KEY), MAX_RECENT)
  favoriteIds.value = parseStoredToolIds(readStorage(FAVORITE_KEY), 24)
}

function resolveTools(ids: string[]): ToolDefinition[] {
  return ids.map((id) => tools.find((tool) => tool.id === id)).filter((tool): tool is ToolDefinition => Boolean(tool))
}

/**
 * 提供浏览器本地的“最近使用”和“收藏工具”能力，无需账号且不上传任何数据。
 */
export function useToolPrefs() {
  ensureHydrated()

  function recordToolByPath(path: string) {
    ensureHydrated()
    const tool = getToolByPath(path)
    if (!tool) return
    recentIds.value = prependRecentToolId(recentIds.value, tool.id, MAX_RECENT)
    writeStorage(RECENT_KEY, recentIds.value)
  }

  function toggleFavorite(toolId: string) {
    ensureHydrated()
    favoriteIds.value = toggleFavoriteToolId(favoriteIds.value, toolId)
    writeStorage(FAVORITE_KEY, favoriteIds.value)
  }

  function isFavorite(toolId: string) {
    return favoriteIds.value.includes(toolId)
  }

  function clearRecent() {
    recentIds.value = []
    writeStorage(RECENT_KEY, [])
  }

  return {
    recentIds,
    favoriteIds,
    getRecentTools: () => resolveTools(recentIds.value),
    getFavoriteTools: () => resolveTools(favoriteIds.value),
    recordToolByPath,
    toggleFavorite,
    isFavorite,
    clearRecent,
  }
}
