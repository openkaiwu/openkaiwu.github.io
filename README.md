# AI 时代的开发者工具 · 产品系列展示页

基于 GitHub Pages 的产品系列展示页，展示一整套面向 AI 开发者的工具产品。纯静态 HTML/CSS/JS，无需构建，开箱即用。

## 快速开始

> 品牌名：**开物**，取自《天工开物》，寓意以匠心造物、物尽其用。

1. **替换占位信息**
   - 打开 `index.html`，把「你的组织名」「hello@example.com」「你的账号」等占位内容替换成你自己的。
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

有两种常见方式，任选其一。

### 方式一：根目录 + `gh-pages` 分支（推荐）

```bash
# 1. 初始化并提交（如果尚未做）
git init
git add .
git commit -m "init product page"

# 2. 在 GitHub 上新建同名仓库（如 gitpage），然后关联并推送 main 分支
git remote add origin https://github.com/你的组织名/gitpage.git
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

稍等一两分钟，即可访问 `https://你的组织名.github.io/gitpage/`。

### 方式二：`docs/` 目录 + `main` 分支

1. 把 `index.html`、`assets/`、`favicon.svg` 移动到一个 `docs/` 目录下。
2. 在 GitHub 仓库 **Settings → Pages → Source** 中选择 **Deploy from a branch**，**Branch** 选 `main`，目录选 `/docs`，保存即可。

> 提示：修改仓库后重新发布，请到 **Actions** 页面查看构建状态，成功后页面才会更新。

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
