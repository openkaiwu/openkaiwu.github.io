# AI 时代的开发者工具 · 产品系列展示页

基于 GitHub Pages 的产品系列展示页，展示一整套面向 AI 开发者的工具产品。纯静态 HTML/CSS/JS，无需构建，开箱即用。

## 快速开始

> 品牌名：**开物**，取自《天工开物》，寓意以匠心造物、物尽其用。

1. **替换占位信息**
   - 打开 `index.html`，把「hello@example.com」「你的账号」等占位内容替换成你自己的。
2. **维护产品列表**
   - 打开 `assets/js/products.js`，编辑 `PRODUCTS` 数组即可增删改产品，页面卡片会自动渲染，无需改动 HTML/CSS。
   - 每个产品字段：`name`（名称）、`icon`（图标 emoji）、`category`（分类，用于筛选）、`description`（描述）、`tags`（标签）、`repo`（源码地址）、`demo`（演示地址）、`featured`（是否精选置顶）、`status`（状态：`stable` / `beta` / `experimental`）。
   - 分类筛选标签会自动根据 `category` 字段生成，无需手动配置。

## 页面结构

```
├── 顶部导航       品牌名 + 锚点（产品系列 / 关于我们 / 联系方式）
├── Hero 区       眉标 + 品牌标题 + 简介 + CTA 按钮
├── 精选产品       featured: true 的产品，大卡片置顶展示
├── 产品系列       全部产品 + 分类筛选标签（核心区）
├── 关于我们       介绍 + 数据统计卡片
└── 页脚           联系方式 + 版权信息 + 回到顶部按钮
```

## 交互特性

- 产品**分类筛选**：点击标签平滑过滤卡片
- **滚动显现动画**：卡片进入视口时淡入上移（自动尊重系统的"减弱动态效果"设置）
- 卡片悬停上浮 + 顶部渐变高亮
- 吸顶导航滚动时加深阴影
- **回到顶部**按钮（右下角，滚动后出现）

## 自定义样式

所有配色集中在 `assets/css/style.css` 顶部的 `:root` 变量中，修改 `--primary`、`--accent` 即可更换主题色；`--gradient` 控制渐变。产品图标目前用 emoji 占位，可替换为图片路径或 SVG。

## 部署到 GitHub Pages

站点已部署在组织仓库 **`openkaiwu/openkaiwu.github.io`** 的 `main` 分支，访问地址为 **`https://openkaiwu.github.io/`**（组织根域名）。GitHub 对 `<owner>.github.io` 仓库会自动从 `main` 分支启用 Pages，无需手动配置。

> 说明：组织主页 `github.com/openkaiwu` 由 `.github` 仓库的 `profile/README.md` 驱动，与本站点仓库互不干扰。

推送更新：

```bash
git remote add site https://github.com/openkaiwu/openkaiwu.github.io.git
git push -u site main
```

稍等一两分钟构建完成，即可访问 `https://openkaiwu.github.io/`。

## 目录结构

```
.
├── index.html            # 页面结构（导航 / Hero / 精选 / 产品 / 关于 / 页脚）
├── assets/
│   ├── css/style.css     # 样式（浅色精致主题 + 响应式）
│   ├── js/products.js    # 产品数据（维护产品只需改这里）
│   └── js/main.js        # 渲染与交互逻辑（一般无需修改）
├── favicon.svg           # 网站图标
└── README.md             # 本说明文件
```
