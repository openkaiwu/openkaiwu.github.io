# 开物 · OpenKaiwu 产品系列页

`https://openkaiwu.github.io/` 的源码。纯静态 HTML / CSS / JS，无构建、无依赖、离线可开，直接部署到 GitHub Pages。

页面展示 10 款产品，功能与平台信息来自产品发布页和项目文档。产品详情可以独立展示。公开的「源码与下载」区只链接 Rhiza、DouyinIngest 和 OOTD 的 GitHub 项目。其余七款保留产品介绍，独立下载站的地址不写入本站。

| 产品 | 说明 | 形态 |
| --- | --- | --- |
| Rhiza · 根系 | 面向长期协作的上下文工作空间 | Web |
| NetScope | 端口、进程和系统状态监测 | Windows / macOS / Linux / CLI |
| AI Hub | AI 额度看板、用量趋势和提醒 | Windows / macOS / Linux / Android / Web |
| DouyinIngest | 抖音采集、转写与 Word 交付流水线 | CLI |
| OOTD · 明天穿什么 | 本地衣橱与穿搭推荐 | Android |
| MonitorBar | 显示器调节与屏幕时间 | macOS / Windows |
| Local Memory Hub · 长期记忆 | 本地记忆库与只读检索 | Windows |
| 时区切换 | 北京与洛杉矶系统时区切换 | Android |
| 相机和镜头大全 | 器材资料与实物比例对比 | Windows / Android / Web |
| PhotoVault · 光影档案库 | 跨盘时间线、中文搜图与查重 | Windows |

## 目录结构

```
.
├── index.html              # 页面骨架（导航 / Hero / 产品 / 原则 / 关于 / 页脚 / 详情弹层）
├── assets/
│   ├── css/style.css       # 全部样式；设计变量集中在 :root 与 [data-theme="dark"]
│   ├── fonts/              # 本地标题字体和许可文本
│   ├── js/products.js      # 产品数据、用途和平台筛选项
│   ├── js/app.js           # 渲染、筛选、搜索、详情弹层、主题切换
│   └── img/                # 产品截图、插画与分享图
├── favicon.svg
└── README.md
```

## 维护产品

修改 `assets/js/products.js` 中的 `PRODUCTS` 数组，页面会自动生成卡片、筛选计数和详情页。同步更新 `index.html` 中的无脚本列表、静态计数和分享摘要。更新公开项目的发行链接时，一并检查 `#community` 区块和组织主页。

```js
{
  id: "netscope",                 // 唯一标识，同时用于分享链接 #p-netscope
  name: "NetScope",
  cn: "网络与性能透视",
  tagline: "谁占了端口，谁拖慢了电脑",   // 卡片上一句话
  category: "系统与网络",          // 详情里的分类
  group: "系统与网络",             // 目录用途筛选，同一组使用相同名称
  platforms: ["Windows", "macOS", "Linux", "CLI"],
  status: { label: "可用", tone: "stable" },  // tone: stable | beta | preview
  version: "桌面 1.8.0 / CLI 1.9.0",
  summary: "详情页导语",
  highlights: ["能力名：一句说明", "..."],   // 详情页「它能做什么」，冒号前的部分会加粗
  stack: ["C#", "WPF"],
  limits: "当前边界（如实说明做不到什么）",
  cover: "assets/img/netscope-port.jpg",
  coverFit: "desktop",            // desktop | phone | terminal
  shots: [{ src: "assets/img/xxx.jpg", caption: "截图说明" }],
  // links 是可选项。仅填写需要公开的 repo、download 或 docs 地址。
}
```

`coverFit` 支持四种封面。桌面截图用 `desktop`，手机截图用 `phone`，终端示例用 `terminal` 和 `coverTerminal`。时区切换的 `clocks` 封面通过浏览器在本机显示两地时间。

新增平台时，同步在文件末尾的 `PLATFORM_FILTERS` 里加一项，筛选按钮与计数会自动更新。

## 页面交互

- **产品目录** 支持画廊和列表两种视图，浏览器在本地记住选择。屏幕宽度不超过 700px 时，平台筛选改用下拉菜单。
- **筛选** 选中条件后可一键重置搜索、平台和用途。用途来自产品的 `group` 字段。选择用途或输入关键词后，平台数量随结果更新。详情页可在当前结果内切换产品。
- **插画与字体** 首页和关于区使用两幅由 ImageGen 生成的木刻风插画。标题使用本地托管的 [Noto Serif SC](https://fonts.google.com/noto/specimen/Noto+Serif+SC) 700 中文字形子集，附有 [SIL Open Font License 1.1](assets/fonts/OFL.txt)。标题增加新字时需同步更新字体子集，未覆盖的字形使用系统宋体。
- **搜索**：匹配名称、副名、简介、技术栈与能力条目；按 `/` 快速聚焦
- **产品详情** 支持切换、放大截图，按左右方向键翻看，按 Esc 逐层关闭。详情保留功能、技术栈、使用须知和可选的外部链接。
- **图标** 使用 Lucide 图标库。图标内嵌在 `index.html` 中，产品图标的 ID 为 `ic-产品标识`。许可见 [Lucide 许可](assets/lucide-LICENSE.txt)。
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

- 配色取自「素纸 + 松墨 + 青黛」：纸白底 `#fafbf9`（首屏与原则区纸色 `#f4f6f3`）、带绿调的近墨文字 `#172523`、青黛 `#21584f` 作强调；深色模式以青黑 `#101716` 为底、`#9bcdbf` 作强调
- 首页与关于区的两幅木刻插画由 ImageGen 生成，仅在样式中对 `.print` 做 `grayscale(1)` 完全去色，保留版画线条；真实产品截图保持原色
- 正文使用系统字体栈（含中文），标题使用本地托管的 Noto Serif SC 子集，不加载第三方网络字体，首屏无外部请求
- 产品截图以 JPEG 和 PNG 格式随站点本地存放，展示时保留原色。
- 产品详情中的‘使用须知’说明平台要求和功能限制。
