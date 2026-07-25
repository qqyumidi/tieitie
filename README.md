# 贴贴 Demo

本地可运行的 IP 周边定制印刷平台 Demo（贴纸 / 卡片）。  
「贴贴」寓意贴纸与贴合创意落地。

## 快速开始

```bash
npm install --cache /tmp/npm-cache-tieitie
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000)

- 账号：`demo`
- 密码：`demo123`

## 演示路径

1. **准备素材** — 默认上传原图；需要时再走 AI 优化 / 生图  
2. **模板定制** — 贴纸 / 卡片模板替换主视觉  
3. **确认下单** — 选设计稿与数量，系统自动匹配生产（无支付、无感选厂）  
4. **订单详情** — 手动推进：已下单 → 生产中 → 配送中 → 已交付 → 评价  

## AI 生图（可选）

设置环境变量后走 Nano Banana Pro（Gemini）：

```bash
export GEMINI_API_KEY=your_key
npm run dev
```

未配置时自动使用演示回退图，流程仍可走通。

## 技术栈

Next.js 16 · TypeScript · Tailwind CSS 4 · 本地 JSON 文件存储
