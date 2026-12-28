export type AdPlacement = 'home' | 'tool' | 'guide'

export interface AdSlotConfig {
  enabled: boolean
  client: string
  slot: string
}

/**
 * 默认的 Google AdSense 发布商 ID，与 index.html 和 public/ads.txt 保持一致。
 */
const DEFAULT_AD_CLIENT = 'ca-pub-9947178424375704'

/**
 * 读取并规范化广告位环境变量，避免空白字符串被误判为有效配置。
 */
function normalizeEnvValue(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

/**
 * 根据广告位名称返回最终生效的 AdSense 配置。
 * 只有同时具备有效的 client 与 slot ID 时才启用手动广告位渲染。
 */
export function resolveAdConfig(placement: AdPlacement, env: Record<string, unknown> = import.meta.env): AdSlotConfig {
  const client = normalizeEnvValue(env.VITE_ADSENSE_CLIENT) || DEFAULT_AD_CLIENT
  const slotMap: Record<AdPlacement, string> = {
    home: normalizeEnvValue(env.VITE_AD_SLOT_HOME),
    tool: normalizeEnvValue(env.VITE_AD_SLOT_TOOL),
    guide: normalizeEnvValue(env.VITE_AD_SLOT_GUIDE),
  }
  const slot = slotMap[placement]

  return {
    enabled: Boolean(client && slot),
    client,
    slot,
  }
}
