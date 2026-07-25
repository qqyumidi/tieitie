# 贴贴 Demo

本地可运行的周边定制印刷平台 Demo（贴纸 / 卡片）。  
「贴贴」寓意贴纸与贴合创意落地。Slogan：**按你所需，生成专属创意**。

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
4. **订单详情** — 查看生产进度：已下单 → 生产中 → 配送中 → 已交付 → 评价  

## AI 生图

优先走本地 **Codex**（复用 `codex login` 的 ChatGPT 登录，经 `codex-imagegen`）：

```bash
# 确保已登录
codex login

# 可选：安装为本地命令（更快）
uv tool install git+https://github.com/jdmnk/codex-imagegen-cli
```

回退顺序：Codex ChatGPT 通道 → `OPENAI_API_KEY` + Codex `image_gen.py` → `GEMINI_API_KEY` → 演示图。

首次生图可能需要 1–2 分钟。

## 技术栈

Next.js 16 · TypeScript · Tailwind CSS 4 · 本地 JSON 文件存储
