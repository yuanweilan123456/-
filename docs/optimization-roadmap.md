# FileTools (`file-tools.xyz`) 全面优化清单

结合 `/grill-me` 对齐的优先级：**主攻英文海外搜索（高 AdSense RPM）**，按 **流量入口与稳定性 → 性能/LCP → 内容深度与 SEO → 变现优化 → 产品留存与功能拓展** 分阶段推进。

---

## P0：先止血（流量入口与 Cloudflare 稳定性）

1. **排查 Cloudflare `5xx`（`1.74k`，源站为 `0`）**
   - 在 Cloudflare Dashboard → `file-tools.xyz` → 速度 / 流量分析中点开 `5xx` 详情，确认是 `522`、`524`、`525` 还是 `526`。
   - 检查 `SSL/TLS` 加密模式是否为 **完全（严格） / Full (strict)**，并在边缘证书开启 **始终使用 HTTPS**。
2. **排查源站 `4xx`（`5.71k`）**
   - 查看 top 404 URL，区分垃圾扫描（`/wp-admin`、`/.env`、`.php`）和真实旧链接。
   - 在 Cloudflare 安全性 → 自定义规则中拦截明显扫描路径。
3. **把缓存命中率从 `34.75%` 拉到 `85%+`**
   - Cloudflare 规则 → 缓存规则：对 `/assets/*` 和 `/pdfjs/*` 开启「符合缓存条件」+ 边缘 TTL 1 个月以上。
   - 若未来切到 Cloudflare Pages，`public/_headers` 会直接生效。
4. **保持 Cloudflare 速度/安全不误伤抓取与广告**
   - 确认 **Rocket Loader** 已关闭。
   - 确认 **Bot Fight Mode** 关闭，避免误拦 `Googlebot` / `Mediapartners-Google`。
   - 统一主域名：`www.file-tools.xyz` 301 重定向到 `https://file-tools.xyz`。

---

## P1：核心性能与技术 SEO（Core Web Vitals）

- [x] `vite.config.ts` 按重型依赖拆包（`vendor-vue`、`vendor-pdfjs`、`vendor-pdflib`、`vendor-mammoth`、`vendor-docx`、`vendor-docx-preview`、`vendor-html2canvas`、`vendor-jszip`），降低主包体积并提高缓存复用率。
- [x] 新增 `public/_headers` 静态资源缓存与基础安全响应头（不阻断 AdSense）。
- [x] 补齐 `FAQPage`、`Organization`、`WebSite`、`Article` 结构化数据与 `og-image.svg`。
- [x] 修正 `index.html` 中工具数量（28 → 31）。
- [x] 修复首页搜索框因 `Ctrl K` 徽章导致的换行布局问题与深色模式文字对比度。
- [ ] **生成 `1200x630` PNG 社交分享图**（`public/og-image.png`）：兼容 X/Twitter、LinkedIn、Discord 等不支持 SVG 的平台。
- [ ] **在真实浏览器跑 Lighthouse**（移动端）：重点检查 LCP、INP、CLS，特别关注 AdSense 加载前后的布局偏移。
- [ ] **Google Search Console 提交与监控**：提交 `https://file-tools.xyz/sitemap.xml`，追踪已编入索引数、未编入原因、Core Web Vitals 报告与高展示低点击词（优化 Title/Description 提升 CTR）。
- [ ] **外链与品牌信号**：在 Product Hunt、AlternativeTo、Reddit 相关社区（真诚解决问题而非硬广）、GitHub Topic 中建立自然品牌提及和高质量外链。

---

## P2：高搜索意图英文内容扩充（拉高流量 + AdSense RPM）

优先围绕高搜索量、强工具意图、浏览器本地处理有差异化优势的长尾词新增指南页（并和对应工具页双向内链）：

- `compress image to 100kb` / `compress jpg for online forms`
- `convert scanned pdf to word without uploading`
- `merge pdf files securely on iphone and android`
- `pdf to jpg high resolution for printing`
- `remove metadata / check file checksum sha256 online`
- `convert csv to json without server upload`
- `make powerpoint from images quickly`

同时持续优化现有工具页的 `<title>` 和 `meta description`，突出 **free / no upload / private / browser-based** 等高点击率差异化词。

---

## P3：AdSense 变现与合规优化

- [x] 受控 `AdSlot.vue` 组件已接入首页、工具页、指南页（远离上传/转换/下载按钮）。
- [x] 更新中英文隐私政策为当前已投放广告及 CMP 同意机制说明。
- [ ] 在 AdSense 后台创建 3 个自适应展示广告单元，配置 `VITE_AD_SLOT_HOME`、`VITE_AD_SLOT_TOOL`、`VITE_AD_SLOT_GUIDE`。
- [ ] 确认 `https://file-tools.xyz/ads.txt` 状态为 **已授权**。
- [ ] 开启 AdSense **隐私权和消息（Privacy & messaging）** 的 GDPR（欧洲/英国/瑞士）和美国州法规同意弹窗。
- [ ] 若开启自动广告，排除会紧贴操作按钮或严重打断工具流程的全屏/插屏广告。

---

## P4：产品留存与高频工具拓展

- [x] 首页「已收藏 / 最近使用」快捷栏（本地 `localStorage`，零上传）。
- [x] 工具卡片一键收藏星标、`Ctrl+K` / `/` 全局快捷搜索、返回顶部按钮。
- [ ] **PDF 工具拓展**：PDF 转 PNG、PDF 压缩（降采样图片）、图片加水印、PDF 页面裁剪。
- [ ] **图片工具拓展**：按目标体积压缩（如目标 ≤ 100KB / 200KB）、批量重命名、图片裁剪与圆角、EXIF 隐私信息一键清除。
- [ ] **工具页体验增强**：拖拽多文件排序预览、一键复制文本结果（JSON/CSV/Base64/SHA-256）、处理耗时与体积对比百分比徽章。
