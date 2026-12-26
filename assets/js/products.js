/* ============================================================
   开物 · 产品数据
   ------------------------------------------------------------
   产品资料来自发布页与项目文档。介绍页可以不提供外部链接。
   字段说明：
   - id         锚点标识（唯一）
   - name       产品名
   - cn         中文名 / 副名
   - tagline    一句话卖点
   - category   用途分类（卡片上展示，不参与筛选）
   - group      目录按用途筛选，多个产品可以同组
   - platforms  运行形态，见 PLATFORM_FILTERS
   - status     上架状态：{ label, tone } tone = stable | beta | preview
   - summary    两句话介绍（详情页）
   - highlights 核心能力，逐条来自 README
   - stack      技术栈
   - limits     当前边界（如实说明）
   - cover      封面图，coverFit = desktop | phone | terminal | clocks
   - shots      详情页截图（{ src, caption }）
   - links      可选，未公开的地址不填入数据
   ============================================================ */

const PRODUCTS = [
  {
    id: "rhiza",
    group: "AI 与效率",
    name: "Rhiza",
    cn: "根系",
    tagline: "从一句话分出新讨论，回看每次回答用过哪些材料",
    category: "AI 协作",
    platforms: ["Web"],
    status: { label: "早期预览", tone: "preview" },
    version: "Early Preview",
    summary:
      "在项目图谱里把相关对话连起来。选中一段话就能另开讨论，回到主线后，可以核对模型回答时读到了哪些记录和文件。",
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
    }
  },
  {
    id: "netscope",
    group: "系统与网络",
    name: "NetScope",
    cn: "网络与性能透视",
    tagline: "查找占用端口的进程，定位电脑卡顿的时段",
    category: "系统与网络",
    platforms: ["Windows", "macOS", "Linux", "CLI"],
    status: { label: "可用", tone: "stable" },
    version: "桌面 1.8.0 / CLI 1.9.0",
    summary:
      "程序提示端口被占用时，输入端口号就能查到对应进程。桌面版把端口、进程和网络状态放在一起，命令行版也能在没有桌面环境的服务器上运行。",
    highlights: [
      "按端口号查找进程，按内存占用查看进程列表。",
      "在桌面版检查网络连接，逐项查看网卡、网关和 DNS 的状态。",
      "在 Windows 上标记卡顿时刻，回看前后的资源占用和进程变化。",
      "在 Linux 或 macOS 终端中搜索、暂停刷新，或将结果输出为 JSON。"
    ],
    stack: ["C#", "WPF", ".NET", "SQLite", "PDH"],
    limits:
      "桌面版适用于 Windows 和 macOS，Mac 桌面版仍在预览中。命令行版支持使用 glibc 的 Linux 发行版和 macOS 14 及以上版本。GPU 监测与历史记录仅在 Windows 版提供。",
    cover: "assets/img/netscope-port.jpg",
    coverFit: "desktop",
    shots: [
      { src: "assets/img/netscope-port.jpg", caption: "端口工作台：实时占用、端口光谱与 7 天占用史" },
      { src: "assets/img/netscope-perf.jpg", caption: "性能记录：响应性评分、高影响进程与卡顿标记" },
      { src: "assets/img/netscope-diag.jpg", caption: "网络诊断：七段链路逐节点状态与证据" },
      { src: "assets/img/netscope-insights.jpg", caption: "Insights：把 7–30 天的长期行为摊开看" }
    ]
  },
  {
    id: "aihub",
    group: "AI 与效率",
    name: "AI Hub",
    cn: "AI 额度管理",
    tagline: "看清还剩多少额度，找出用量增长最快的时段",
    category: "效率与自托管",
    platforms: ["Windows", "macOS", "Linux", "Android", "Web"],
    status: { label: "可用", tone: "stable" },
    version: "v1.2.10",
    summary:
      "把 Codex、Cursor 等工具的额度和提醒集中到一个看板。想知道这周为什么用得更快，可以把两段时间的记录放在一起，逐小时查看变化。",
    highlights: [
      "通过桌面采集器读取 Codex 与 Cursor 的额度记录，查看剩余量和重置时间。",
      "对比两期消耗，定位高峰和增幅最大的时段。最近七天可展开到小时。",
      "设置提醒规则，在 Android 手机上查看通知和离线记录。",
      "电脑和手机之间同步便笺，断网时也可以继续记录。"
    ],
    stack: ["Go", "React", "PostgreSQL", "Flutter", "Docker"],
    limits:
      "Windows、Android 和 Web 当前为 1.2.10，macOS 与 Linux 为 1.2.0。手机后台检查受系统调度影响，提醒可能延迟。",
    cover: "assets/img/aihub-desktop.jpg",
    coverFit: "desktop",
    shots: [
      { src: "assets/img/aihub-desktop.jpg", caption: "跨端便笺：离线可写，联网后补传" },
      { src: "assets/img/aihub-advisor.jpg", caption: "额度节奏助手：多用/慢用建议与重置提醒" }
    ]
  },
  {
    id: "douyin",
    group: "摄影与内容",
    name: "DouyinIngest",
    cn: "抖音内容流水线",
    tagline: "在本机转写抖音视频，整理成 Word 文档",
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
    }
  },
  {
    id: "ootd",
    group: "日常生活",
    name: "OOTD",
    cn: "明天穿什么",
    tagline: "按天气和场合，从自己的衣橱搭配明天的穿着",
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
    }
  },
  {
    id: "monitorbar",
    group: "系统与网络",
    name: "MonitorBar",
    cn: "显示器管理",
    tagline: "从菜单栏或托盘调节亮度与色温，切换画面模式",
    category: "桌面工具",
    platforms: ["macOS", "Windows"],
    status: { label: "可用", tone: "stable" },
    version: "v2.0.4",
    summary:
      "白天办公、晚上阅读，点开 Mac 菜单栏或 Windows 托盘就能切换显示设置。接上多台显示器时，可以选中其中一台单独调节。",
    highlights: [
      "调节亮度、色温和画面模式。支持 DDC/CI 的显示器还可以调节硬件背光。",
      "在支持的设备上切换输入源、调节音量，或在 Windows 上查看和切换 HDR。",
      "查看每天的亮屏与活跃时长，把最近 60 天的记录导出为 CSV。",
      "用专注和休息计时器安排离开屏幕的时间。"
    ],
    stack: ["Go", "MyGo", "DDC/CI"],
    limits:
      "适用于 macOS 13 及以上版本和 Windows 10/11 x64。输入源和音量控制取决于显示器支持的接口，HDR 开关还需要系统与当前显示输出支持。",
    cover: "assets/img/monitorbar-picture.png",
    coverFit: "desktop",
    shots: [
      { src: "assets/img/monitorbar-picture.png", caption: "画面调节面板中的亮度、色温和 HDR 开关" },
      { src: "assets/img/monitorbar-overview.png", caption: "显示器概览与输入源选择" }
    ]
  },
  {
    id: "local-memory-hub",
    group: "AI 与效率",
    name: "Local Memory Hub",
    cn: "长期记忆",
    tagline: "保存项目原文和摘要，下次对话从上次的进度继续",
    category: "知识管理",
    platforms: ["Windows"],
    status: { label: "可用", tone: "stable" },
    version: "v1.3.0",
    summary:
      "给每个项目留一份简短的进度摘要，同时保留完整记录。重新开始工作时，先看上次的结论和下一步，需要细节时再读原文。",
    highlights: [
      "在首页查看本地记忆条数，通过分类、星标和全文搜索找到旧记录。",
      "并排编辑核心版与完整版，从原文选出目标、结论和下一步。",
      "导入、导出或备份记忆库，在本机管理历史记录。",
      "可选配只读 MCP 阅读器，让 Codex 先检索核心版，再按需分段读取全文。"
    ],
    stack: ["TypeScript", ".NET", "WebView2", "MCP"],
    limits:
      "桌面版需要 Windows x64 和 WebView2。接入 Codex 后，阅读器返回的内容可能进入模型上下文，请按需选择记忆库。",
    cover: "assets/img/memory-editor.png",
    coverFit: "desktop",
    shots: [
      { src: "assets/img/memory-editor.png", caption: "记忆库中的示例项目记录" },
      { src: "assets/img/memory-extract.png", caption: "预览准备提取到核心版的内容" },
      { src: "assets/img/memory-home.png", caption: "首页显示本地记忆总数" }
    ]
  },
  {
    id: "timezone",
    group: "日常生活",
    name: "时区切换",
    cn: "Time Zone",
    tagline: "在北京时间和洛杉矶时间之间一键切换手机时区",
    category: "日常工具",
    platforms: ["Android"],
    status: { label: "待实机验证", tone: "preview" },
    version: "v1.0.2",
    summary:
      "点一下洛杉矶或中国大陆，助手就会打开手机设置，切换系统时区并核对结果。下次往返两地时，无需再翻找设置菜单。",
    highlights: [
      "按洛杉矶当地的夏令时规则自动调整时差。",
      "切换时关闭自动时区，保留系统自动校时。",
      "无需 Root 或联网。操作过程中可返回应用或锁屏中止。"
    ],
    stack: ["Java", "Android", "无障碍服务"],
    limits:
      "需要 Android 11 及以上版本。首次使用请开启无障碍助手，操作时保持解锁。厂商设置界面可能不同，自动切换仍需在目标手机上验证。",
    coverFit: "clocks",
    shots: []
  },
  {
    id: "camera-atlas",
    group: "摄影与内容",
    name: "相机和镜头大全",
    cn: "Camera Atlas",
    tagline: "并排看参数，按实物比例比较机身大小",
    category: "摄影器材",
    platforms: ["Windows", "Android", "Web"],
    status: { label: "可用", tone: "stable" },
    version: "v1.16.0",
    summary:
      "想知道哪台相机更适合随身带，可以把候选机型按相同比例排在一起，看正面宽度，也看机身厚度。资料库收录 723 款相机和 1,035 款镜头。",
    highlights: [
      "按品牌、画幅、卡口和重量筛选器材，查看参数与产品图。",
      "有 806 款器材支持实物比例对比，可按拍摄角度筛选。",
      "在电脑上导出 PNG 或 SVG 尺寸图，在手机上固定左侧机型、切换右侧候选。",
      "用 Windows 或 Android 客户端离线查阅资料，联网后可同步更新。"
    ],
    stack: ["JavaScript", "C#", "Java", "WebView2"],
    limits:
      "各型号可用的对比角度取决于已收录的图片。打印实物比例图册时请选择 100% 缩放，并先用直尺核对页底刻度。",
    cover: "assets/img/camera-atlas.png",
    coverFit: "desktop",
    shots: [
      { src: "assets/img/camera-atlas.png", caption: "同一比例下的多机型、多角度对比" },
      { src: "assets/img/camera-pocket.png", caption: "并排比较便携相机的正面尺寸" },
      { src: "assets/img/camera-mobile.png", caption: "手机上的实机尺寸对比" }
    ]
  },
  {
    id: "photovault",
    group: "摄影与内容",
    name: "PhotoVault",
    cn: "光影档案库",
    tagline: "把多块硬盘的照片放到同一条时间线，原片留在原处",
    category: "照片管理",
    platforms: ["Windows"],
    status: { label: "可用", tone: "stable" },
    version: "v2.1.3",
    summary:
      "照片散落在电脑和旧硬盘里，也能按拍摄日期一起浏览。添加照片目录后，可用中文描述画面来找图，再核对同一张照片保存在哪些位置。",
    highlights: [
      "扫描多个目录，按年月浏览和归档照片，可为备份盘设置保护。",
      "在本机建立索引并用中文搜图，按需开启人物识别和文字识别。",
      "按文件内容查重，逐项确认要保留的照片副本。",
      "对照相似照片，查看构图和细节差异。"
    ],
    stack: ["C#", "SQLite", "ONNX Runtime", "WebView2"],
    limits:
      "需要 Windows 10/11 x64 和 WebView2。完全重复的文件须经手动确认才会尝试移入回收站。资料库备份不含照片，请单独备份原片。",
    cover: "assets/img/photovault-dark.png",
    coverFit: "desktop",
    shots: [
      { src: "assets/img/photovault-dark.png", caption: "深色模式下按日期浏览示例图库" },
      { src: "assets/img/photovault-timeline.png", caption: "浅色模式下查看时间线与重复副本数" }
    ]
  }
];

const PLATFORM_FILTERS = [
  { key: "all", label: "全部" },
  { key: "Windows", label: "Windows" },
  { key: "macOS", label: "macOS" },
  { key: "Linux", label: "Linux" },
  { key: "Web", label: "Web" },
  { key: "Android", label: "Android" },
  { key: "CLI", label: "CLI" }
];
