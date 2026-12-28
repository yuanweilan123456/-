# Google AdSense 投放与配置指南

站点已集成受控的 `AdSlot` 组件（`src/components/AdSlot.vue`）和配置解析模块（`src/config/ads.ts`）。在未填入真实的 `slot ID` 前，手动广告位不会渲染空框，避免出现低质量占位或 AdSense 报错。

## 1. 创建广告单元并配置环境变量

在 Google AdSense 后台 **广告 → 按广告单元** 中创建自适应展示广告单元，然后把获得的数字 Slot ID 配置到构建环境变量（如 GitHub Actions / 托管平台环境变量）或本地 `.env` 文件中：

- `VITE_ADSENSE_CLIENT`：发布商 ID，默认 `ca-pub-9947178424375704`
- `VITE_AD_SLOT_HOME`：首页工具目录与原则说明之间的横向广告位
- `VITE_AD_SLOT_TOOL`：工具页操作区下方、相关工具之前的广告位
- `VITE_AD_SLOT_GUIDE`：指南页正文结尾、相关指南之前的广告位
- `VITE_CONTACT_EMAIL`（可选）：在 `/contact` 页面展示的直接联系邮箱

参考仓库根目录下的 `.env.example`。

## 2. 已接入的广告位位置

所有手动广告位均远离上传、转换和下载按钮，预留 `min-height` 以降低 CLS（累积布局偏移），并带有清晰的 `Advertisement` / `广告` 标签：

- `src/views/ToolboxView.vue`：`placement="home"`
- `src/views/ToolLandingView.vue`：`placement="tool"`
- `src/views/FileToolView.vue`：`placement="tool"`
- `src/views/DocumentConvertView.vue`：`placement="tool"`
- `src/views/GuideView.vue`：`placement="guide"`

## 3. AdSense 后台必查项

1. **ads.txt 状态**：确认 `https://file-tools.xyz/ads.txt` 状态为“已授权”。
2. **隐私权和消息（CMP）**：针对欧洲经济区、英国、瑞士及美国部分州，启用 GDPR / 美国州法规同意消息。
3. **自动广告控制**：若同时开启自动广告，建议排除或减少插屏/全屏及会紧贴上传、下载按钮的广告位置，避免误点击风险。
4. **隐私政策同步**：`src/views/PolicyView.vue` 已更新为当前已接入 Google AdSense 广告与 CMP 同意机制的说明。
