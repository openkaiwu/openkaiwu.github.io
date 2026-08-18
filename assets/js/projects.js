/* ============================================================
   项目数据文件 —— 只需编辑这个文件即可增删改项目
   ============================================================
   每个项目是一个对象，字段说明：
   - name        项目名称（必填）
   - description 项目一句话描述（必填）
   - tags        技术标签数组，如 ["JavaScript", "Node.js"]（可留空 []）
   - repo        GitHub 仓库地址（可选，不填则不显示“源码”链接）
   - demo        在线演示地址（可选，不填则不显示“演示”链接）

   示例：把下面任一项目改成你自己的即可，直接增删对象即可。
   ============================================================ */

const PROJECTS = [
  {
    name: "示例项目一",
    description: "这是占位示例项目，请把 name 和 description 改成你的真实项目信息，并替换 repo / demo 链接。",
    tags: ["JavaScript", "GitHub Pages"],
    repo: "https://github.com/你的用户名/你的仓库",
    demo: "https://你的用户名.github.io/你的仓库"
  },
  {
    name: "示例项目二",
    description: "这是一个简单的命令行小工具，用来演示如何给项目打标签。把 tags 数组改成项目的实际技术栈即可。",
    tags: ["Python", "CLI"],
    repo: "https://github.com/你的用户名/你的仓库",
    demo: ""
  },
  {
    name: "示例项目三",
    description: "没有在线演示的项目可以不填 demo 字段，这样卡片只会显示“源码”链接。",
    tags: ["Vue", "前端"],
    repo: "https://github.com/你的用户名/你的仓库",
    demo: ""
  },
  {
    name: "示例项目四",
    description: "这个项目同时有源码和在线演示，会显示两个链接。如果你想放截图或封面，也可以自行扩展 HTML 模板。",
    tags: ["React", "Vite"],
    repo: "https://github.com/你的用户名/你的仓库",
    demo: "https://你的用户名.github.io/你的仓库"
  },
  {
    name: "示例项目五",
    description: "删除不想要的项目，直接删掉对应的对象即可；想加新项目，复制一个对象粘贴并修改。",
    tags: ["Go", "后端"],
    repo: "https://github.com/你的用户名/你的仓库",
    demo: ""
  },
  {
    name: "示例项目六",
    description: "最后留一个位置，方便你后续补充更多作品。保持数组以逗号分隔即可。",
    tags: ["Flutter", "App"],
    repo: "https://github.com/你的用户名/你的仓库",
    demo: ""
  }
];
