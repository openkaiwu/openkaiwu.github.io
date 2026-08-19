/* ============================================================
   产品数据文件 —— 维护产品只需编辑这个文件
   ============================================================
   每个产品是一个对象，字段说明：
   - name        产品名称（必填）
   - icon        图标（emoji 占位，可换成 SVG/图片路径）
   - category    所属分类（必填，用于筛选，自动生成筛选标签）
   - description 一句话描述（必填）
   - tags        技术标签数组（可选 []）
   - repo        GitHub 仓库地址（可选，不填不显示"源码"）
   - demo        在线演示地址（可选，不填不显示"演示"）
   - featured    是否精选置顶（true 显示在"精选产品"大卡片区）
   - status      状态：stable（稳定）/ beta（Beta）/ experimental（实验）

   示例：下面 8 个均为占位产品，直接修改或增删即可。
   ============================================================ */

const PRODUCTS = [
  {
    name: "OrbitFlow",
    icon: "🛰️",
    category: "LLM 与 Agent",
    description: "AI Agent 编排平台：用可视化工作流把大模型、工具与记忆串联起来，快速搭建多智能体应用。",
    tags: ["Python", "LangGraph", "FastAPI"],
    repo: "https://github.com/openkaiwu/你的仓库",
    demo: "https://openkaiwu.github.io/你的仓库",
    featured: true,
    status: "stable"
  },
  {
    name: "CopilotKit 助手",
    icon: "🧑‍💻",
    category: "代码助手",
    description: "智能代码补全与审查助手，深度集成主流编辑器，让 AI 理解你的项目上下文。",
    tags: ["TypeScript", "VSCode", "LSP"],
    repo: "https://github.com/openkaiwu/你的仓库",
    demo: "",
    featured: true,
    status: "beta"
  },
  {
    name: "DataPilot",
    icon: "📊",
    category: "数据与 AI",
    description: "数据管道与 AI 分析一体化工具，用自然语言完成数据清洗、建模与可视化。",
    tags: ["Python", "DuckDB", "dbt"],
    repo: "https://github.com/openkaiwu/你的仓库",
    demo: "https://openkaiwu.github.io/你的仓库",
    featured: true,
    status: "stable"
  },
  {
    name: "PromptForge",
    icon: "🛠️",
    category: "LLM 与 Agent",
    description: "提示词设计与版本管理工具，支持模板、变量与一键对比评测。",
    tags: ["Web", "Markdown", "Git"],
    repo: "https://github.com/openkaiwu/你的仓库",
    demo: "",
    featured: false,
    status: "stable"
  },
  {
    name: "ModelHub",
    icon: "🗂️",
    category: "基础设施",
    description: "模型与密钥统一管理平台，自托管部署，让团队共享一套模型网关。",
    tags: ["Go", "Docker", "自托管"],
    repo: "https://github.com/openkaiwu/你的仓库",
    demo: "",
    featured: false,
    status: "beta"
  },
  {
    name: "DevCLI",
    icon: "⌨️",
    category: "开发效率",
    description: "开发者命令行工具箱，把常用 AI 能力封装成一个个可组合的 CLI 命令。",
    tags: ["Rust", "CLI", "TUI"],
    repo: "https://github.com/openkaiwu/你的仓库",
    demo: "",
    featured: false,
    status: "stable"
  },
  {
    name: "DocGen",
    icon: "📄",
    category: "开发效率",
    description: "代码文档自动生成：根据源码与提交记录，自动产出 README、API 文档和更新日志。",
    tags: ["Python", "LLM", "Markdown"],
    repo: "https://github.com/openkaiwu/你的仓库",
    demo: "",
    featured: false,
    status: "experimental"
  },
  {
    name: "EvalLab",
    icon: "🧪",
    category: "LLM 与 Agent",
    description: "模型评测与回归测试平台，把评估用例纳入 CI，每次迭代自动跑分。",
    tags: ["Python", "Evals", "CI"],
    repo: "https://github.com/openkaiwu/你的仓库",
    demo: "",
    featured: false,
    status: "beta"
  }
];
