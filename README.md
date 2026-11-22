# 开物 · OpenKaiwu 产品系列页

`https://openkaiwu.github.io/` 的源码。纯静态 HTML / CSS / JS，无构建、无依赖、离线可开，直接部署到 GitHub Pages。

页面展示组织下 5 个真实开源项目，内容取自各自仓库的 README：

| 产品 | 说明 | 形态 |
| --- | --- | --- |
| Rhiza · 根系 | 面向长期协作的上下文工作空间 | Web |
| NetScope | Windows 端口管理与可视化网络诊断 | Windows |
| AI Hub | 自部署的 AI 额度看板与跨端便笺 | Web / Android / Windows |
| DouyinIngest | 抖音采集、转写与 Word 交付流水线 | CLI |
| OOTD · 明天穿什么 | 本地衣橱与穿搭推荐 | Android |

## 目录结构

```
.
├── index.html              # 页面骨架（导航 / Hero / 产品 / 原则 / 关于 / 页脚 / 详情弹层）
├── assets/
│   ├── css/style.css       # 全部样式；设计变量集中在 :root 与 [data-theme="dark"]
│   ├── js/products.js      # 产品数据（增删改产品只改这里）
│   ├── js/app.js           # 渲染、筛选、搜索、详情弹层、主题切换
│   └── img/                # 产品截图（来自各项目仓库）与分享图
├── favicon.svg
└── README.md
```

## 维护产品

只改 `assets/js/products.js` 中的 `PRODUCTS` 数组，页面会自动生成卡片、筛选计数和详情页。

```js
{
  id: "netscope",                 // 唯一标识，同时用于分享链接 #p-netscope
  name: "NetScope",
  cn: "网络与性能透视",
  tagline: "谁占了端口，谁拖慢了电脑",   // 卡片上一句话
  category: "系统与网络",          // 卡片右上角分类
  platforms: ["Windows"],         // 参与筛选：Windows / Web / Android / CLI
  status: { label: "预发布", tone: "beta" },  // tone: stable | beta | preview
  version: "v1.1.0",
  summary: "详情页导语",
  highlights: ["能力名：一句说明", "..."],   // 详情页「它能做什么」，冒号前的部分会加粗
  stack: ["C#", "WPF"],
  limits: "当前边界（如实说明做不到什么）",
  cover: "assets/img/netscope-port.jpg",
  coverFit: "desktop",            // desktop | phone | terminal
  shots: [{ src: "assets/img/xxx.jpg", caption: "截图说明" }],
  links: { repo: "...", download: "...", docs: "..." }  // 后两项可省略
}
```

`coverFit` 决定封面形态：`desktop` 直接铺满；`phone` 以手机框形式居中裁切；`terminal` 用 `coverTerminal` 里的真实命令渲染终端窗口（无需图片）。

新增平台时，同步在文件末尾的 `PLATFORM_FILTERS` 里加一项，筛选按钮与计数会自动更新。

## 页面交互

- **平台筛选**：按运行形态过滤，按钮上显示各平台产品数
- **搜索**：匹配名称、副名、简介、技术栈与能力条目；按 `/` 快速聚焦
- **产品详情**：点击卡片任意位置打开原生 `<dialog>`，含多张截图切换、能力清单、技术栈、当前边界与下载链接
- **深链**：`https://openkaiwu.github.io/#p-netscope` 可直接打开某个产品的详情
- **明暗主题**：右上角切换，默认跟随系统，选择记录在 `localStorage`
- **无障碍**：跳转链接、可见焦点环、键盘可达、`prefers-reduced-motion` 下自动降级

## 本地预览

```bash
python -m http.server 4321
# 打开 http://127.0.0.1:4321/
```

也可以直接双击 `index.html`（全部资源本地化，无 fetch 请求）。

## 部署

站点部署在组织仓库 `openkaiwu/openkaiwu.github.io` 的 `main` 分支，GitHub 会自动从 `main` 构建 Pages，无需额外配置。

```bash
git add -A
git commit -m "更新产品系列页"
git push origin main
```

推送后一两分钟生效：<https://openkaiwu.github.io/>

## 设计说明

- 配色取自「纸 + 墨 + 朱砂」：暖纸底 `#f7f4ee`、墨黑文字、朱砂 `#b23a28` 作强调；深色模式为同结构的暗色版本
- 正文使用系统字体栈（含中文），不加载第三方字体，首屏无外部请求
- 截图均来自各项目仓库的实拍界面，压缩为 JPEG（合计约 1MB）并本地存放
- 页面文案只描述仓库里真实存在的能力；「当前边界」一栏如实写明各产品的限制
