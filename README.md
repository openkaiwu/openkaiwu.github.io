# 我的 GitHub 项目汇总页

基于 GitHub Pages 的个人项目展示页，纯静态 HTML/CSS/JS，无需构建，开箱即用。

## 快速开始

1. **替换个人信息**
   - 打开 `index.html`，把「你的名字」「你的用户名」「you@example.com」等占位内容替换成你自己的。
2. **维护项目列表**
   - 打开 `assets/js/projects.js`，编辑 `PROJECTS` 数组即可增删改项目，卡片会自动渲染，无需改动 HTML/CSS。
   - 每个项目字段：`name`（名称）、`description`（描述）、`tags`（技术标签数组）、`repo`（源码地址）、`demo`（演示地址）。后两项可不填。

## 部署到 GitHub Pages

有两种常见方式，任选其一。

### 方式一：根目录 + `gh-pages` 分支（推荐）

```bash
# 1. 初始化并提交（如果尚未做）
git init
git add .
git commit -m "init project page"

# 2. 在 GitHub 上新建同名仓库（如 gitpage），然后关联并推送 main 分支
git remote add origin https://github.com/你的用户名/gitpage.git
git branch -M main
git push -u origin main

# 3. 创建 gh-pages 分支并推送
git checkout -b gh-pages
git push -u origin gh-pages
git checkout main
```

然后在 GitHub 仓库页面：

1. 进入 **Settings → Pages**
2. **Source** 选择 **Deploy from a branch**
3. **Branch** 选择 `gh-pages`，目录选择 `/ (root)`
4. 点击 **Save**

稍等一两分钟，即可访问 `https://你的用户名.github.io/gitpage/`。

### 方式二：`docs/` 目录 + `main` 分支

1. 把 `index.html`、`assets/`、`favicon.svg` 移动到一个 `docs/` 目录下。
2. 在 GitHub 仓库 **Settings → Pages → Source** 中选择 **Deploy from a branch**，**Branch** 选 `main`，目录选 `/docs`，保存即可。

> 提示：修改仓库后重新发布，请到 **Actions** 页面查看构建状态，成功后页面才会更新。

## 自定义样式

所有配色集中在 `assets/css/style.css` 顶部的 `:root` 变量中，修改 `--color-primary` 即可更换主题色。

## 目录结构

```
.
├── index.html          # 页面结构（导航 / 简介 / 项目列表 / 页脚）
├── assets/
│   ├── css/style.css   # 样式（浅色主题 + 响应式网格）
│   ├── js/projects.js  # 项目数据（维护项目只需改这里）
│   └── js/main.js      # 渲染逻辑（一般无需修改）
├── favicon.svg         # 网站图标
└── README.md           # 本说明文件
```
