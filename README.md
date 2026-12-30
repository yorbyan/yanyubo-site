# yanyubo.com

极简 Astro 5 个人主页 + 实验笔记站。

## 本地预览（不占 C 盘缓存）

```powershell
cd D:\yanyubo-site
$env:npm_config_cache = "D:\caches\npm"
npm install
npm run dev
```

打开浏览器访问 `http://localhost:4321` 即可预览。

## 新增文章

在 `src/content/blog/` 下新建任意 `.md` 文件，顶部加上 Frontmatter 即可自动出现在首页：

```markdown
---
title: "文章标题"
description: "一句话简介"
pubDate: 2026-12-31
tags: ["标签1", "标签2"]
---

正文内容...
```

## 部署到 Cloudflare Pages

1. 把本目录推送到 GitHub 仓库。
2. 在 Cloudflare 控制台进入 **Workers & Pages → Pages → Connect to Git**，选择仓库。
3. 构建预设选 **Astro**（Build command: `npm run build`，Output directory: `dist`）。
4. 部署完成后在 **Custom domains** 绑定 `yanyubo.com`（不会影响 `mcp.yanyubo.com` 隧道）。
