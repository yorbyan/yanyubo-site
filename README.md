# yorbyan.com

日系杂志留白风的 Astro 5 个人主页 + 实验笔记站。

## 本地预览（不占 C 盘缓存）

```powershell
cd D:\yanyubo-site
$env:npm_config_cache = "D:\caches\npm"
npm install
npm run dev
```

打开浏览器访问 `http://localhost:4321` 即可预览。

## 新增文章

在 `src/content/blog/` 下新建任意 `.md` 文件，顶部加上 Frontmatter 即可自动出现在首页（阅读时间自动计算）：

```markdown
---
title: "文章标题"
description: "一句话简介"
pubDate: 2026-12-31
tags: ["标签1", "标签2"]
---

正文内容...
```

## 更换个人头像

将图片放到 `public/avatar.jpg`（或 `.png`），然后把 `src/pages/index.astro` 中 `.monogram-card` 里的文字徽标替换为 `<img src="/avatar.jpg" alt="YAN" class="avatar-img" />` 并加上 `object-fit: cover` 即可。

## 部署到 Cloudflare Workers

1. 推送改动到 GitHub 仓库 `yorbyan/yanyubo-site`（Cloudflare 会自动触发构建与发布）。
2. 如需首次关联，在 Cloudflare 控制台进入 **Workers & Pages → 创建应用程序 → 导入 Git 仓库**，选择 `yorbyan/yanyubo-site`。
3. 构建命令：`npm run build`；部署命令：`npx -y wrangler deploy --assets=./dist --name=yanyubo-site --compatibility-date=2026-12-01`。
4. 在项目 **Domains** 标签页绑定主域名 `yorbyan.com`（不会影响 `mcp.yanyubo.com` 隧道）。
