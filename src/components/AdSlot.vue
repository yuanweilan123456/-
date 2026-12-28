<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { resolveAdConfig, type AdPlacement } from '../config/ads'

declare global {
  interface Window {
    adsbygoogle?: unknown[]
  }
}

const props = withDefaults(
  defineProps<{
    placement: AdPlacement
    format?: 'auto' | 'horizontal' | 'rectangle'
    minHeight?: number
  }>(),
  {
    format: 'auto',
    minHeight: 120,
  },
)

const { locale } = useI18n()
const isZh = computed(() => locale.value === 'zh')
const config = computed(() => resolveAdConfig(props.placement))
const adElementRef = ref<HTMLElement | null>(null)

const label = computed(() => (isZh.value ? '广告' : 'Advertisement'))

/**
 * 在广告位挂载后安全触发 AdSense 填充，避免重复 push 或拦截器异常影响主流程。
 */
function requestAd() {
  const element = adElementRef.value
  if (!config.value.enabled || !element) return
  if (element.dataset.adsbygoogleStatus) return

  try {
    window.adsbygoogle = window.adsbygoogle || []
    window.adsbygoogle.push({})
  } catch {
    // 广告拦截器或网络异常不应影响文件工具核心功能
  }
}

onMounted(() => {
  requestAd()
})
</script>

<template>
  <aside v-if="config.enabled" class="ad-slot" :class="`ad-slot-${placement}`" role="complementary" :aria-label="label">
    <p class="ad-slot-label">{{ label }}</p>
    <div class="ad-slot-frame" :style="{ minHeight: `${minHeight}px` }">
      <ins
        ref="adElementRef"
        class="adsbygoogle"
        style="display: block"
        :data-ad-client="config.client"
        :data-ad-slot="config.slot"
        :data-ad-format="format"
        data-full-width-responsive="true"
      ></ins>
    </div>
  </aside>
</template>

<style scoped>
.ad-slot {
  margin: 40px 0;
  padding: 16px 20px 20px;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: color-mix(in srgb, var(--surface-muted) 45%, var(--surface));
}

.ad-slot-label {
  margin: 0 0 12px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
  text-align: center;
}

.ad-slot-frame {
  width: 100%;
  overflow: hidden;
  border-radius: 10px;
}

@media (max-width: 640px) {
  .ad-slot {
    margin: 28px 0;
    padding: 12px 12px 16px;
    border-radius: 12px;
  }
}
</style>
