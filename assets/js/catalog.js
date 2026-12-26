/* 产品目录的搜索词和兼容提示。版本和系统条件以 products.js 的使用须知为准。
 * search 只处理本页数据，不存储搜索记录，也不推断当前设备。
 */
const Catalog = (() => {
  "use strict";

  // 单个平台的简短标签用于卡片。未选平台时，详情给出跨平台摘要。
  const guide = {
    rhiza: {
      example: "给对话开分支",
      words: "分支 分叉 支线 对话 聊天 讨论 上下文 引用 溯源 分出 分成 拆分 新讨论 回答 材料 主线 分支讨论 历史聊天记录 工作图谱 对话树 对话图谱 对话记录 聊天记录 工作网络 知识图谱 对话分支 项目图谱 引用来源 合并 节点 追溯",
      overview: "Web 早期预览，仅供单机单用户使用，暂不支持跨设备同步。",
      Web: { label: "Web · 单机使用" }
    },
    netscope: {
      features: [
        { match: /gpu|显卡/, platforms: ["Windows"], label: "GPU 监测" },
        { match: /卡顿|历史记录|回看|很卡|卡住|卡死|变慢|很慢|卡了|卡机|电脑卡|为什么卡/, platforms: ["Windows"], label: "卡顿回看" },
        { match: /网卡|网关|dns|网络诊断/, platforms: ["Windows", "macOS"], label: "桌面网络诊断" }
      ],
      example: "排查卡顿",
      modifiers: "被谁 谁 被 占了 占 是谁 谁在用 用着 在用 哪个程序 哪个进程 情况 时段 时间段 导出 输出 json",
      words: "端口 进程 占用 卡顿 性能 卡死 很卡 卡了 卡机 变慢 很慢 卡住 网络 网络连接 诊断 网卡 监测 负载 内存 资源占用 端口号 占用率 端口被占 电脑卡 为什么卡 历史记录 回看 卡顿时段 网关 pid gpu 显卡 dns 网络诊断 导出json 输出json",
      overview: "Windows 有桌面版，macOS 桌面版处于预览阶段。Linux 仅提供命令行版，需 glibc。",
      Windows: { label: "Windows · 桌面版", version: "桌面 1.8.0", note: "支持 GPU 监测和卡顿历史回看。" },
      macOS: { label: "macOS · 桌面版预览中", version: "桌面 1.8.0 / CLI 1.9.0", status: "桌面预览", note: "命令行版需 macOS 14 或更新版本。GPU 监测和历史记录仅限 Windows。" },
      Linux: { label: "Linux · 仅命令行版", version: "CLI 1.9.0", note: "需要使用 glibc 的发行版。Linux 不提供图形界面，截图展示的是桌面版。" },
      CLI: { label: "CLI · Linux / macOS", version: "CLI 1.9.0", note: "支持采用 glibc 的 Linux 和 macOS 14 及以上版本。截图展示的是桌面版。" }
    },
    aihub: {
      example: "查看 AI 用量",
      words: "ai 额度 配额 余额 用量 消耗 剩余 余量 用了 用掉 还剩 限额 用完 使用量 token tokens 额度提醒 提醒 重置 重置时间 通知 高峰 用量对比 用量统计 趋势 时段 采集器 便笺 同步便笺 codex cursor",
      overview: "Windows、Android 和 Web 为 1.2.10，macOS 和 Linux 为 1.2.0。",
      Windows: { label: "Windows", version: "v1.2.10" },
      Android: { label: "Android", version: "v1.2.10", note: "后台提醒可能受系统调度影响而延迟。" },
      Web: { label: "Web", version: "v1.2.10" },
      macOS: { label: "macOS", version: "v1.2.0" },
      Linux: { label: "Linux", version: "v1.2.0" }
    },
    douyin: {
      example: "视频转文字",
      modifiers: "生成 转成 转为 变成 整理成 导出 提取 成 到 做成",
      words: "抖音 短视频 视频 转文字 转写 转成文字 视频转文本 文本 转文本 生成文字 提取文字 提取文案 生成文档 转录 文字 文案 抖音链接 口播稿 逐字稿 热门视频 转word 文档 word whisper",
      overview: "命令行工具，需自备 FFmpeg。首次转写会下载 Whisper 模型。",
      CLI: { label: "CLI · 需要 FFmpeg" }
    },
    ootd: {
      example: "明天穿什么",
      words: "衣物 适合穿 穿衣 穿搭 穿什么 穿啥 挑衣服 根据天气 衣柜 衣橱 衣服 搭配 怎么穿 今天天气 天气 穿着 穿衣服 配衣服",
      overview: "需要 Android 8.0 或更新版本，当前为预览版。",
      Android: { label: "Android 8.0+", min: 8 }
    },
    monitorbar: {
      features: [{ match: /hdr/, platforms: ["Windows"], label: "HDR 开关" }],
      example: "调亮度",
      modifiers: "外接 外置 降低 提高 调低 调高 屏 低点 高点",
      words: "屏幕 显示器 外接显示器 外接屏幕 外接屏 外屏 显示屏 多屏 亮度 背光 色温 调暗 调亮 太亮 太暗 好暗 好亮 变亮 变暗 刺眼 亮屏 活跃时长 画面模式 屏幕时间 屏幕使用时间 屏幕使用时长 亮屏时间 亮屏时长 用眼时间 休息提醒 输入源 音量 hdr ddc/ci 专注计时 休息计时",
      overview: "支持 macOS 13 及以上版本和 Windows 10/11 x64。硬件背光调节需显示器支持 DDC/CI。",
      Windows: { label: "Windows 10/11 x64", min: 10, note: "硬件背光调节需 DDC/CI，HDR 开关需系统与显示输出支持。" },
      macOS: { label: "macOS 13+", min: 13, note: "硬件背光调节需 DDC/CI。HDR 开关仅在 Windows 版提供。" }
    },
    "local-memory-hub": {
      example: "找回项目进度",
      words: "记忆 本地记忆 长期记忆 项目记录 原文 项目进度 进度 进度摘要 对话进度 整理记忆 历史记忆 摘要 记住 恢复 找回 上次 聊到哪 做到哪 接着做 继续 备份 记忆库 项目 codex mcp",
      overview: "需要 Windows x64 和 WebView2。接入 Codex 时，可按需选择要读取的记忆库。",
      Windows: { label: "Windows x64 · WebView2" }
    },
    timezone: {
      example: "切换时区",
      words: "切换时区 时区 时差 自动切换 一键切换 切换时间 换时区 夏令时 北京 北京时间 洛杉矶 美国时间 美西时间 国内时间 系统时间",
      overview: "需要 Android 11 或更新版本和无障碍权限。自动切换仍需在目标手机上验证。",
      Android: { label: "Android 11+", min: 11 }
    },
    "camera-atlas": {
      example: "对比相机大小",
      features: [{ match: /离线/, platforms: ["Windows", "Android"], label: "离线查阅" }],
      modifiers: "离线 查阅 并排 看看 一比一",
      words: "相机 机身 摄影器材 镜头 单反 微单 相机机身 参数 规格 尺寸 大小 多大 厚度 重量 尺寸对比 体积 画幅 实物 机型 离线查阅 型号 卡口 比例 对比 比较 器材",
      overview: "Windows 和 Android 客户端支持离线查阅，也可使用网页版。可对比的角度因机型而异。",
      Windows: { label: "Windows · 支持离线" },
      Android: { label: "Android · 支持离线" },
      Web: { label: "Web · 浏览器访问", note: "需要离线查阅时，请使用 Windows 或 Android 客户端。" }
    },
    photovault: {
      example: "整理旧照片",
      modifiers: "去掉 删除 删掉 删 清除 清掉 一样 一模一样 重复的 多余 批量 拍过 拍摄 识别 盘里",
      words: "图片 照片 旧照片 相片 相册 图库 相库 硬盘 旧硬盘 多块硬盘 多个硬盘 相同 重复 去重 查重 重复项 重复文件 文件查重 文件去重 找照片 清理 相似 副本 归档 归类 整理 筛选 人物识别 文字识别 索引 扫描 搜图 找图 中文搜图 中文 时间线 按时间 按日期 按年月",
      overview: "需要 Windows 10/11 x64 和 WebView2。查重结果需手动确认，原片请单独备份。",
      Windows: { label: "Windows 10/11 x64 · WebView2", min: 10 }
    }
  };


  const normalize = text => text.normalize("NFKC").toLowerCase().trim();
  const squash = text => normalize(text).replace(/[\s_-]+/g, "");
  const clean = text => normalize(text).replace(/[，,。？！?!、：:;；“”"‘’'（）()\s]+/g, " ").trim();
  // 只认完整的平台词。例如 WebView2 是 Windows 组件，不把它当成 Web。
  const systems = {
    Windows: /(?<![a-z])(?:windows|win)(?:[\s-]*(\d{1,2})(?:\.\d+)?(?![.\d])(?:\s*(?:x64|64位))?)?(?![a-z0-9])|微软电脑/gi,
    macOS: /(?<![a-z])(?:mac(?:\s*os|book(?:\s*(?:pro|air))?)?|苹果电脑)(?:\s*(\d{1,2})(?:\.\d+)?(?![.\d]))?(?![a-z0-9])/gi,
    Linux: /(?<![a-z])linux(?![a-z])/gi,
    Android: /(?<![a-z])(?:android|安卓)(?:\s*(\d{1,2})(?:\.\d+)?(?![.\d]))?(?![a-z0-9])/gi,
    Web: /(?<![a-z])web(?![a-z])|网页(?:版)?|浏览器版/gi,
    CLI: /(?<![a-z])cli(?![a-z])|命令行(?:版)?|终端版/gi,
    iOS: /(?<![a-z])(?:ios|iphone|ipados|ipad)(?![a-z])|苹果手机/gi
  };
  function parse(raw) {
    const platforms = [], versions = {};
    let remainder = raw.normalize("NFKC");
    for (const [key, pattern] of Object.entries(systems)) {
      remainder = remainder.replace(pattern, (match, version) => {
        if (!platforms.includes(key)) platforms.push(key);
        if (typeof version === "string" && version) versions[key] = Number(version);
        return " ";
      });
    }
    if (platforms.length) {
      remainder = remainder.replace(/在\s+上/g, "").replace(/^\s*(?:上|端(?!口)|版)(?:的)?/, "")
        .replace(/\s+/g, " ").trim();
      // “支持 Windows 和 Mac 的工具”只有限制平台的意思。
      const rest = squash(clean(remainder)).replace(/有没有|有哪些|有什么|能不能|可不可以|可以|适合|同时|支持|能用|使用|可用|运行|电脑|手机|系统|工具|产品|软件|应用|平台|都|上|的|吗|有|和|与|版|端(?!口)|[+/&]/g, "");
      if (!rest) remainder = "";
    }
    return {platforms, versions, query: clean(remainder), remainder: remainder.trim()};
  }

  const fillers = ("请问 麻烦 教我 请帮忙 我想 我需要 我想要 我在 有没有 有什么 能不能 可不可以 可以 请 帮我 帮忙 想要 想找 如何 怎么样 怎么 为什么 怎样 知道 想知道 以前 最近 以前的 一点 哪个 哪款 哪种 哪些 什么 多少 一下 一种 一款 一个 一些 推荐 有吗 用什么 软件 工具 应用 程序 功能 支持 适合 使用 电脑 手机 上面 里面 下的 " +
    "查询 查看 查找 检查 看看 排查 找出 调节 调整 设置 切换 控制 管理 对比 比较 了解 显示 检测 搜索 统计 监控 监测 帮助 解决 到底 总是 经常 突然 一直 有点 太多 好多 很多 太 老是 老 这么 怎么办 今天 明天 这周 每天 每日 还有 还剩 还有多少 剩多少 还剩多少 " +
    "我 你 的 了 里 在 下 上 把 对 给 是 有 想 要 能 可 和 与 用 来 吗 呢 版 查 调 找 看 出 从 到 开 的话 按 个 点").split(/\s+/);
  const records = PRODUCTS.map(product => {
    const p = product, info = guide[p.id];
    const names = [p.name, p.cn, p.id].map(squash);
    const builds = p.platforms.map(key => info?.[key]?.version || p.version);
    const fields = [p.name, p.cn, p.id, p.tagline, p.category, p.group, p.summary, p.status.label,
      ...builds, ...p.stack, ...p.highlights, ...p.platforms, info?.example || "", info?.words || ""].join(" ");
    const words = [...names, ...normalize(info?.words || "").split(" "), ...p.stack.map(squash)];
    return {product, names, text: normalize(fields), words: [...new Set(words.filter(w => w.length > 1))],
      modifiers: info?.modifiers?.split(/\s+/) || []};
  });

  // 口语搜索要求命中产品词，而且整句能由相关词和常用语气词解释。
  // 例如“整理旧照片”能命中，“剪辑照片”不会仅因为有“照片”就命中。
  function covers(query, record) {
    const used = new Uint8Array(query.length);
    const mark = word => {
      let found = false;
      for (let i = query.indexOf(word); i !== -1; i = query.indexOf(word, i + 1)) {
        used.fill(1, i, i + word.length);
        found = true;
      }
      return found;
    };
    let relevant = false;
    for (const w of record.words) if (mark(w)) relevant = true;
    if (!relevant) return false;
    for (const w of record.modifiers) mark(w);
    for (const w of fillers) mark(w);
    return used.every(Boolean);
  }

  function score(record, q) {
    if (!q) return 1;
    const key = squash(q);
    if (key && record.names.includes(key)) return 100;
    if (key && record.names.some(name => name.includes(key))) return 75;
    if (q.split(" ").every(word => record.text.includes(word))) return 50;
    // 含端口号的问句仍是在找端口工具，数字本身不参与产品匹配。
    const task = key.includes("端口") ? key.replace(/\d{1,5}/g, "") : key;
    return task && covers(task, record) ? 35 : 0;
  }

  function search(raw) {
    const parsed = parse(raw);
    const {platforms, versions, query} = parsed;
    const ranked = records.map(r => ({p: r.product, rank: score(r, query)}))
      .filter(hit => hit.rank && (!raw.trim() || query || platforms.length))
      .sort((a, b) => b.rank - a.rank);
    // 精确命中产品名时，避免分词后又命中其他产品。
    const hits = ranked.filter(hit => ranked[0].rank < 100 || hit.rank === 100).map(hit => hit.p);
    // 详情随浏览历史保存兼容提示的键，不写入原始搜索内容。
    const features = {};
    const keyText = squash(query);
    for (const p of hits) {
      const limit = guide[p.id]?.features?.find(f => f.match.test(keyText));
      if (limit) features[p.id] = limit.label;
    }
    const build = query.match(/\bv?(\d+\.\d+\.\d+)\b/)?.[1];
    function reason(p, key) {
      if (key === "all") return "";
      const info = guide[p.id], requirement = info?.[key];
      const feature = info?.features?.find(f => f.match.test(keyText) && !f.platforms.includes(key));
      if (feature) return p.name + " 的" + feature.label + "仅支持 " + feature.platforms.join("、");
      if (!p.platforms.includes(key)) return p.name + " 目前" + (p.platforms.length === 1 ? "仅" : "") +
        "支持 " + p.platforms.join("、");
      if (versions[key] < requirement?.min) return p.name + " 需要 " + requirement.label;
      if (p.id === "netscope" && (key === "CLI" || platforms.includes("CLI"))) {
        if (key === "Windows" || platforms.includes("Windows")) return "NetScope 命令行版仅支持 Linux 和 macOS";
        if (versions.macOS < 14) return "NetScope 命令行版需要 macOS 14 或更高版本";
      }
      if (build && !(requirement?.version || p.version).includes(build)) {
        return p.name + " 在 " + key + " 上的版本为 " + (requirement?.version || p.version);
      }
      return "";
    }
    const supported = (p, key) => !reason(p, key);
    const matches = hits.filter(p => platforms.every(key => supported(p, key)));
    return {...parsed, hits, supported, reason, matches, features};
  }

  function support(p, platform, features = {}) {
    const info = guide[p.id];
    const feature = platform === "all" && info?.features?.find(f => f.label === features[p.id]);
    const featureLabel = feature && feature.label + " · " +
      (feature.platforms.length === 1 ? "仅 " : "") + feature.platforms.join(" / ");
    if (feature && feature.platforms.length === 1) platform = feature.platforms[0];
    const selected = info?.[platform];
    const label = selected?.label || p.platforms.join(" · ");
    const terminal = p.id === "netscope" && (platform === "CLI" || platform === "Linux");
    const version = selected?.version || p.version;
    const summary = selected?.note || info?.overview || p.limits;
    return {
      title: featureLabel || (selected ? label : "运行要求"),
      label: featureLabel || (p.id === "aihub" && selected ? label + " · " + version : label),
      version: !selected && p.id === "aihub" ? "版本因平台而异" : version,
      status: selected?.status ? {label: selected.status, tone: "preview"} : p.status,
      summary, selected: Boolean(selected || feature), statusInLabel: Boolean(selected?.status), terminal,
      tagline: terminal ? "按端口查进程，暂停刷新或将结果导出为 JSON" :
        p.id === "netscope" && platform === "macOS" ? "查找占用端口的进程，检查网络连接和网卡状态" : p.tagline
    };
  }
  // 让每个恢复操作走实际的查询流程，按钮数量和点击后的结果保持一致。
  function select(result, {platform, group}) {
    return result.matches.filter(p => (group === "all" || p.group === group) && result.supported(p, platform));
  }

  function recovery(state, result) {
    const {q, group, platform} = state;
    const platformOn = platform !== "all", groupOn = group !== "all";
    const options = [];
    const offer = (label, change, example = false) => {
      const next = {...state, ...change};
      const count = select("q" in change ? search(change.q) : result, next).length;
      if (count) options.push({label: example ? label : label + " · " + count + " 款", change});
    };

    if (result.matches.length) {
      if (platformOn) offer("不限平台", {platform: "all"});
      if (groupOn) offer("不限用途", {group: "all"});
      const both = options.length === 0;
      if (both) offer("不限平台和用途", {platform: "all", group: "all"});
      if (!q) return {
        title: platform + " 下暂无“" + group + "”工具",
        text: "可以保留平台或用途，试试另一种组合。", options
      };

      const p = result.matches.length === 1 ? result.matches[0] : null;
      const why = p && result.reason(p, platform);
      const title = why || (p ? p.name + " 属于“" + p.group + "”" : "当前筛选条件下没有匹配的工具");
      const text = both ? "平台和用途都与结果不符。可保留搜索词，同时放宽这两个条件。" :
        why ? "当前选择了 " + platform + "。取消平台筛选后，搜索词会保留。" :
        p ? "当前用途是“" + group + "”。取消用途筛选后，搜索词会保留。" :
          "试着放宽筛选条件，保留当前搜索。";
      return {title, text, options};
    }

    if (result.platforms.length && result.hits.length) {
      const {platforms, remainder} = result;
      const p = result.hits.length === 1 ? result.hits[0] : null;
      const why = p && platforms.map(key => result.reason(p, key)).find(Boolean);
      const label = platforms.map(k => k + (result.versions[k] ? " " + result.versions[k] : "")).join("、");
      const title = why || (platforms.includes("iOS") ? "目录暂未收录 iOS 版" :
        "没有同时符合这些平台要求的工具");
      const text = "搜索中包含 " + label + "。" + (remainder ?
        "可以去掉平台要求，查看能完成这项任务的工具。" : "试试其他平台，或浏览现有工具。");
      offer(remainder ? "移除搜索中的平台" : "清空搜索", {q: remainder});
      if (!options.length) {
        if (platformOn) offer("不限平台", {q: remainder, platform: "all"});
        if (groupOn) offer("不限用途", {q: remainder, group: "all"});
      }
      if (!options.length) offer("只按任务搜索", {q: remainder, platform: "all", group: "all"});
      return {title, text, options};
    }

    // 未知词优先提供原筛选内可用的任务，其次保留平台，只移除冲突的用途。
    const implicit = result.platforms.length === 1 && result.platforms[0] !== "iOS" ? result.platforms[0] : "all";
    const target = platformOn ? platform : implicit;
    const base = search("");
    let pool = select(base, {platform: target, group});
    const relaxGroup = !pool.length;
    if (relaxGroup) pool = select(base, {platform: target, group: "all"});
    const taskText = squash(result.query);
    const relevance = p => (guide[p.id]?.words.split(" ") || [])
      .reduce((n, word) => taskText.includes(word) ? n + word.length : n, 0);
    pool.sort((a, b) => relevance(b) - relevance(a));
    for (const p of pool) {
      const task = p.id === "netscope" && target !== "all" && target !== "Windows" ?
        "查端口" : guide[p.id]?.example || p.name;
      const change = {q: task};
      if (relaxGroup) change.group = "all";
      if (target !== platform) change.platform = target;
      offer(task, change, true);
      if (options.length === 3) break;
    }
    const chars = Array.from(q);
    return {
      title: "没找到“" + (chars.length > 36 ? chars.slice(0, 35).join("") + "…" : q) + "”",
      text: relaxGroup ? "当前平台与用途没有交集。选择示例会保留 " + target + "，取消用途筛选。" :
        target !== "all" ? "试试这些适用于 " + target + " 的任务。" :
          groupOn ? "试试这些属于“" + group + "”的任务。" : "试着描述想做的事，或直接输入产品名。",
      options, examples: true
    };
  }

  return {search, select, support, recovery};
})();
