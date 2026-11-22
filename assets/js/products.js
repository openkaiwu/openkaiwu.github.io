/* ============================================================
   开物 · 产品数据
   ------------------------------------------------------------
   这里只放「GitHub 上真实存在」的项目。
   字段说明：
   - id         锚点标识（唯一）
   - name       产品名
   - cn         中文名 / 副名
   - tagline    一句话卖点
   - category   用途分类（卡片上展示，不参与筛选）
   - platforms  运行形态：Windows / Web / Android / CLI
   - status     上架状态：{ label, tone } tone = stable | beta | preview
   - summary    两句话介绍（详情页）
   - highlights 核心能力，逐条来自 README
   - stack      技术栈
   - limits     当前边界（如实说明）
   - cover      封面图；coverFit = desktop | phone | terminal
   - shots      详情页截图（{ src, caption }）
   - links      repo / download / docs
   ============================================================ */

const PRODUCTS = [
  {
    id: "rhiza",
    name: "Rhiza",
    cn: "根系",
    tagline: "让 AI 理解你正在推进的整件事",
    category: "AI 协作",
    platforms: ["Web"],
    status: { label: "早期预览", tone: "preview" },
    version: "Early Preview",
    summary:
      "把线性聊天变成可分支、可组合、可追溯的工作网络。每次模型调用都会冻结一份上下文凭证，模型读取了什么，终于说得清。",
    highlights: [
      "分支对话：从任意消息或选中文字开一条支线，结论成型后选择性合并回主线",
      "工作图谱：讨论、来源、引用与合并关系构成可导航的图，支持搜索、缩放与布局持久化",
      "显式上下文：Auto / Assisted / Strict 三种模式，可固定、移除或排除具体节点、片段与文件",
      "上下文凭证：每次调用留下不可变的 Context Manifest，记录模型、来源版本、选择理由与排除项",
      "多工作空间：按项目隔离讨论与上下文，附活动时间线与执行历史",
      "多供应商：接入多个 OpenAI 兼容服务，按任务切换模型"
    ],
    stack: ["TypeScript", "React", "SQLite", "PostgreSQL"],
    limits:
      "单机、单用户的早期版本：尚无账号、团队协作与跨设备同步；多模型协作、自动化工作流与导入导出仍在路线图上。",
    cover: "assets/img/rhiza-graph.jpg",
    coverFit: "desktop",
    shots: [
      { src: "assets/img/rhiza-graph.jpg", caption: "对话图谱：可见节点与它们之间的引用关系" },
      { src: "assets/img/rhiza-context.jpg", caption: "一次回答的上下文账本：用了什么、为什么用、排除了什么" }
    ],
    links: {
      repo: "https://github.com/openkaiwu/Rhiza-Dev",
      docs: "https://github.com/openkaiwu/Rhiza-Dev#readme"
    },
    featured: true
  },
  {
    id: "netscope",
    name: "NetScope",
    cn: "网络与性能透视",
    tagline: "谁占了端口，谁拖慢了电脑",
    category: "系统与网络",
    platforms: ["Windows"],
    status: { label: "预发布", tone: "beta" },
    version: "v1.1.0",
    summary:
      "面向 Windows 10/11 的端口管理与可视化网络诊断工具。端口、诊断、性能三条工作线，每个结论都附带证据与可信度。",
    highlights: [
      "端口工作台：实时读取 TCP/UDP 的 IPv4 与 IPv6 绑定，定位 PID 与进程，内置 100+ 条中文用途说明",
      "端口百科：IANA 注册表加离线快照，未占用的端口也能查到用途与暴露风险",
      "网络诊断：本机 → 网卡 → IP/DHCP → 网关 → DNS → 互联网，逐节点给状态、证据与建议",
      "真实测速：自适应上下行、负载延迟与 Bufferbloat 分级，单次流量上限约 62MB，结果不落盘",
      "性能归因：常驻采样与事件前后 30 秒上下文，五步归因链可回放，周/月报告可导出 Markdown",
      "受控干预：结束进程给出五级建议与本地审计，全部由你点击确认，永不自动执行"
    ],
    stack: ["C#", "WPF", ".NET", "SQLite", "PDH"],
    limits:
      "1.1.0 为未签名的预发布版本，安装时可能触发 SmartScreen 提示；不含路由追踪、MTU 与逐进程带宽排行。无账号、无遥测、无抓包驱动。",
    cover: "assets/img/netscope-port.jpg",
    coverFit: "desktop",
    shots: [
      { src: "assets/img/netscope-port.jpg", caption: "端口工作台：实时占用、端口光谱与 7 天占用史" },
      { src: "assets/img/netscope-perf.jpg", caption: "性能记录：响应性评分、高影响进程与卡顿标记" },
      { src: "assets/img/netscope-diag.jpg", caption: "网络诊断：七段链路逐节点状态与证据" },
      { src: "assets/img/netscope-insights.jpg", caption: "Insights：把 7–30 天的长期行为摊开看" }
    ],
    links: {
      repo: "https://github.com/openkaiwu/NetScope",
      download: "https://github.com/openkaiwu/NetScope/releases/tag/v1.1.0",
      docs: "https://github.com/openkaiwu/NetScope/tree/main/docs"
    },
    featured: true
  },
  {
    id: "aihub",
    name: "AI Hub",
    cn: "额度与便笺",
    tagline: "电脑与手机共享的 AI 工作空间",
    category: "效率与自托管",
    platforms: ["Web", "Android", "Windows"],
    status: { label: "早期", tone: "preview" },
    version: "M0 Foundation",
    summary:
      "自部署的 AI 额度看板与跨端便笺。手机记下的一行字，回到电脑接着写；配额用到哪、还能撑多久，一眼看清。",
    highlights: [
      "跨端便笺：离线保存、持久队列、版本冲突处理与幂等重试",
      "额度看板：手工登记与在线看板、提醒规则、通知与历史记录",
      "Codex 接入：本机真实额度采集，专用且可撤销的连接，Web/PWA 与 Flutter 同步展示",
      "设备与账户：独立设备授权与撤销，access/refresh 轮换及审计",
      "自部署：单二进制内嵌 Web，PostgreSQL，可选 Docker + Caddy，外网强制 HTTPS"
    ],
    stack: ["Go", "React", "PostgreSQL", "Flutter", "Docker"],
    limits:
      "M0 Foundation 阶段：增量同步目前只覆盖便笺；其他 Provider 的自动采集、手机后台通知与多人协作仍在后续阶段。",
    cover: "assets/img/aihub-desktop.jpg",
    coverFit: "desktop",
    shots: [
      { src: "assets/img/aihub-desktop.jpg", caption: "跨端便笺：离线可写，联网后补传" },
      { src: "assets/img/aihub-advisor.jpg", caption: "额度节奏助手：多用/慢用建议与重置提醒" }
    ],
    links: {
      repo: "https://github.com/openkaiwu/AI-dashboard",
      docs: "https://github.com/openkaiwu/AI-dashboard/blob/main/docs/USAGE_ZH.md"
    },
    featured: false
  },
  {
    id: "douyin",
    name: "DouyinIngest",
    cn: "抖音内容流水线",
    tagline: "从热门视频到逐字稿，再到一份 Word",
    category: "内容生产",
    platforms: ["CLI"],
    status: { label: "可用", tone: "stable" },
    version: "v0.4.0",
    summary:
      "面向 Agent 的抖音内容工作流：按点赞量取 Top N，下载、转写、校正、改写，最后交付一份固定模板的 Word。",
    highlights: [
      "按赞取料：监听接口响应自动识别作品结构，按 digg_count 排序取 Top N，不写死 URL",
      "本地转写：faster-whisper 生成逐字稿，模型在首次使用时按需下载",
      "文案改写：短视频文案与口播稿改写，保留原意与语气",
      "固定交付：按模板生成 Word 文档，直接归档",
      "Agent 接入：提供 Claude Code / Codex 可安装的 Skills",
      "全程本地：Playwright 扫码登录，采集、转写与交付都在本机完成"
    ],
    stack: ["Python", "Playwright", "faster-whisper", "Pydantic", "python-docx"],
    limits:
      "依赖抖音页面结构，接口变动时需要更新解析逻辑；需要自备 FFmpeg，首次转写会下载所选 Whisper 模型。",
    cover: null,
    coverFit: "terminal",
    coverTerminal: [
      ["$", "douyin-ingest setup --profile agent"],
      ["$", "douyin-ingest doctor --profile agent"],
      ["$", "douyin-ingest 'https://v.douyin.com/xxxx/' --json"]
    ],
    shots: [],
    links: {
      repo: "https://github.com/openkaiwu/douyin-ingest",
      docs: "https://github.com/openkaiwu/douyin-ingest#readme"
    },
    featured: false
  },
  {
    id: "ootd",
    name: "OOTD",
    cn: "明天穿什么",
    tagline: "把衣橱装进手机，明天交给你决定",
    category: "生活",
    platforms: ["Android"],
    status: { label: "预览版", tone: "beta" },
    version: "v0.1.10",
    summary:
      "本地衣橱与穿搭推荐的 Android 应用。按天气、场合与风格，每天给出三套搭配；喜欢就留下，穿过就记一笔。",
    highlights: [
      "本地衣橱：相机或相册导入，衣物识别辅助，分类与收藏管理",
      "天气感知：定位与城市搜索，按当天天气给出建议",
      "每日三套：结合场合与风格条件生成推荐，可喜欢/不喜欢、保存",
      "穿着历史：记录与批量管理，回看这套衣服多久没穿",
      "个性化：主题、多语言、AI 助手配置、数据导入导出与本地诊断"
    ],
    stack: ["Vue 3", "UniApp", "TypeScript", "Java", "Vite"],
    limits:
      "Android 预览版，本地签名包；上架应用商店前需替换包名、签名与隐私政策。最低支持 Android 8.0（API 26）。",
    cover: "assets/img/ootd-home.jpg",
    coverFit: "phone",
    shots: [
      { src: "assets/img/ootd-home.jpg", caption: "首页：天气、衣橱入口与今日灵感" },
      { src: "assets/img/ootd-outfits.jpg", caption: "穿搭：每日三套与穿过的记录" }
    ],
    links: {
      repo: "https://github.com/openkaiwu/OOTD",
      download: "https://github.com/openkaiwu/OOTD/releases/tag/v0.1.10",
      docs: "https://github.com/openkaiwu/OOTD/blob/main/BUILD_AND_RUN.md"
    },
    featured: false
  }
];

const PLATFORM_FILTERS = [
  { key: "all", label: "全部" },
  { key: "Windows", label: "Windows" },
  { key: "Web", label: "Web" },
  { key: "Android", label: "Android" },
  { key: "CLI", label: "CLI" }
];
