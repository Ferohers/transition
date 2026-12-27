const common$9 = {
  on: "开",
  off: "关",
  cancel: "取消",
  save: "保存",
  close: "关闭",
  back: "上一步",
  next: "下一步",
  finish: "完成",
  saving: "保存中…",
  copy: "复制",
  "delete": "删除",
  hide: "隐藏",
  show: "显示",
  search: "搜索",
  tokens: "令牌",
  restarting: "重启中…",
  add: "添加",
  errorDetail: "详情：{{detail}}",
  "continue": "继续"
};
const commandBar$9 = {
  free: "自由",
  skill: "/技能",
  quick: "快捷",
  placeholder: "输入命令",
  placeholderBusy: "Ada 正在工作中…",
  placeholderBlocked: "Ada 需要你…",
  send: "发送",
  busyNote: "Ada 正在使用工具。可以排队或暂停。",
  blockedNote: "需要批准。"
};
const blockedBanner$9 = {
  needsYou: "需要你"
};
const costHud$9 = {
  spendCap: "支出上限",
  none: "无",
  usd: "USD",
  off: "（关）",
  thisSession: "本次会话 {{usd}}",
  thisSessionWithCap: "本次会话 {{usd}} / {{cap}}",
  audioTokens: "输入 {{input}} · 输出 {{output}} 语音令牌",
  overCap: "已超出支出上限——该收尾了。",
  nearCap: "即将达到支出上限。",
  lastSession: "上次会话：{{usd}}",
  noSession: "没有进行中的语音会话。",
  compactTitle: "本次会话 {{count}} 个语音音频令牌",
  tok: "tok"
};
const badge$9 = {
  idle: "空闲",
  thinking: "工作中",
  working: "工作中",
  waiting: "等待中",
  blocked: "需要你",
  success: "完成",
  ghost: "已退出",
  compacting: "压缩中",
  looping: "循环中",
  typing: "你的草稿"
};
const agentControl$9 = {
  deliveryPaused: "队列消息已暂停投递（整个楼层）",
  halting: "正在此步骤结束后停止…",
  steersQueued: "有 {{count}} 条笔记等待处理",
  steerPlaceholder: "给该智能体发送一条笔记…（在其下一轮作为上下文到达，不会输入到它的终端）",
  steer: "引导",
  flashResumed: "已重新允许使用工具",
  flashPaused: "已阻止后续调用的工具",
  flashHalt: "将在当前步骤结束后停止",
  flashSteer: "笔记已排队，将在其下一轮到达",
  allowTools: "允许工具",
  allowToolsTip: "归还它的工具。智能体会保留会话并从中断处继续。",
  allowToolsAria: "重新允许工具",
  blockTools: "阻止工具",
  blockToolsTip: "智能体会继续思考并与你对话，但在你再次允许之前无法读取、写入或运行任何内容。立即生效，且可撤销。",
  blockToolsAria: "阻止该智能体使用工具",
  stopAfterStep: "在本步骤后停止",
  stopAfterStepTip: "让它完成当前步骤后再停止。进程与会话都会保留，因此“重启”和“继续”可以恢复它。若要直接结束进程，请使用 ✕。",
  stopAfterStepAria: "在当前步骤后停止该智能体",
  steerTip: "在该智能体的下一轮边界交给它一条笔记。不会打断它当前正在做的事，也不会输入到它的终端。",
  steerAria: "给该智能体发送一条笔记"
};
const agentCard$9 = {
  boss: "老板",
  contextTitle: "上下文：{{used}} / {{limit}} 令牌（{{pct}}%）",
  contextGaugeTitle: "上下文指示条——智能体上报活动后开始填充",
  doingTasks: "正在执行 {{count}} 项任务——点击查看",
  doingTasksPlural: "正在执行 {{count}} 项任务——点击查看",
  editNote: "编辑私人笔记",
  addNote: "添加私人笔记",
  editNoteAria: "编辑 {{name}} 的笔记",
  noteAria: "{{name}} 的笔记"
};
const askMe$9 = {
  emptyTitle: "现在没有需要你的事。🌿",
  emptySub: "当团队把任务卡在你的输入上——要回答的问题，或只有你能完成的待办——就会出现在这里（也会出现在楼层的「问我」看板上）。",
  openDetail: "打开完整任务详情",
  dismissTitle: "忽略——不回答，把它从「问我」看板清掉（历史记录保留）",
  dismissAria: "忽略此提问",
  answerPlaceholder: "你的回答——或「完成」，附上结果…（Ctrl+Enter 发送）",
  sending: "发送中…",
  respond: "回答并解除阻塞",
  viewAnswers: "查看 {{count}} 条历史回答",
  viewAnswersPlural: "查看 {{count}} 条历史回答",
  viewAnswersHistory: "打开包含完整问答历史的任务详情",
  blockingDownstream: "阻塞 {{count}} 个下游任务",
  blockingDownstreamPlural: "阻塞 {{count}} 个下游任务",
  more: "… 还有 {{count}} 个",
  kind: {
    choose: "选择",
    question: "问题"
  },
  pickAny: "可多选",
  asked: "提问于 {{when}}",
  recommended: "推荐",
  notePlaceholder: "其他想法，或补充说明（可选）…（Ctrl+Enter 发送）",
  answerWith: "回答：{{choice}}",
  pickFirst: "选一个选项，或写下说明",
  answered: "已回答",
  answeredAt: "回答于 {{when}}",
  notSent: "未发送",
  gone: "你在输入时，这个问题已被修改或关闭。",
  goneKept: "你写的内容，需要时可以复制：",
  failed: "你的回答还在输入框里。请再试一次。"
};
const agentMenu$9 = {
  open: "打开",
  message: "发消息",
  pauseTools: "暂停工具",
  resumeTools: "恢复工具",
  hold: "1:1 独占",
  release: "解除 1:1",
  rename: "重命名",
  addNote: "添加备注",
  editNote: "编辑备注",
  archive: "归档"
};
const agentRow$9 = {
  crashed: "已崩溃",
  stopped: "已停止",
  finished: "已完成",
  noProject: "无项目",
  contextTitle: "上下文已用 {{pct}}%",
  noSession: "无会话",
  oneOnOne: "你的 1:1，协调者不会打扰它"
};
const agentStrip$9 = {
  privateNote: "私人笔记 · {{name}}",
  done: "完成",
  closeNoteEditor: "关闭笔记编辑器",
  notePlaceholder: "每行一条…",
  oneLineOneBullet: "一行 = 一条 · Esc 关闭",
  addAgent: "添加智能体",
  restoringTitle: "上次会话的智能体正在以原始 ID 重新生成，以便记忆和收件箱重新挂载。",
  restoreTitle: "上次会话：{{names}}",
  restoringTeam: "正在恢复你的团队…",
  restoreTeam: "恢复团队（{{count}}）▴",
  previousSession: "上次会话",
  restorable: "{{name}}——可从上次会话恢复",
  dismiss: "忽略 {{name}}——从恢复列表中永久移除",
  dismissAria: "忽略 {{name}}",
  restoreAll: "全部恢复（{{count}}）"
};
const sidebar$9 = {
  terminal: "终端",
  history: "历史",
  git: "Git",
  messages: "消息",
  traces: "追踪"
};
const toolWaterfall$9 = {
  fresh: "新计 {{tokens}}t",
  cache: "缓存 {{tokens}}t（{{pct}}%）",
  total: "共 {{tokens}}t",
  noTelemetry: "尚无实时遥测——生成/重新生成该智能体以接入",
  empty: "尚未捕获到工具调用。智能体运行的每个工具都会以真实耗时显示在这里。",
  barOk: "{{tool}} · {{ms}}ms · 成功",
  barFailed: "{{tool}} · {{ms}}ms · 失败"
};
const agentDetail$9 = {
  open: "打开",
  opening: "...",
  ok: "正常",
  err: "错误",
  inFullscreen: "聚焦模式中",
  fullscreenDesc: "此终端已在聚焦模式中打开。按 Esc 或退出聚焦模式将其带回此处。",
  noPty: "没有终端",
  noPtyDesc: "该智能体没有实时终端。通过「添加智能体」生成一个，即可使用终端标签页。",
  killConfirm: "关闭 {{name}}？PTY 进程将被终止，智能体将被归档（保留在历史中，移出楼层）。有未提交更改的工作文件夹会被保留。",
  ideTip: "打开 IDE：浏览并编辑 {{project}} 中的文件，并将未提交的更改作为差异查看。",
  terminalTip: "在 {{cwd}} 中打开你的系统终端应用 —— 位于该智能体文件夹中的普通 shell，与该智能体自己的终端相互独立。",
  openIde: "打开 IDE",
  ide: "IDE",
  openTerminalAria: "在该智能体的文件夹中打开系统终端"
};
const settingsHero$9 = {
  sponsoredBy: "赞助方",
  visit: "访问",
  whatsNew: "新功能",
  whatsNewTitle: "显示上次告知你的更新的发布说明",
  starOnGitHub: "在 GitHub 上标星",
  reportProblem: "反馈问题",
  fullChangelog: "完整更新日志 →",
  announcement: "公告",
  proLaunch: "v0.5.0 与 Munder Difflin Pro 一同发布。",
  proCommunityFree: "社区版保持免费、开源，并持续获得更新。",
  proParagraph: "Pro 版将带来新的功能与集成，全年持续上新；它领先于社区版，面向想要充分发挥编码智能体与智能体工具链潜力的重度用户。Pro 路线图还包括移动端应用。",
  foundersWallTitle: "在 Founders' Wall 上吗？",
  foundersWallBody: "免费获得一个月的 Munder Difflin Pro，此后年度套餐享 5 折。仅限前 100 位上榜用户。",
  seeTheWall: "查看榜单",
  joinDiscord: "加入 Discord",
  account: {
    signedInAs: "已登录为 {{email}}",
    allowance: "本月免费 Pro：已用 {{used}} 个令牌，共 {{tokens}} 个，{{date}} 重置。",
    allowanceSpent: "本月免费 Pro 已用完，{{date}} 恢复。",
    signedIn: "已在本机登录"
  },
  plans: {
    title: "付费方案能带来什么",
    pro: "PRO 为一个人解锁专业工作区：完整的桌面套件和全部单人功能，凭一个许可证密钥使用。",
    teams: "TEAMS 让整个团队的克隆体同处一层：机器之间的加密消息、邀请码入座，以及一个统一的控制台。",
    cta: "在官网查看方案"
  }
};
const rail$9 = {
  addAgent: "添加智能体",
  agents: "智能体",
  collapse: "收起导航栏",
  company: "公司",
  dashboard: "仪表板",
  expand: "展开导航栏",
  inbox: "收件箱",
  memory: "记忆",
  newTask: "新建任务",
  org: "组织架构",
  projects: "项目",
  requests: "请求",
  tasks: "任务",
  team: "团队",
  title: "导航",
  unassigned: "未分配",
  work: "工作"
};
const org$9 = {
  active: "运行中",
  chart: "架构图",
  list: "列表",
  colAgent: "智能体",
  colRole: "职责",
  colModel: "模型",
  colStatus: "状态"
};
const officeTheme$9 = {
  builtIn: {
    "wizard-school": {
      name: "Hurry Porter",
      description: "一起工作的魔法教职团队"
    },
    "open-seas": {
      name: "One Fragment",
      description: "木船上的船员团队"
    },
    playroom: {
      name: "Toy Tale",
      description: "一起工作的玩具团队"
    },
    "neon-district": {
      name: "Cyber Dunk",
      description: "霓虹灯下的团队"
    },
    "executive-wing": {
      name: "Off-white House",
      description: "行政办公室里的团队"
    },
    "hacker-house": {
      name: "South of Market",
      description: "合租屋里的创业团队"
    }
  },
  title: "办公室主题",
  notRead: "无法读取此办公室的主题。请重新打开设置再试一次。",
  forProject: "{{project}} 的楼层。每个项目各用自己的楼层。",
  current: "当前",
  onSave: "按保存后切换",
  on: "开",
  off: "关",
  keepsAgents: "保存后，所有智能体都会移到 {{label}}。名字、记忆和工作都保留，只有外观改变。"
};
const settings$9 = {
  billing: {
    title: "套餐",
    period: "计费周期",
    monthly: "按月",
    perMonth: "每月",
    perYear: "每年",
    perSeatMonth: "每席每月",
    perSeatYear: "每席每年",
    current: "你的套餐",
    priceLater: "价格见我们的网站",
    comingSoon: "即将推出",
    plan: {
      free: {
        name: "免费",
        blurb: "在每月免费 token 额度内使用 Pro 功能。"
      },
      pro: {
        name: "Pro",
        blurb: "全部 Pro 功能，不限 token。"
      },
      cloud: {
        name: "Max",
        blurb: "包含 Pro，你的办公室运行在一台永不休眠的专属机器上。"
      },
      teams: {
        name: "Teams",
        blurb: "每个席位都有 Pro，一位管理员，以及任意规格的团队沙盒。"
      }
    },
    alwaysOn: "始终在线的代理",
    mobile: "手机应用",
    size: {
      words: "{{cpus}} CPU，{{memory}} 内存，{{disk}} GB 磁盘"
    },
    opened: "已在浏览器中打开。回来后，这里的套餐会更新。",
    dashboard: "打开账单面板",
    manageOpened: "账单页面已在浏览器中打开。你可以在那里更换银行卡、在按月和按年之间切换，或取消订阅。",
    plusTax: "价格不含税，适用时另加税费。",
    notOpened: "无法打开浏览器。",
    endsAt: "已付至 {{date}}。",
    cancelAtEnd: "你的云端办公室将于 {{date}} 停止。Pro 会持续到那时。",
    grandfathered: "你按首次支付的价格续费。",
    teams: {
      setUp: "创建团队"
    }
  },
  codexFolders: {
    title: "你允许的 Codex 文件夹",
    desc: "在这些文件夹里的 Codex 智能体会运行该文件夹自己的钩子、MCP 服务器和规则。撤回后，从它下次启动起不再运行。",
    withdraw: "撤回",
    empty: "没有。如果 Codex 智能体的文件夹有自己的 Codex 设置，它会等你同意后再启动。",
    waitingTitle: "等待你同意",
    waitingDesc: "一名临时工，或通过语音雇用的智能体，曾试图在这些文件夹中启动。它没有可以询问你的界面，所以没有启动。只有在信任其代码仓库时才允许。",
    allow: "允许"
  },
  title: "设置",
  changeHomeTitle: "更改主文件夹",
  resetTitle: "重置一切？",
  close: "关闭",
  save: "保存",
  change: "更改…",
  apply: "应用中…",
  moveAndRestart: "迁移并重启",
  switchAndRestart: "切换并重启",
  resetting: "重置中…",
  eraseEverything: "抹除一切并重启",
  nav: {
    general: "通用",
    theme: "主题",
    prerequisites: "前置条件",
    agentsModels: "智能体与模型",
    cloudOffice: "云端办公室",
    billing: "账单",
    autonomyBudgets: "自主权与预算",
    connections: "连接",
    voice: "调度者的语音",
    dictation: "听写与会议",
    memoryKnowledge: "记忆与知识",
    keysSecrets: "密钥与凭据",
    developer: "开发者"
  },
  developer: {
    cloud: {
      title: "云端办公室（开发）",
      connect: "连接本地守护进程",
      connectDesc: "让云端办公室区域连接这台电脑上的守护进程。仅用于从源码构建的版本。",
      address: "地址",
      key: "密钥",
      connected: "已连接本地守护进程，{{n}} 个代理",
      nothing: "该地址上没有程序在监听。"
    }
  },
  changeHome: {
    newHome: "新的主文件夹",
    moveTitle: "迁移现有数据（推荐）",
    moveDesc: "把该 harness 的 hive（每个智能体、记忆、任务）和语义记忆宫殿复制到新文件夹。旧文件夹原样保留，作为之后可删除的备份。",
    freshTitle: "全新开始",
    freshDesc: "让 harness 指向新的（空）文件夹。现有数据保留在旧文件夹中，只是不再使用。"
  },
  resetConfirm: {
    body: "这将永久抹除 {{godName}} 的所有记忆和整个 hive，且无法撤销。任何运行中的会话都会被终止，应用将重启进入新手引导。你确定吗？"
  },
  general: {
    homeFolder: "主文件夹",
    openLastHive: "启动时跳过配置选择",
    openLastHiveDesc: "直接重新打开此文件夹，不再询问要打开哪个配置。适用于无人值守的机器，否则选择界面会让整个楼层一直停着，直到有人点击。",
    environment: "环境",
    keepAwake: "智能体运行时保持 Mac 唤醒",
    keepAwakeDesc: "阻止显示屏休眠，让计划任务和终端准时触发。更耗电——最好接电源。",
    keepAgentOrder: "保持我的代理顺序",
    keepAgentOrderInfo: "关闭时：侧边栏把最近使用的代理放在最上面。开启时：顺序保持你设定的样子。拖动代理头像下方的手柄可在项目内移动它，拖动项目名称可移动整个项目。行菜单中的上移和下移也可使用。按保存后生效。",
    remainingQuota: "剩余配额",
    quotaDesktop: "在桌面端显示",
    quotaMobile: "在移动端显示",
    resetQuota: "重置小组件位置",
    moveQuota: "拖动或使用方向键移动",
    hideQuota: "隐藏配额小组件，直到在常规设置中重新启用",
    sidebarGroupByProject: "按项目对代理分组",
    sidebarGroupByProjectInfo: "关闭后，所有代理将显示在同一列表中。协调者仍置顶，任务分配保持不变。",
    sidebarAgentsNotesOnly: "侧边栏只显示代理和备注",
    sidebarAgentsNotesOnlyInfo: "开启时：侧边栏中每个代理只显示名称、状态和备注，不显示“问我”行和任务。问题仍在右上角的铃铛里等你。",
    simpleMode: "用通俗方式解释",
    simpleModeDesc: "智能体用日常语言而不是工程术语向你汇报。",
    graphics: "图形",
    graphicsDesc: "应用如何绘制终端和楼层。「自动」在显卡（GPU）可用时使用显卡，不可用时使用处理器（CPU）。如果楼层或终端一直空白或闪烁，请选「仅 CPU」。下次启动时生效。",
    notifications: "通知",
    desktopNotifications: "桌面通知",
    desktopNotificationsDesc: "智能体完成或需要你输入时弹出系统通知。",
    maintenance: "维护",
    autoCompact: "定时自动压缩",
    autoCompactDesc: "当智能体的上下文超过阈值时，在其回合结束时压缩。不报告 token 数的引擎改为按定时器压缩。默认开启。在“自动化”中设置阈值和定时器（Classic 中为“触发器”）。",
    autoUpdate: "自动更新",
    autoUpdateDesc: "后台检查 GitHub 发布并下载更新；由你选择何时重启。绝不会自行重启。",
    telemetry: "使用数据",
    telemetryRequired: "必需",
    language: "语言",
    languageDesc: "选择应用界面的语言。默认英文。",
    dangerZone: "危险区",
    dangerDesc: "重置会抹掉 {{godName}} 的记忆、整个 hive（每个智能体、消息、任务和看板）、语义记忆宫殿以及所有设置——然后带你回到新手引导。",
    resetStartOver: "重置并重新开始",
    arabicTerminal: "终端中的阿拉伯语 / RTL 文本",
    arabicTerminalDesc: "用浏览器的文本引擎渲染终端，让阿拉伯语正确连写并从右向左阅读（xterm 自身没有双向文本支持）。关闭则使用 GPU 渲染器：更快，但无法处理从右向左的文本。对已打开和新开的终端同时生效。",
    arabicTerminalFollowsLanguage: "当前跟随应用语言。在此切换即可覆盖，两个方向都可以——你的选择会保留，即使之后再更改语言。",
    seasonTheme: "万圣节装饰",
    seasonThemeDesc: "南瓜、蝙蝠和节日装扮。仅在选择 Munder Difflin 主题时显示。"
  },
  agentsModels: {
    defaultModel: "默认智能体模型",
    defaultModelDesc: "每个新生成的 Claude 智能体（含 {{godName}}）默认使用此模型，除非按智能体单独选择。在模型选择器中标记为「· 默认」。",
    savedNote: "已保存——适用于新生成的智能体",
    saveFailed: "保存失败",
    advanced: "高级",
    maxTurns: "每次运行最大轮数",
    unlimited: "无限制",
    blankUnlimited: "留空 = 无限制"
  },
  autonomy: {
    autonomy: "自主权",
    autoOn: "自主模式——智能体无需询问即可行动",
    autoOff: "先询问——智能体在工具批准前暂停",
    autoDesc: "适用于新生成的智能体（每个智能体的命令仍可覆盖）。",
    lasting: "{{god}} 可以添加常驻智能体",
    lastingOn: "{{god}} 无需询问你即可添加一个留在名册上的智能体。每一个都会消耗你未批准的 token，并会列在你的收件箱中。",
    lastingOff: "只有你。{{god}} 的请求会等待，你打开此项后就会执行。",
    lastingYes: "我和 {{god}}",
    lastingNo: "只有我",
    autonomous: "自主",
    askFirst: "先询问",
    breaker: "断路器",
    breakerDesc: "防范失控智能体和超支。断路器会对越界的智能体先引导、再约束、最后停止。",
    velocity: "令牌速度（tok/分）",
    velocityPlaceholder: "例如 200000",
    repeatedLimit: "重复工具上限",
    errorStormLimit: "错误风暴上限",
    defaultPlaceholder: "默认",
    hardStop: "硬停止",
    hardStopDesc: "触发时直接终止智能体，而不仅是约束。关闭 = 先引导（推荐）。",
    killOnTrip: "触发即终止",
    steerFirst: "先引导",
    saved: "已保存",
    hygiene: "归档",
    hygieneDesc: "旧卡片会移到账本旁的归档中，并可在任务页的“已归档”下继续搜索。等待过久的问题只会被标记，不会被归档。看板超过 token 上限时，会请 {{godName}} 精简一次；精简前完整内容先保存到 board-archive.md。",
    ticketPrefix: "工单编号前缀",
    ticketPrefixHint: "三个大写字母或数字，首位为字母。新卡片的编号形如 {{example}}。",
    hygieneField: {
      doneArchiveDays: "已完成任务归档等待天数",
      staleFlagDays: "无人处理任务标记等待天数",
      staleArchiveDays: "无人处理任务归档等待天数",
      askNagDays: "未回答问题提醒等待天数",
      boardTokenCap: "看板精简阈值（token）"
    }
  },
  memory: {
    semanticMemory: "跨记忆搜索",
    crossSession: "跨会话回忆",
    crossSessionDesc: "智能体的笔记会建立索引，团队可以按含义搜索，而不只是精确字词。",
    kg: "知识图谱",
    kgTitle: "企业知识库",
    kgDesc: "添加你的文档、图片和 PDF；智能体可通过 kg 工具按需查询。",
    adding: "添加中…",
    addFiles: "添加文件…",
    docCount: "已索引 {{count}} 个文档",
    docCountPlural: "已索引 {{count}} 个文档",
    modelDesc: "“快速”覆盖英文。“多语言”覆盖所有语言，会下载更大的模型。",
    folder: "记忆文件夹",
    noFolder: "智能体第一次写下笔记时创建。",
    reveal: "在文件夹中显示",
    codex: {
      title: "在搜索中包含 Codex 记忆",
      desc: "把 Codex 代理自己记住的内容复制到搜索中，让其他代理也能找到。只复制记忆，不复制会话或日志。在你打开之前保持关闭：Codex 记忆可能包含个人或客户的信息。",
      on: "已复制到搜索",
      off: "不复制"
    }
  },
  connections: {
    responder: {
      heading: "谁来回答收到的消息",
      hint: "Slack 请求或队友的消息会交给这个智能体。如果它没有在运行，则由 {{godName}} 接手。",
      orchestrator: "{{godName}}（推荐）",
      temp: "一名临时工",
      tempClone: "一名临时工，克隆自 {{name}}"
    },
    slack: "Slack",
    slackIntegration: "Slack 集成",
    showSlackHelp: "显示 Slack 连接步骤",
    slackDesc: "团队在 Slack 话题里发出工作，并在同一话题里读到回复。由 {{godName}} 回答，除非你在本页顶部选择了其他智能体。",
    connected: "● 已连接",
    notConnected: "○ 未连接",
    signingSecret: "签名密钥",
    signingSecretPlaceholder: "Slack 应用 -> Basic Information -> Signing Secret",
    botToken: "Bot 令牌",
    channelId: "频道 ID（可选）",
    channelPlaceholder: "C0123... 或留空表示任意",
    port: "端口",
    proactivePosting: "主动发布（应用发起）——默认关闭",
    start: "启动",
    connectedBtn: "已连接",
    stop: "停止",
    listening: "监听中",
    stopped: "已停止",
    requestUrl: "请求 URL——粘贴到 Slack 事件订阅中",
    lastRequestUrl: "上次的请求 URL——在你停止前 Slack 会继续使用",
    slackHint: "在你的 Slack 应用中：启用事件订阅，添加 message.channels / message.groups 机器人事件，把上面的请求 URL 填进去，然后重新安装到你的工作区。隧道 URL 每次重启都会变化，所以再次点击「启动」后需要重新粘贴。",
    webhooks: "Webhook 触发器",
    showWebhookHelp: "显示 Webhook API 格式",
    webhooksDesc: "每个调用方一个端点，各有自己的密钥和模式。它们共享一个服务器，所以多加一个 webhook 不会有额外成本。",
    listeningOn: "● 监听中",
    notListening: "○ 未监听",
    addWebhook: "添加 webhook",
    webhookWarning: "你开启的每个 webhook 都是一个公开端点，任何持有其密钥的人都可以向它发请求。新建的默认关闭。",
    noWebhooks: "还没有 webhook。添加一个，给工具一个可以交付工作的 URL。",
    namePlaceholder: "谁来调用它？",
    sure: "确定？",
    url: "URL",
    endpointPlaceholder: "webhook 服务器开始监听后显示",
    secret: "密钥",
    rotate: "轮换",
    mode: "模式",
    webhooksHint: "调用方把请求 POST 到 webhook 的 URL，密钥放在 x-md-webhook-secret 请求头中。每个 webhook 都会按自己的 JSON schema 校验请求体——可在 {{godName}} 的命令中心的触发器标签页中编辑，那里也保留着所有到达历史。",
    slackWay: {
      heading: "Slack 如何联系办公室",
      laptop: "一次只能用一种方式。每种方式都需要办公室保持打开、笔记本保持唤醒。",
      polling: {
        label: "定时检查消息",
        hint: "推荐。只需一个令牌，无需公网地址。停机后会补上错过的消息。",
        foot: "办公室按定时向 Slack 询问新消息。电脑休眠期间到达的消息会在下一次检查时收到。"
      },
      help: {
        polling: "连接 Slack，定时检查消息\n\n1. api.slack.com/apps › Create New App › From scratch。命名为 Munder Difflin 并选择你的工作区。\n2. OAuth & Permissions › Bot Token Scopes：添加 channels:history、groups:history、chat:write 和 files:read。安装到工作区。\n3. 把 Bot User OAuth Token（xoxb）填入这里的机器人令牌，把频道 id 填入频道。\n4. 把机器人邀请进该频道：/invite @MunderDifflin\n5. 点击测试连接，然后点击开启。不需要 Event Subscriptions，也不需要 Request URL。",
        socket: "连接 Slack，保持连接\n\n1. api.slack.com/apps › Create New App › From scratch。命名为 Munder Difflin 并选择你的工作区。\n2. OAuth & Permissions › Bot Token Scopes：添加 channels:history、groups:history、chat:write 和 files:read。安装到工作区，把 Bot User OAuth Token（xoxb）填入这里的机器人令牌。\n3. Socket Mode › Enable Socket Mode。Basic Information › App Level Tokens › Generate，权限 connections:write。把令牌（xapp）填入这里的应用令牌。\n4. Event Subscriptions › Enable Events › Subscribe to bot events：添加 message.channels 和 message.groups。不需要 Request URL。保存，若 Slack 要求则重新安装。\n5. 把机器人邀请进频道：/invite @MunderDifflin，把频道 id 填入频道，点击测试连接，然后点击开启。",
        webhook: "连接 Slack，让 Slack 调用办公室\n\n1. api.slack.com/apps › Create New App › From scratch。命名为 Munder Difflin 并选择你的工作区。\n2. Basic Information › Signing Secret：复制到这里的签名密钥。\n3. OAuth & Permissions › Bot Token Scopes：添加 chat:write、channels:history 和 groups:history。安装到工作区，然后把 Bot User OAuth Token（xoxb）填入这里的机器人令牌。\n4. 点击下面的启动，启动 webhook 并获得 Request URL。\n5. Event Subscriptions › Enable Events › Request URL：粘贴这里的 Request URL，等待 Slack 显示绿色对勾。\n6. Event Subscriptions › Subscribe to bot events：添加 message.channels 和 message.groups。\n7. Event Subscriptions › Subscribe to events on behalf of users（若 Slack 要求，先添加对应的用户令牌权限 channels:history 和 groups:history）：添加 message.channels 和 message.groups。\n8. 保存更改，若 Slack 提示则重新安装，然后把机器人邀请进你的频道：/invite @MunderDifflin\n\nRequest URL 每次启动都会变化，重启后需要重新粘贴。"
      },
      socket: {
        label: "保持连接",
        hint: "即时。两个令牌，无需公网地址。补漏检查会覆盖停机期间。",
        foot: "办公室与 Slack 保持一条打开的连接，每条消息都能即时听到。电脑休眠时不会有消息到达；之后由补收检查取回。"
      },
      webhook: {
        label: "让 Slack 调用办公室",
        hint: "高级。需要签名密钥、端口和隧道。停机期间的消息会丢失。"
      },
      botTokenHint: "Slack 应用 › OAuth & Permissions › Bot User OAuth Token",
      appToken: "应用令牌",
      appTokenHint: "Slack 应用 › Basic Information › App Level Tokens，权限 connections:write",
      checkEvery: "检查间隔",
      checkEveryHint: "办公室向 Slack 询问新消息的频率",
      catchupEvery: "补漏间隔",
      catchupEveryHint: "补上连接断开期间到达的消息",
      tempCwd: "临时工的工作目录",
      tempCwdPlaceholder: "最新智能体的文件夹",
      tempCwdHint: "临时工处理每条 Slack 请求时打开的文件夹。",
      choose: "选择",
      turnOn: "开启",
      turnOff: "关闭",
      onBtn: "已开启",
      saved: "已保存",
      on: "已开启",
      startFailed: "启动失败",
      tunnelMissing: "已启动，但隧道不可用",
      stoppedForSwitch: "已停止；请为新方式点击开启",
      notYet: "尚未",
      secondsAgo: "{{n}} 秒前",
      minutesAgo: "{{n}} 分钟前",
      inSeconds: "{{n}} 秒后",
      inMinutes: "{{n}} 分钟后",
      off: "关闭",
      everySeconds: "{{n}} 秒",
      everyMinute: "1 分钟",
      everyMinutes: "{{n}} 分钟",
      everyHour: "1 小时",
      status: {
        polling: "正以 @{{bot}} 检查 {{team}}，上次检查 {{ago}}，下次 {{next}}",
        socket: "已以 @{{bot}} 连接到 {{team}}，套接字刷新于 {{ago}}",
        catchup: "上次补漏 {{ago}}",
        reconnecting: "正在重新连接 Slack"
      }
    },
    proactive: {
      label: "主动在 Slack 中发消息",
      offHint: "关闭。办公室只在别人已经发起的话题里回复。",
      onHint: "开启。办公室也可以先发消息，并在请求到达时立即回一句“收到”。",
      what: "这不影响对来自 Slack 的工作的回复，那些始终回到各自的话题里。"
    },
    diag: {
      test: "测试连接",
      testing: "正在测试…",
      noToken: "在上面粘贴机器人令牌，然后点测试连接。它会检查令牌并找出你的频道，不会保存任何东西。",
      missing: "仍然缺少：{{fields}}。",
      authFail: "Slack 拒绝了该令牌：{{error}}",
      ok: "已连接到 {{team}}，身份为 @{{bot}}。",
      socketOk: "长连接可以打开。",
      socketFail: "长连接没有打开：{{error}}"
    },
    channelPick: {
      label: "频道",
      one: "正在使用 #{{name}}。这是机器人唯一所在的频道。",
      choose: "机器人在 {{n}} 个频道里。选择它应该关注的那个：",
      none: "机器人还没有加入任何频道。在 Slack 里，到你想让它关注的频道执行 /invite @{{bot}}，然后再点一次测试连接。",
      needScope: "此应用无法列出频道，所以需要手动填写 id。在 Slack 应用中添加 channels:read 和 groups:read 权限并重新安装，这里就会自动填好。",
      error: "无法列出频道：{{error}}。请改为手动填写 id。",
      anyChannel: "机器人所在的每一个频道。保持连接会实时听到每个频道，因此不需要 id。",
      catchupNeedsChannel: "如果你也想要补收检查，请选一个频道。没有频道时，电脑休眠期间到达的消息之后不会被补收。",
      manual: "频道 id",
      manualHint: "会覆盖上面的选择。留空则使用上面的选择。",
      privateTag: "私密"
    },
    advanced: {
      show: "高级",
      hide: "高级",
      hint: "接入方式、由谁处理请求、时间间隔，以及发消息。"
    },
    saveBtn: "保存",
    scopes: {
      needs: "需要以下权限",
      where: "Slack 应用 › OAuth & Permissions › Bot Token Scopes。添加后重新安装到工作区，再粘贴令牌。",
      appNeeds: "应用令牌需要 {{scope}}，在 Basic Information › App Level Tokens 中获取。",
      allGranted: "该令牌已具备所需的全部权限。",
      missing: "该令牌缺少 {{scopes}}。请在 Slack 应用中添加，重新安装，然后再次粘贴令牌。",
      unknown: "Slack 没有说明该令牌具备哪些权限，请对照上面的列表自行确认。"
    },
    boundPort: "正在监听端口 {{port}}。",
    boundPortMoved: "端口 {{from}} 已被占用，本次会话改为监听 {{port}}。本地调用方必须使用 {{port}}。已保存的端口没有改变。"
  },
  voice: {
    groqKey: "Groq API 密钥",
    groqPlaceholder: "gsk_...（在 console.groq.com 免费获取密钥）",
    model: "模型",
    fast: "whisper-large-v3-turbo（快速）",
    accurate: "whisper-large-v3（准确）",
    freeFlowHint: "两种听写方式：点击队列编辑器发送键上方的麦克风按钮（点击开始录音，再点一次转写）；或在查看任意智能体终端时按住 Option（⌥）说话、松手转写。两种方式都会把文字放进编辑器草稿，供你发送前检查。首次录音时 macOS 会请求麦克风权限。",
    realtime: "实时 {{godName}}",
    voiceChat: "与 {{godName}} 语音对话",
    voiceChatDesc: "实时与调度者对话。从 {{godName}} 的标签页开启；在这里选择语音回路使用的麦克风和扬声器。",
    openaiKey: "OpenAI API 密钥 · 语音",
    openaiKeyDesc1: "与 {{godName}} 对话基于 OpenAI 的 Realtime API——语音进、语音出，通过到 {{model}} 的实时连接。这与你的智能体所用的 Claude 订阅是不同服务，所以需要单独的 OpenAI API 密钥。",
    openaiKeyDesc2: "在下面粘贴一次即可。密钥在这台机器上加密存储，之后不再显示——每次语音会话都会从它生成一个短时令牌，密钥本身永远不会离开你的电脑。它与「智能体与模型」下列出的 OpenAI 密钥相同；在任一处设置即可。",
    keyPlaceholderSaved: "密钥已保存——粘贴新密钥可替换",
    save: "保存",
    keySaved: "密钥已保存——Talk 已就绪。从 {{godName}} 的卡片启动。",
    noKey: "尚无密钥——保存密钥前 Talk 保持禁用。",
    keySavedNote: "密钥已保存——Talk 已就绪。",
    couldNotSave: "无法保存密钥。",
    idleDisconnect: "空闲自动断开",
    "30s": "30 秒",
    "1m": "1 分钟",
    "2m": "2 分钟",
    "3m": "3 分钟",
    "5m": "5 分钟",
    "10m": "10 分钟",
    never: "关闭（永不）",
    idleDisconnectDesc: "语音会话在无人说话时保持多久后自动关闭。即使此项关闭，支出上限仍能阻止失控的会话。",
    title: "调度者的语音"
  },
  saved: "已保存",
  saving: "保存中…",
  unsavedChanges: "有未保存的更改",
  unsavedWarning: "你有未保存的设置。仍要关闭并放弃这些更改吗？",
  worktrees: {
    title: "工作树",
    refresh: "刷新",
    desc: "每个隔离的代理和每个临时工都在项目的一份独立副本中工作。工作合并后应用会移除副本，崩溃的代理留下未保存工作的副本会被保留。其余的会一直留在这里占用磁盘，直到你删除它们。",
    loading: "正在查看磁盘",
    empty: "磁盘上没有工作树。",
    totalOne: "1 个文件夹",
    totalMany: "{{count}} 个文件夹",
    totalSize: "共 {{size}}",
    totalSoFar: "目前 {{size}}，已测量 {{done}} / {{count}}",
    measuring: "测量中",
    checking: "正在检查内容",
    detached: "无分支",
    ageToday: "今天创建",
    ageOne: "1 天前创建",
    ageMany: "{{count}} 天前创建",
    live: "有代理正在这里运行",
    liveHint: "有代理正在此文件夹中运行。请先停止该代理。",
    notWorktree: "不是任何项目的工作树。如不需要，请手动删除。",
    notWorktreeHint: "应用只删除能交还给 git 的工作树。",
    clean: "没有未保存的内容",
    unknown: "无法读取其中内容",
    uncommittedOne: "1 个未提交的文件",
    uncommittedMany: "{{count}} 个未提交的文件",
    notInBaseOne: "1 个提交不在 {{base}} 中",
    notInBaseMany: "{{count}} 个提交不在 {{base}} 中",
    onlyHereOne: "1 个提交不在任何其他分支上",
    onlyHereMany: "{{count}} 个提交不在任何其他分支上",
    "delete": "删除",
    deleting: "正在删除",
    deleteFolder: "删除文件夹",
    deleteAnyway: "仍然删除",
    keep: "保留",
    confirmClean: "此文件夹中没有未保存的内容。要删除吗？",
    confirmUnread: "应用尚未读完此文件夹。如果其中有工作，会再次询问你。",
    confirmUnknown: "应用无法读取此文件夹中的内容。其中未提交的内容将永久丢失。",
    loseOne: "1 个未提交的文件将永久丢失。",
    loseMany: "{{count}} 个未提交的文件将永久丢失。",
    keepOne: "1 个未合并的提交会保留在分支 {{branch}} 上。只删除文件夹。",
    keepMany: "{{count}} 个未合并的提交会保留在分支 {{branch}} 上。只删除文件夹。",
    refused: {
      gitFailed: "Git 拒绝移除：{{error}}",
      notOurs: "此文件夹不是应用可以删除的。"
    }
  },
  transcribe: {
    title: "听写与会议，在本机完成",
    blurb: "在输入框按住说话，点一下 Stapler 记录会议，在任何应用里听写。文字在本机生成；除非选择 Groq，否则不会离开这台电脑。",
    dictationUses: "听写使用",
    meetingsUse: "会议使用",
    engine: "引擎",
    engineAuto: "自动（推荐）",
    engineApple: "Apple 本机引擎",
    engineWhisper: "Whisper（内置）",
    engineMoonshine: "Moonshine Medium",
    engineGroq: "Groq（云端，需要你的密钥）",
    engineNone: "暂无",
    needsMac26: "需要 macOS 26",
    needsMoonshine: "请在下方下载",
    needsGroqKey: "在下方填写密钥",
    engineHint: "自动模式在下载后用 Moonshine Medium 听写，然后用 Whisper 和这台电脑上最好的模型，添加了密钥时再用 Groq。会议使用 Whisper。都没有时听写关闭。只有你选择时才使用 Apple 的引擎。",
    model: "模型",
    modelBase: "Base（内置）",
    modelBaseDesc: "60 MB，随应用附带。清晰听写约 97% 正确，半秒内出字。",
    modelSmall: "Small（下载）",
    modelSmallDesc: "190 MB。约 99% 正确，一秒内出字。",
    modelTurbo: "Large v3 Turbo（下载）",
    modelTurboDesc: "574 MB。约 99% 正确。较慢：在 M1 Mac 上松开按键后约 2 秒出字，运行时占用约 750 MB 内存。",
    modelMoonshine: "Moonshine Medium（下载）",
    modelMoonshineDesc: "269 MB。仅限英语听写。速度快：在 M1 Mac 上，一句 6 秒的话松开按键后约 1 秒出字，运行时占用约 900 MB 内存。你的自定义词汇会作为关键词交给它。",
    inUse: "使用中",
    use: "使用",
    download: "下载",
    downloading: "下载中",
    downloadingPct: "下载中，{{pct}}%",
    downloadFailed: "下载失败：{{error}}",
    downloadCancel: "取消",
    downloadNotFound: "这个模型还没有放到我们的下载服务器上。这台电脑没有问题。请在下次更新后再试。",
    downloadNetwork: "无法连接到下载服务器。请检查网络连接后重试。",
    downloadStalled: "服务器 30 秒没有发送数据，下载已停止。按下载可从中断处继续。",
    downloadCancelled: "下载已取消。按下载可从中断处继续。",
    downloadDiskFull: "磁盘已满。请腾出约 {{size}} MB 空间后重试。",
    downloadNoPermission: "应用没有权限写入模型文件夹：{{folder}}",
    downloadChecksum: "收到的文件不是预期的模型，已被删除。请重试。",
    downloadShort: "下载在文件完整到达之前就结束了。按下载可从中断处继续。",
    downloadBusy: "另一个模型正在下载。请等它完成，或先取消。",
    anyAppReasonWayland: "本版本中，Linux 上的任意应用听写需要 X11。当前是 Wayland 会话。",
    anyAppReasonNoHelper: "此版本不包含该平台的按键助手。",
    anyAppReasonFloor: "任意应用听写由主楼层启用。",
    anyAppEngineFile: "此处使用 {{engine}}：松开按键后文字才会出现。",
    anyApp: "在任何应用里听写",
    anyAppDesc: "在任何应用里按住按键说话，松开后文字出现在光标处。需要麦克风和辅助功能权限。",
    pushToTalkKey: "按住说话按键",
    pushToTalkHint: "说话时在任何应用中按住它。单独按住 Option 约三分之一秒后才开始，所以 Option 快捷键照常可用。",
    permMic: "麦克风",
    permAccessibility: "辅助功能",
    granted: "已授权",
    notGranted: "未授权",
    allow: "允许",
    openSystemSettings: "打开系统设置",
    meetingSystemAudio: "同时录下通话的另一方",
    meetingSystemAudioDesc: "会议在录麦克风之外也录下电脑播放的声音，转写会标出你和对方。关闭后只录麦克风，和以前一样。",
    sysAudioScreen: "屏幕录制",
    sysAudioMacTooOld: "需要 macOS 13 或更高版本；这台 Mac 只录麦克风。",
    sysAudioNoHelper: "此构建不包含采集助手；会议只录麦克风。",
    sysAudioWindowsReady: "就绪：Windows 把播放的声音直接交给应用，无需授权。",
    sysAudioMonitorFound: "已找到监听源：{{name}}",
    sysAudioNoMonitor: "这台机器没有系统音频来源：PulseAudio 或 PipeWire 没有提供输出的监听源。X11 或 Wayland 没有区别。",
    sysAudioUnavailable: "此平台不可用；会议只录麦克风。",
    meetingKey: "开始或停止会议",
    meetingKeyHint: "在这台电脑的任何地方按一次即开始 Stapler 会议，再按一次停止。",
    meetingKeyArmed: "已启用：{{key}}",
    meetingKeyFloor: "由主楼层启用。",
    meetingKeyOldHelper: "此构建中的按键助手版本过旧，不支持该快捷键；请重新构建。",
    meetingKeyNoHelper: "此构建不包含按键助手；该快捷键在这里不起作用。",
    meetingKeyBad: "不是有效的快捷键：修饰键加一个键，或单独一个 F 键。",
    meetingKeyRefused: "{{os}} 拒绝了 {{key}}：另一个应用占用了该快捷键。请换一个。",
    meetingKeyFailed: "按键助手未能启动：{{detail}}",
    meetingKeySame: "{{key}} 是按住说话按键。请换一个。",
    meetingKeyWayland: "本版本在 Linux 上的全局快捷键需要 X11。当前是 Wayland 会话，快捷键不起作用；点击悬浮按钮仍可开始会议。",
    captureKey: "截图到订书机",
    captureKeyHint: "在任何地方按一次，打开截图框并显示圆盘；再按一次即截图，图片加入卡片。每次发送最多 8 张。",
    chordCustom: "自定义：{{chord}}",
    chordDefault: "（默认）",
    captureKeyNeedsHelper: "{{key}} 需要此平台下一版按键助手；在它到来之前该组合键无效。圆盘上的截图按钮可用。",
    captureKeyMeeting: "{{key}} 用于开始和停止会议。请换一个。",
    captureKeyWayland: "本版本在 Linux 上的全局按键需要 X11。这是 Wayland 会话，所以该组合键无效；圆盘上的截图按钮仍然可用。",
    testPaste: "测试粘贴",
    vocabulary: "内置词表",
    vocabularyDesc: "{{count}} 个科技行业常说的名称，让 Anthropic、Kubernetes、ARR 拼写正确。",
    customWords: "你的词",
    customWordsPlaceholder: "每行一个：你的公司、产品、人名、常用缩写",
    wordsCount: "{{total}} 个词送入引擎（其中 {{custom}} 个是你的）。Whisper 保留前 {{whisper}} 个；Apple 引擎全部接收。",
    saved: "已保存",
    chordHold: "单独按住 {{key}}   {{words}}",
    dictationSounds: "开始和结束提示音",
    dictationSoundsDesc: "听写开始聆听和结束时播放一声轻柔的提示音。",
    groqTitle: "用于听写的 GROQ API",
    dictationSwitch: "听写",
    dictationSwitchDesc: "关闭后，任何地方都不能听写。按住按键、麦克风按钮和 Stapler 的录制消息都不起作用。会议和截图照常工作。",
    nothingCanTranscribe: "这台电脑上没有能把语音转成文字的引擎，所以听写已关闭。请在下方下载模型，或添加 Groq 密钥。",
    suggestSmall: "更高准确率：下载 190 MB 的模型。",
    suggestClose: "关闭",
    warming: "Whisper 正在准备。更新后第一次启动大约需要一分钟，之后只需一秒。",
    modelHint: "自动模式使用这台电脑上最好的模型：下载了 Large v3 Turbo 就用它；否则下载了 Small 就用 Small；再否则用 Base。点“使用”可自己选择。",
    modelMissing: "不在这台电脑上",
    whisperWith: "Whisper，{{model}}"
  },
  frame: {
    about: "这是什么？",
    aboutField: "关于{{name}}",
    partlySaved: "已保存，但有一项更改未保存：{{error}}",
    onSave: "按保存后生效。",
    done: "完成"
  },
  accounts: {
    cancel: "取消",
    title: "你的账户",
    summary_one: "已连接 {{n}} 个",
    summary_other: "已连接 {{n}} 个",
    intro: "你在其他服务上的账户。你在浏览器中该服务的页面上登录；智能体永远看不到你的密码。",
    info: "登录信息由位于美国的服务 Nango 保存，从不保存在这台电脑上。智能体通过应用获得短期访问权限，永远看不到登录信息本身。",
    browser: "智能体不能以你的身份登录网站。请改为连接账户。",
    provider: {
      calendar: "读取、添加、更改和删除你日历上的日程。",
      drive: "读取、更改和删除你的智能体创建的文件。它们看不到你的其他文件。",
      gmailName: "Gmail",
      gmail: "用你的 Gmail 地址发送邮件。你的智能体无法读取你的邮件。"
    },
    row: {
      connected: "{{when}} 已连接 · 使用者：{{names}}",
      unused: "{{when}} 已连接 · 尚无智能体使用",
      connectedOnly: "{{when}} 已连接",
      connectedAfter: "{{when}} 已连接 · 使用者：{{names}}",
      unusedAfter: "{{when}} 已连接 · 尚无智能体使用",
      connectedOnlyAfter: "{{when}} 已连接"
    },
    chip: {
      connected: "已连接",
      reconnect: "重新连接",
      paused: "已暂停",
      notConnected: "未连接",
      opening: "正在打开",
      waiting: "等待中",
      disconnecting: "正在断开",
      later: "稍后推出"
    },
    connectBtn: "连接",
    disconnectBtn: "断开",
    reconnectBtn: "重新连接",
    openAgain: "再次打开页面",
    tryAgain: "重试",
    seePro: "查看 Pro",
    waiting: "请在浏览器中完成。你回来后此行会更新。",
    connectedToast: "{{provider}} 已连接。请为需要使用它的智能体开启。",
    expired: "登录页面已超时。点击连接以获取新页面。",
    startFailedTitle: "无法开始连接。",
    startFailed: "请一分钟后重试。",
    broken: "Google 不再接受此连接。在你重新连接之前，它对 {{names}} 不可用。",
    brokenNoAgent: "Google 不再接受此连接。在你重新连接之前，它对任何智能体都不可用。",
    fullTitle: "连接数暂时已满。",
    full: "我们目前无法添加新连接。你已有的连接继续可用。请稍后再试。",
    offlineTitle: "离线。",
    offline: "这台电脑处于离线状态。显示的是 {{time}} 的情况。联网后再连接。",
    offlineNoList: "这台电脑处于离线状态。联网后再连接。",
    loadFailedTitle: "无法加载你的连接。",
    loadFailed: "你的连接不受影响。使用它们的智能体继续工作。",
    pausedTitle: "连接已暂停。",
    paused: "连接随 Pro 提供，而你的 Pro 已结束。它们现在不可用。请在 30 天内重新获取 Pro 以保留它们；之后将被删除。",
    disconnect: {
      title: "断开 {{provider}}？",
      stops: "{{provider}} 将对 {{names}} 停止工作。",
      stopsAll: "{{provider}} 将对这台 Mac 和你的云端办公室里的所有智能体停止工作。",
      deleted: "我们对你账户的访问权限将被删除。你可以随时重新连接。",
      deletedWith: "我们对 {{account}} 的访问权限将被删除。你可以随时重新连接。"
    },
    disconnectedToast: "{{provider}} 已断开。",
    notDisconnectedTitle: "未断开。",
    notDisconnected: "{{provider}} 仍处于连接状态。请重试。",
    free: "连接随 Pro 提供。",
    confirm: {
      title: "确认这台电脑",
      making: "正在生成代码。",
      body: "要连接你的账户，请在 {{console}} 上确认这台电脑。在那里输入此代码：",
      bodyOpen: "在打开的页面上输入此代码：",
      goodFor: "10 分钟内有效。",
      shows: "页面会将这台电脑显示为 {{computer}}，密钥 {{eight}}。",
      showsKeyOnly: "页面会显示这台电脑的密钥：{{eight}}。",
      open: "打开页面",
      openAgain: "再次打开页面",
      waiting: "正在等待你在页面上确认。",
      ranOut: "该代码已在 10 分钟后失效。",
      refused: "页面未确认这台电脑。未做任何更改。",
      crowded: "这台电脑的另一个请求造成了冲突。",
      notConfirmed: "未确认。",
      noCode: "尚无代码。",
      elsewhere: "此应用的另一个窗口中已有代码在等待。请在那里完成，或关闭那个窗口后重试。",
      unreachable: "无法连接 {{console}}，因此无法生成代码。请检查网络后重试。",
      unknownLicence: "{{console}} 不认识这台电脑上的许可证，因此无法生成代码。请确认它是你账户中的许可证，然后重试。",
      otherComputer: "在 {{console}} 上，你的许可证属于另一台电脑，因此这里无法生成代码。请在 {{console}} 上把许可证转移到这台电脑，然后重试。",
      turnedDown: "{{console}} 已回应，但没有为这台电脑生成代码。请几分钟后重试。如果再次出现，请写信到 support@harnessmd.com。",
      openFailed: "页面未打开。请重试。",
      startAgain: "重新开始",
      done: "这台电脑已在 {{console}} 上确认。"
    },
    key: {
      unreadableTitle: "无法读取这台电脑的连接密钥。",
      unreadable: "你的连接没有被删除。如果你的电脑询问是否允许 Munder Difflin 使用钥匙串，请允许后重试。",
      startOver: "在这台电脑上重新开始",
      startOverHint: "为这台电脑生成新密钥。你需要在 {{console}} 上确认它，并且可能需要先在那里转移许可证。",
      askTitle: "在这台电脑上重新开始？",
      ask: "这会为这台电脑生成新的连接密钥。你的连接不会被删除。你需要在 {{console}} 上确认新密钥，并且可能需要先在那里转移许可证，新密钥才会被接受。",
      startingOverWord: "正在为这台电脑生成新密钥。",
      startingOver: "可能需要一点时间。",
      startOverYes: "重新开始"
    },
    unavailable: {
      word: "账户暂不可用",
      text: "账户服务现在没有响应。这台电脑仍然是已确认的，你的连接照常工作。",
      textUnknown: "账户服务现在没有响应，所以无法列出你的账户。你的连接照常工作。",
      stillWord: "仍然不可用",
      still: "已在 {{time}} 重试。账户服务仍然没有响应。"
    },
    trying: "正在重试",
    triedAt: "已在 {{time}} 重试。"
  },
  conn: {
    answeredBy: "由谁回复",
    appliesOnSave: "按“保存”后生效。",
    state: {
      connected: "已连接",
      needs: "还需要 {{fields}}",
      notConnected: "未连接",
      off: "关闭",
      on: "开启",
      listening: "正在监听",
      notListening: "未监听"
    },
    slack: {
      title: "Slack",
      info: "Slack 频道里的消息会送到下面选的代理，回复会发回原帖。没有选代理时由 {{godName}} 回复。",
      "switch": "使用 Slack",
      field: {
        botToken: "Bot 令牌",
        appToken: "App 令牌",
        channelId: "频道 ID",
        signingSecret: "签名密钥"
      },
      botTokenInfo: "以 xoxb 开头。Slack 应用 › OAuth & Permissions › Bot User OAuth Token。",
      appTokenInfo: "以 xapp 开头。Slack 应用 › Basic Information › App Level Tokens，权限 connections:write。有了它，消息发出后立刻送达。",
      channelInfo: "要回复的频道。默认是所有频道：Bot 加入的每一个频道，在 Slack 把 Bot 加进某个频道，它就会在那里回复。只想在部分频道回复时，取消勾选“所有频道”，再勾选要的频道；“测试连接”会列出它们。发给 Bot 的私信始终会回复。",
      signingSecretInfo: "Slack 应用 › Basic Information › Signing Secret。Slack 用它为每次调用这台电脑签名。",
      anyChannel: "Bot 加入的所有频道",
      allChannels: "所有频道",
      pickChannels: "选择一个或多个频道",
      channelsCount: "{{n}} 个频道",
      listChannels: "按“测试连接”列出 Bot 所在的频道，或填入多个 id，用逗号分隔。",
      noneMeansAll: "一个都不勾选时，它会在 Bot 加入的每个频道回复。",
      answeredByInfo: "谁来处理 Slack 请求。同事发来的消息也交给同一个代理。该代理停止时由 {{godName}} 回复。",
      way: {
        socket: "实时：消息发出后立刻送达。",
        polling: "每分钟检查一次频道。加上 App 令牌即可改为实时。",
        webhook: "Slack 调用这台 Mac 的公开地址。"
      },
      howTo: "如何获取",
      steps: "最快的方式：用清单创建应用。\n1. 点上方的“复制清单”。\n2. api.slack.com/apps › Create New App › From a manifest。选择你的工作区，粘贴清单，然后点 Next 和 Create。\n3. Install App › Install to Workspace › Allow。把 Bot User OAuth Token（xoxb）复制到“Bot 令牌”。\n4. Basic Information › App Level Tokens › Generate Token and Scopes：添加 connections:write，然后点 Generate。把令牌（xapp）复制到“App 令牌”。“定时检查”方式不需要它。\n5. 在 Slack 里，在每个需要它回答的频道输入 /invite @{{handle}}。大家也可以直接给它发消息。点“测试连接”，然后保存。\n\nSlack 改成一步步引导？在 “What it can respond to in Slack?” 这一步添加机器人事件 {{events}}。\n\n手动创建的应用？它需要机器人权限 {{scopes}}。“自动”和“实时”还需要：打开 Socket Mode；在 Event Subscriptions › Subscribe to bot events 中添加机器人事件 {{events}}；在 App Home › Messages Tab 中打开并允许发送消息。每次修改后重新安装应用。“定时检查”不需要任何事件。",
      wayLabel: "连接方式",
      wayInfo: "自动：有应用令牌时实时接收，没有时每分钟检查一次。实时方式需要在 Slack 应用中添加机器人事件；在第一条消息实时到达之前，办公室也会每分钟检查一次。下方字段随方式变化。",
      wayChoice: {
        auto: "自动",
        socket: "实时（socket 模式）",
        polling: "定时检查",
        webhook: "Slack 调用这台 Mac（webhook）"
      },
      proactiveShort: "发布不是从 Slack 发起的更新。",
      copyManifest: "复制清单",
      manifestCopied: "已复制",
      manifestInfo: "一次粘贴即可设置 Slack 应用的权限、事件和私信。",
      liveMissing: "Slack 没有把这些发送到实时连接：{{events}}。这些消息仍会通过每分钟一次的检查送达。想立即收到，请在 Slack 应用的 Event Subscriptions › Subscribe to bot events 中添加它们，然后重新安装应用。",
      catchupOff: "每分钟一次的检查已关闭，所以连接断开期间错过的消息不会被补收：{{error}}"
    },
    webhook: {
      answeredByInfo: "webhook 没有指定自己的代理时，由谁处理。该代理停止时由 {{godName}} 回复。",
      address: "公开地址",
      addressInfo: "共用的公开基础地址，每个 webhook 在后面加上自己的 id。"
    },
    inbound: {
      title: "入站集成",
      info: "获取一个公开且需验证的 webhook，互联网上的工具可以调用它。每个 webhook 有自己的地址和密钥，收到的内容会交给你选择的智能体。",
      lead: "获取一个公开且需验证的 webhook，互联网上的工具可以调用它。",
      defaultAgent: "默认智能体",
      add: "添加新的入站 webhook",
      samples: "或从示例开始：",
      sampleBlank: "空白",
      list: "你的入站 webhook",
      form: {
        title: "添加入站 webhook",
        type: "Webhook 类型",
        typeChoice: {
          custom: "空白（任意工具）",
          github: "GitHub",
          linear: "Linear",
          telegram: "Telegram"
        },
        accepts: "接受的请求",
        acceptsInfo: "按此 schema 校验的 JSON 请求体。必须包含 message 字段；title、kind 和 from 可选。",
        acceptsService: {
          github: "GitHub 自己的事件负载：拉取请求、议题和评论。",
          linear: "Linear 自己的事件负载：议题和评论。",
          telegram: "Telegram 的更新负载：别人发给你机器人的消息。"
        },
        badSchema: "schema 不是有效的 JSON。",
        auth: "验证方式",
        authChoice: {
          header: "请求头中的密钥",
          bearer: "Bearer 令牌",
          hmac: "签名的请求体（HMAC SHA-256）"
        },
        authService: {
          github: "GitHub 用密钥为每次投递签名（X-Hub-Signature-256）。把密钥粘贴到 GitHub。",
          linear: "Linear 用它自己的签名密钥为每次投递签名（Linear-Signature）。在 Linear 创建 webhook 后把它粘贴到这里。",
          telegram: "Telegram 在 X-Telegram-Bot-Api-Secret-Token 中发送密钥。保存时会用它注册你的机器人。"
        },
        goesTo: "交给哪个智能体",
        prompt: "附加到每个事件的提示",
        afterSave: "按下保存后，地址和密钥会出现在列表中。",
        confirm: "添加 webhook"
      },
      changedByAgent: "已被智能体修改，请重新加载。你在这里对 webhook 的修改没有保存。",
      reload: "重新加载",
      creatingAddress: "正在创建地址…",
      addressFailed: "无法创建地址：{{error}}",
      addressTimedOut: "地址还没有出现。请检查网络连接后重试。",
      retry: "重试",
      deleteNamed: "删除 {{name}}",
      deleteConfirm: "保存时删除",
      deleteOnSave: "按下保存后删除。",
      undo: "撤销",
      "delete": "删除",
      keep: "保留"
    }
  },
  integ: {
    howTo: "如何连接",
    saveFailed: "Webhook 无法保存。",
    defaultAgent: "默认代理",
    more: "更多",
    guardrails: "给每条消息加上安全规则",
    enabled: "{{name}} 开启",
    receiving: "正在接收",
    paused: "已暂停",
    urlInfo: "把它粘贴到对方服务里。地址是公开的，只有带密钥的调用方能进来。",
    urlAfterSave: "保存后显示",
    promptInfo: "代理对这里的每条消息应该做什么。会随每条消息一起发送。",
    field: {
      name: "名称",
      description: "说明",
      prompt: "指令",
      url: "地址",
      secret: "密钥"
    },
    secretInfo: {
      custom: "调用方在请求头 x-md-webhook-secret 中发送它。",
      github: "把它粘贴到 GitHub 上该 webhook 的 Secret 字段。",
      linear: "Linear 会生成自己的签名密钥。从 Linear 上该 webhook 的页面复制并粘贴到这里。"
    },
    promptPlaceholder: {
      custom: "例如：这些来自客服台，请回复一份草稿答案。",
      github: "例如：审查新的拉取请求，并评论你发现的问题。",
      linear: "例如：当问题分配给代理时，开始处理。",
      telegram: "例如：简短回答关于我们产品的问题。"
    },
    sourceName: {
      custom: "Webhook",
      github: "GitHub",
      linear: "Linear",
      telegram: "Telegram"
    },
    github: {
      title: "GitHub",
      info: "GitHub 把仓库事件（拉取请求、问题、评论）发给你选的代理。",
      inboundOnly: "事件会送到代理。暂时还不会把回复发回 GitHub。",
      steps: "1. 按“连接”，再按“保存”，地址会显示在这里。\n2. 在 GitHub：你的仓库 › Settings › Webhooks › Add webhook。\n3. Payload URL 填这里的地址，Content type 选 application/json，Secret 填这里的密钥。\n4. 选择需要的事件，然后 Add webhook。GitHub 会先发一个 ping，它会被忽略。"
    },
    linear: {
      title: "Linear",
      info: "Linear 把问题和评论事件发给你选的代理。",
      inboundOnly: "事件会送到代理。暂时还不会把回复发回 Linear。",
      steps: "1. 按“连接”，再按“保存”，地址会显示在这里。\n2. 在 Linear：Settings › API › Webhooks › New webhook。粘贴地址，选择资源类型并创建。\n3. 把 Linear 为该 webhook 显示的签名密钥复制到这里的“密钥”，再按一次“保存”。"
    },
    telegram: {
      title: "Telegram",
      info: "发给你的 Telegram bot 的消息会送到你选的代理。",
      inboundOnly: "消息会送到代理。暂时还不会把回复发回 Telegram。",
      steps: "1. 在 Telegram 给 @BotFather 发 /newbot，按步骤操作，它会给你一个 bot 令牌。\n2. 按“连接”，粘贴 bot 令牌，按“保存”。应用会告诉 Telegram 把消息发到哪里。\n3. 给你的 bot 发消息，消息会送到代理。",
      botToken: "Bot 令牌",
      botTokenInfo: "来自 @BotFather。按“保存”时用一次来连接 bot，不会保存。",
      registerFailed: "Telegram 没有接受这个 bot：{{error}}"
    },
    custom: {
      defaultName: "Webhook",
      namePlaceholder: "客服台",
      descriptionPlaceholder: "简单说明谁会调用它",
      promptPlaceholder: "代理对每次调用应该做什么"
    },
    list: {
      open: "打开自动化",
      same: "这些就是“自动化”里的 webhook 自动化。在这里修改，那里也会同步。",
      none: "还没有 webhook。",
      to: "发给 {{name}}",
      edit: "编辑"
    }
  },
  keys: {
    providers: {
      title: "AI 服务商密钥",
      info: "自带密钥的引擎所用的密钥：OpenCode、Crush、pi.dev 和 Qwen。加密保存，不再显示；引擎在智能体启动时读取密钥。Claude Code 和 Codex 使用各自的登录。",
      summary: "已设置 {{n}} / {{total}}"
    },
    envVar: "智能体以 {{name}} 读取。",
    willSave: "按保存后生效。",
    willRemove: "按保存后移除。",
    remove: "移除",
    undo: "撤销",
    live: "密钥保存后，正在运行的智能体即可立即使用，无需重启。",
    conn: {
      title: "服务连接",
      info: "你的智能体通过应用访问的服务，例如 Razorpay、Stripe 或 GitHub。每个连接保存其基础 URL、登录方式（请求头、bearer、HTTP basic、查询参数或前缀）和密钥，密钥加密保存，从不向智能体显示。编辑可设置全部内容，测试可检查密钥。从外部触达智能体的 Webhook 和 Slack 在“连接”中。",
      summary: "{{total}} 个中 {{n}} 个就绪",
      empty: "还没有服务连接。",
      openAll: "全部打开"
    },
    custom: {
      title: "添加自定义密钥",
      notConnection: "{{id}} 连接不会读取此项。请把它的密钥放到那个连接里，在「智能体使用的应用」下。",
      info: "为代理需要的任何东西设置名称和值，例如服务令牌。加密保存在本机，之后不再显示。每个代理都会以该名称的环境变量读取它。智能体使用的应用不会读取这些值。",
      summary: "已保存 {{count}} 个",
      name: "名称",
      value: "值",
      add: "添加",
      willReplace: "按保存后替换已保存的值。",
      problem: {
        shape: "只能使用大写字母、数字和下划线。",
        long: "名称不能超过 64 个字符。",
        reserved: "这个名称由应用自己设置。请换一个名称。",
        empty: "请填写名称。"
      }
    }
  }
};
const commandCenter$9 = {
  title: "命令中心",
  runsTheFloor: "{{name}} 掌管楼层",
  deliveryPaused: "已暂停",
  deliveryAuto: "自动",
  deliveryPausedTitle: "队列消息正为楼上的每个智能体保留。不会丢失任何内容；重新开启后即会送达。",
  deliveryOnTitle: "队列消息会自动送达每个智能体。点击可暂停整个楼层的投递。",
  ideTitle: "打开 IDE：浏览并编辑所选智能体工作区中的文件，并将未提交的更改作为差异查看。",
  ide: "IDE",
  tabs: {
    terminal: "终端",
    floor: "监控",
    tasks: "任务",
    human: "问我",
    triggers: "触发器",
    history: "历史",
    memory: "记忆",
    graph: "图谱",
    activity: "动态",
    skills: "技能",
    workers: "临时工"
  },
  terminalFullscreen: "终端已全屏打开。按 Esc 返回。",
  noTerminal: "{{name}} 没有实时终端。",
  dispatchViaMichael: "派发——经由 {{godName}}",
  suggestedOwner: "建议负责人",
  michaelDecides: "{{godName}} 决定",
  dispatchPlaceholder: "描述任务…（{{godName}} 会拆解、写卡片并分配）",
  dispatch: "派发",
  sentToMichael: "已发送给 {{godName}}",
  sentToWithSuggestion: "已发送给 {{godName}}（建议 {{name}}）",
  dispatchFailed: "失败：{{error}}",
  dispatchSuggestion: "（人类建议由 {{name}}（{{id}}）处理——你是调度者，你来定。）",
  taskFromHuman: "来自人类的任务",
  agents: "智能体",
  godTag: "（上帝）",
  toolCalls: "{{count}} 次工具调用",
  rate: "速率",
  ctx: "上下文",
  contextTitle: "上下文窗口：{{used}} / {{limit}} 令牌（{{pct}}%）",
  noStatusTick: "尚无状态上报",
  modelRestarts: "{{provider}} 模型（重启智能体）",
  restartContinue: "重启并继续",
  restartContinueTitle: "终止并重新生成{{name}}，恢复其当前会话——修复损坏/花屏的终端而不丢失上下文",
  restartOnLine: "重启",
  commandLineHint: "该代理实际运行的命令行。编辑后按重启即可按此命令启动。",
  engine: "引擎：",
  apply: "应用",
  confirmRestartEngine: "这会重启 {{name}}；不同引擎上的会话无法恢复。",
  restartFailed: "重启失败。",
  archived: "已归档（{{count}}）",
  showClosed: "显示已关闭的智能体",
  hideClosed: "隐藏已关闭的智能体",
  reopen: "重新打开",
  reopening: "正在重新打开…",
  reopenTitle: "重新打开该智能体：沿用同一 id、工作目录与记忆，并恢复上次会话",
  reopenFailed: "无法重新打开：{{error}}",
  alreadyOpen: "已经打开",
  forgetTitle: "永久移除：将该智能体从列表中彻底删除",
  directories: "目录",
  noRepos: "没有已注册的仓库。",
  openInTerminal: "在 Terminal.app 中打开",
  issues: "Issue",
  fetching: "获取中…",
  fetchIssues: "获取 Issues",
  noRepoSelected: "未选择仓库。",
  fetchFailed: "获取 issues 失败。",
  noIssues: "尚未获取 issues。",
  assign: "分配",
  textSearch: "文本搜索（看板、任务、记忆）",
  textSearchPlaceholder: "在 hive 文件中查找精确文本…",
  nothingMatched: "没有匹配项。",
  searchNoMatch: "还没有匹配项。",
  semanticSearch: "语义搜索（记忆宫殿）",
  semanticPlaceholder: "hive 知道些什么关于…",
  memoryFile: "记忆文件",
  noMemory: "尚未记录记忆。",
  activity: "动态",
  nothingYet: "暂无内容。",
  board: "看板",
  boardEmpty: "看板为空。",
  logSpawn: "生成了 {{name}}",
  logMessage: "{{from}} → {{to}}：{{subject}}",
  logDrain: "{{agent}} 处理了 {{count}} 条消息",
  logEscalate: "升级给人类：{{subject}}",
  logApprovalGranted: "批准通过",
  logApprovalDenied: "批准被拒",
  saveLimit: "保存上限",
  fleetTokens: "Σ {{value}} tok",
  fleetInputs: "输入 {{value}}（缓存 {{pct}}%）",
  fleetRate: "{{value}} tok/分",
  telemetryNote: "实时来自每个智能体的 OpenTelemetry · 按周期的 token 限额在编排者的“预算与熔断器”标签页中设置",
  openIssue: "GitHub Issue #{{num}}：{{title}}",
  deliveryResumeAria: "恢复整个楼层的自动投递",
  deliveryHoldAria: "暂停整个楼层的自动投递",
  openIdeAria: "打开 IDE"
};
const addAgent$9 = {
  title: "添加智能体",
  hireImported: "已导入 hire：",
  byAuthor: " · 作者 {{author}}",
  reviewFields: "生成前请逐项检查——尤其是命令。",
  hireFlags: "⚠️ 该 hire 附加到命令上的标志：",
  hireSkills: "该 hire 激活的技能：",
  mcpSafe: "MCP 服务器（安全、预启用）：",
  mcpConsent: "⚠️ MCP（需要你同意——不会自动启用）：",
  mcpEnableInSettings: "——审核后可在设置 → MCP 中启用",
  sections: {
    identity: {
      label: "身份",
      hint: "名字 · 角色 · 颜色",
      hintPack: "名字 · 外观 · 颜色"
    },
    workspace: {
      label: "工作区",
      hint: "文件夹 · 隔离 · 恢复"
    },
    engine: {
      label: "引擎",
      hint: "提供商 · 模型 · 命令"
    },
    briefing: {
      label: "任务简报",
      hint: "描述 · 目标"
    }
  },
  name: "名字",
  namePlaceholder: "Ada",
  character: "角色",
  color: "颜色",
  project: "项目",
  pickProject: "选择项目，或添加新项目：",
  noProjects: "还没有项目——添加一个开始：",
  addProject: "添加项目",
  addProjectTitle: "选择一个文件夹并注册为项目",
  projectPlaceholder: "Leave empty: this agent gets its own private folder",
  pick: "选择",
  saveAsProject: "另存为项目",
  saveAsProjectTitle: "把这个文件夹保存到你的项目里，下次一键选择",
  gitIsolation: "Git 隔离（独立工作树）",
  resumeSession: "恢复会话 ID（可选）",
  resumePlaceholder: "粘贴 Claude 会话 ID 以继续其对话",
  folderFromSession: "已根据会话设置文件夹：{{path}}",
  resumeNote: "将在所选文件夹中恢复该会话（Git 隔离已禁用）。",
  provider: "提供商",
  providerAntigravity: "使用 Gemini 模型启动 Antigravity CLI（agy）",
  providerCodex: "启动 Codex CLI（codex），不带 Claude 专属标志",
  providerCustom: "运行任意命令——不带 Claude 专属标志",
  model: "模型",
  cliDefaultModel: "CLI 默认模型",
  fromHire: "{{model}}（来自 hire）",
  ossModels: "开源模型",
  ossLocal: "本地 · 无需密钥（Ollama / LM Studio）",
  ossByok: "通过 OSS 提供商 · BYOK",
  ossLocalTitle: "{{slug}} · 约需 {{ram}} 内存——拉取：ollama pull {{tag}}",
  ossByokTitle: "{{slug}} · 在设置 → AI 引擎中设置 {{keyEnv}}",
  byokNote: "该引擎的 BYOK 密钥和本地端点位于 设置 → AI 引擎。本地模型新手？请阅读 在开源模型上运行 或 在 Mac Mini 上配置。端到端实测仍在等待真实模型调用（请在设备上验证）。",
  runOnOpenModels: "在开源模型上运行",
  setUpMacMini: "在 Mac Mini 上配置",
  command: "命令",
  commandAuto: "命令（自动模式已开）",
  templates: "模板",
  templatesHint: {
    repoJanitor: {
      label: "仓库清洁工"
    },
    docsWriter: {
      label: "文档写手"
    },
    bugTriager: {
      label: "缺陷分诊员"
    },
    researchAssistant: {
      label: "研究助理"
    },
    releaseManager: {
      label: "发布经理"
    }
  },
  description: "描述",
  descriptionPlaceholder: "职责 —— 该智能体是做什么的，而非实时状态",
  goal: "目标（可选）",
  goalPlaceholder: "每次提示都会注入的长期指令",
  importHire: "导入 hire",
  importHireDesc: "导入 hire 会从一个 .json 清单加载现成的智能体——它会填好下方所有字段供你检查。不点 生成 就不会启动任何东西。",
  generateWithAI: "用 AI 生成一个…",
  hideAIPrompt: "隐藏 AI 提示词",
  aiPromptHint: "把它复制到 Claude/ChatGPT/Gemini，填写底部的详细信息，然后把它的 JSON 回复保存为 .json 文件，在这里导入。",
  copied: "已复制 ✓",
  copyPrompt: "复制提示词",
  importHireBtn: "导入 hire…",
  importHireBtnTitle: "导入 hire 清单（.json）",
  spawn: "生成",
  spawning: "生成中…",
  errName: "必须填写名字",
  errFolder: "请先选择文件夹",
  errCommand: "必须填写命令",
  hireProgress: "hire 第 {{current}} / {{total}} 项",
  skipHire: "跳过 hire"
};
const onboarding$9 = {
  homeHoldsWorkspace: "{{path}} 已有一个工作区。继续则按原样打开，或选择其他文件夹。",
  homeIsFile: "{{path}} 是文件，不是文件夹。请选择其他文件夹。",
  titles: {
    persona: "欢迎来到 MUNDER DIFFLIN",
    welcome: "认识你的办公室",
    home: "第 1 步，共 4 步 · HARNESS 主目录",
    homePlain: "第 1 步，共 4 步 · 为应用找一个家",
    orchestrator: "第 2 步，共 4 步 · 你的克隆引擎",
    orchestratorPlain: "第 2 步，共 4 步 · 你的克隆",
    repos: "第 3 步，共 4 步 · 你的仓库",
    reposPlain: "第 3 步，共 4 步 · 你的项目",
    permissions: "第 4 步，共 4 步 · 权限与可靠性",
    done: "全部就绪"
  },
  persona: {
    headline: "一个 24/7 工作的你",
    body: "Munder Difflin 把你在用的 CLI 智能体变成你的克隆——一个经营着一屋子长期运行智能体、在你离开时持续工作的存在。它管理着围绕它们的一切：上下文、记忆、任务、触发器、环境、文件和集成。",
    bodyLocal: " 一切都在本机运行。",
    ask: "首先——你是谁？（我们会据此定制设置）",
    technicalTitle: "我是技术人员",
    technicalDesc: "我写代码或用终端工作。给我看 CLI 命令、标志和模型 ID。",
    nonTechnicalTitle: "我是非技术人员",
    nonTechnicalDesc: "我从事市场、销售、运营或刚入门。请用通俗语言解释。"
  },
  welcome: {
    headline: "你的克隆以及它经营的楼层",
    descPlain: "你的分身运营着一个由 AI 代理组成的小办公室，你在一个屏幕上看到全部。里面有：",
    desc: "你的克隆协调着一窝 AI 编程智能体——持久、可观察、全本地。里面有什么：",
    features: {
      engines: {
        label: "十一大引擎，一间办公室",
        desc: "Claude Code、Codex、Grok、Kimi、Antigravity、Qwen、OpenCode、Crush、pi、Copilot 与 Cursor —— 在同一楼层并肩工作的实时智能体。",
        descPlain: "十一个 AI 助手 —— Claude、Codex、Cursor、Gemini、Grok 等 —— 在同一间共享办公室里并肩工作。"
      },
      clone: {
        label: "{{godName}} 就是你的克隆",
        desc: "你的克隆经营着整个楼层——分流请求、分配任务，只把真正需要你的事升级给你。",
        descPlain: "你的克隆 {{godName}} 接收你的请求，把工作交给合适的智能体，只在关键时刻打扰你。"
      },
      memory: {
        label: "长期记忆",
        desc: "每个智能体都记笔记，汇聚成一个共享、可搜索的记忆宫殿。",
        descPlain: "智能体会记住自己做过的事，不必每次都从零开始。"
      },
      commandCenter: {
        label: "命令中心",
        desc: "终端 · 楼层 · 记忆 · 动态 · 任务 · 触发器，一个控制面搞定。",
        descPlain: "一个仪表盘，查看工作进度、智能体的记忆、任务和触发器。"
      },
      guardrails: {
        label: "护栏",
        desc: "按智能体的令牌预算、引导→约束→停止的断路器，以及人工批准。",
        descPlain: "支出限制和安全停止让智能体保持受控——它们在大动作前还能先问你。"
      },
      hires: {
        label: "现成招聘",
        desc: "从智能体画廊拿一个预配置的智能体，一键生成。",
        descPlain: "一键从画廊雇一个现成智能体——无需任何设置。"
      }
    }
  },
  providerBlurb: {
    claude: "Claude Code — Anthropic",
    codex: "Codex — OpenAI",
    antigravity: "Antigravity — Google Gemini",
    qwen: "Qwen — 在你的机器上运行本地 Qwen 模型",
    gemini: "Gemini CLI —— Google Gemini",
    cursor: "Cursor Agent CLI —— 使用你的 Cursor 额度（Luna、Composer 等）"
  },
  home: {
    descPlain: "为应用创建一个新的空文件夹作为家。应用记住的一切——它自己的设置和你智能体的记忆——都存放在这里。像 ~/HarnessAgents 这样的地方就很合适。如果它不存在，我们会为你创建。",
    desc: "选择一个文件夹，harness 会在其中存放自己的文件——智能体元数据、日志，以及你从这里创建的任何新仓库。像 ~/HarnessAgents 这样的地方就是个不错的默认选择。不存在的话我们会创建它。",
    placeholder: "/path/to/HarnessAgents",
    createPick: "创建 / 选择",
    pick: "选择",
    notePlain: "你日常不需要打开这个文件夹——它只是应用存放笔记的地方，这样重启时什么都不会丢。",
    note: "把它想成「市政厅」。harness 把智能体状态固定在那里，这样重启后会话可以重新接续。"
  },
  orchestrator: {
    descPlain: "{{godName}} 就是你的克隆——他读取你的请求，拆成任务，分给合适的智能体。他是楼层的老板；而你仍然是他的老板。选择用什么 AI 引擎驱动他。",
    desc: "{{godName}} 就是你的克隆——你刚认识的那层楼的老板。他分流你的请求、分配任务、管理团队，同时把真正需要你的情况升级上来。选择驱动他的引擎和模型；给他一个更长上下文、更强能力的模型。",
    cliAgentPlain: "一个<strong>CLI 智能体</strong>是运行在你电脑上的 AI 编程助手 —— 常见的有 Claude Code（Anthropic）、Codex（OpenAI）和 Antigravity（Google Gemini）。<strong>你的克隆体</strong>是常驻运行、打理整个办公室的那一个。我们推荐使用 Opus 4.8（1M）的 Claude Code。其他引擎之后可以随时添加或切换。",
    cliAgent: "每个选项都是一个<strong>CLI 引擎</strong>（Claude Code、Codex、Antigravity/Gemini，或本地代理如 Qwen）。标记为 INSTALLED 的引擎已在本机就绪；INSTALLS ON FIRST RUN 表示应用会在 {{godName}} 首次启动时进行安装。<strong>你的克隆体</strong>（{{godName}}）是统筹整个 hive 的引擎。推荐：Claude Code · Opus 4.8 · 1M。其他提供方之后可按智能体逐一接入。",
    recommended: "推荐",
    workersOnly: "仅限临时工",
    workersOnlyHint: "暂时无法接收蜂巢邮件，因此不能运行你的分身。雇佣临时工时仍然可用。",
    model: "模型",
    modelNote: "这只设置 {{godName}} 的引擎。之后你可以在每个智能体上运行其他提供商。"
  },
  repos: {
    descPlain: "添加你的项目。项目就是一个文件夹——可以放代码、文档、笔记，或任何你想让智能体处理的文件。你可以新建一个文件夹，也可以选现有的，随时还能再加。",
    desc: "添加你想让智能体工作的仓库。每个文件夹都会成为一个项目（楼层上的一个房间）——多个智能体可以共享一个。之后随时可再加。",
    emptyPlain: "还没有添加项目。可选——你可以之后再添加。",
    empty: "还没有添加仓库。可选，但建议添加。",
    addProject: "添加项目",
    addRepo: "添加仓库"
  },
  permissions: {
    autonomyHead: "智能体可以自行做到什么程度？",
    autoLabelPlain: "让智能体自主工作",
    autoLabel: "自主工作（自动模式）",
    autoOnPlain: "开。智能体不停下来询问就执行任务——最顺畅的体验。",
    autoOffPlain: "关。智能体在改文件或运行命令前会暂停并询问你。",
    autoOn: "开。智能体从不暂停——Claude 运行 bypassPermissions，Codex 绕过批准 + 沙箱，等等。",
    autoOff: "关。每个智能体在编辑/执行 shell 命令前都会询问（Claude 默认，codex -a untrusted，…）。",
    autoNotePlain: "智能体在自己的项目里工作时效果最好。之后可以随时更改，包括针对单个智能体。",
    autoNote: "「控制室」体验的正确默认值；在生产仓库上是个坑。可在添加智能体对话框中按智能体覆盖。",
    reliabilityHead: "你离开时保持一切运转",
    reliabilityDescPlain: "即使你离开，你的智能体也会按计划在实时终端中继续工作。这些设置让你保持知情，并让一切继续运转。",
    reliabilityDesc: "你的智能体会按计划在实时终端中继续工作。如果你的电脑完全休眠，这些定时器会暂停，等你回来再补上——什么都不会丢，只是可能跑得晚一些。",
    keepAwake: "离开时保持工作",
    keepAwakeDesc: "强保活：有智能体活跃时阻止电脑休眠，这样即使你离开，计划和终端也能准时触发。更耗电——最好接电源。默认关闭。",
    notifications: "桌面通知",
    notificationsDesc: "智能体需要你或终端需要抢救时提醒你——即使你不在。第一次触发时你的系统可能会请求权限。",
    openAtLogin: "开机启动",
    openAtLoginDesc: "重启后自动重新启动 harness，让计划任务自行恢复。无提示——立即生效。",
    stayAwake: "接电源时保持唤醒（手动）",
    stayAwakeDescMac: "macOS 只允许你自己设置这一项。在「电池」→「选项」中，开启「防止显示器关闭时自动进入睡眠」（接电源适配器时），这样显示器休眠时定时器也能继续触发。没有防休眠设置的话 Mac 仍会真正休眠——工作会保存并在唤醒后补上。",
    stayAwakeDescWindows: "Windows 只允许你自己设置这一项。在「设置」→「系统」→「电源和电池」→「屏幕和睡眠」中，将「使用电源时，使设备进入睡眠状态」设为「从不」（或延长时间），这样定时器也能继续触发。没有防休眠设置的话 Windows 仍会真正休眠——工作会保存并在唤醒后补上。",
    stayAwakeDescLinux: "你的桌面环境只允许你自己设置这一项。请查找电源设置面板（例如 GNOME 设置 →「电源」，或 KDE 系统设置 →「电源管理」），并在接电源时关闭自动休眠/挂起。没有防休眠设置的话系统仍会真正休眠——工作会保存并在唤醒后补上。",
    openBatteryMac: "打开电池设置",
    openBatteryWindows: "打开电源设置",
    setItUp: "开始设置",
    next: "下一步",
    teamHead: "团队",
    teamNote: "你在加入时选择了这一项。可随时在“触发器”的“网络”中更改。"
  },
  errPickHome: "请先选择 harness 主文件夹。",
  errCreateHome: "无法创建 harness 主文件夹",
  errEngineNotInstalled: "{{label}} 尚未安装。请先安装它并点击“重新检查”，或选择其他引擎。",
  org: {
    settingUpFor: "正在为 {{org}} 设置"
  }
};
const office$9 = {
  clone: {
    noCredential: "{{host}} 要求登录，但你的{{office}}没有为它保存任何凭据。请在那个办公室中为 {{host}} 添加一个 Git 仓库连接，然后重试。",
    refused: "{{host}} 不接受你的{{office}}为它保存的令牌。请检查该令牌是否仍然有效、能否访问这个仓库，或在 {{host}} 的 Git 仓库连接中输入新的令牌。然后重试。",
    notReached: "无法从你的{{office}}连接到 {{host}}。没有克隆任何内容。请重试。",
    notHttps: "这个仓库的地址不是 https 地址。你的{{office}}只通过 https 克隆。请使用这个仓库的 https 地址。",
    twoForHost: "你的{{office}}中有两个 {{host}} 的 Git 仓库连接，所以两个都不会被使用。请删除其中一个，然后重试。应用无法再次显示已删除的令牌。"
  },
  readByAgents: "你的{{office}}中的智能体可以读取这个办公室保存的一切：你的自定义凭据、它的连接密钥，以及它在 Claude Code 和 Codex 上的登录。只在那里保存这个办公室的每个智能体都可以拥有的内容。",
  keys: {
    providers: {
      head: "用自己的登录，或你的密钥。",
      line: "你的 {{office}} 运行 Claude Code、Codex、Antigravity、Grok 和 OpenCode。除非你在集成中为这个办公室开启 AI 提供商密钥，否则每个引擎都使用自己的登录。密钥按 token 计费。"
    },
    custom: {
      info: "你的{{office}}中的智能体需要的任何内容，例如服务令牌，都可以用名称和值保存在这里。应用不会再次显示已保存的值。这个办公室的每个智能体启动时，都会通过同名环境变量读取它。已在运行的智能体要到下次启动时才能读取。",
      notSaved: "你的{{office}}无法保存此内容。没有任何更改。请重试。",
      lostHead: "请重新输入密钥。",
      lostNames: "你的{{office}}保存的密钥文件已损坏，且没有留下完好的副本。该文件已移到一旁，没有删除。请重新输入这些密钥：{{names}}。该文件中可能还有其他密钥。",
      lostAny: "你的{{office}}保存的密钥文件已损坏，且没有留下完好的副本。该文件已移到一旁，没有删除。请重新输入该文件中的所有密钥。",
      storeUnreadable: "无法读取你的{{office}}保存的密钥。其中可能包含的自定义机密不会显示。在修复之前，智能体启动时不会获得自定义机密，这里也无法保存任何内容。",
      tooLong: "一个机密最多 64 KB。没有保存任何内容。",
      badValue: "{{name}} 的值包含无法提供给智能体的字符。没有保存任何内容。请以纯文本重新粘贴该值。",
      tooMuch: "你的{{office}}的机密合计将超过 512 KB。没有保存任何内容。请移除不再需要的机密，或使用更短的值。",
      noLauncher: "你的{{office}}无法向智能体提供机密，所以没有保存任何内容。",
      tooMuchAtOnce: "待保存的内容太多。请先按“保存”，然后再添加这一个。",
      tooManyAtOnce: "一次保存的更改太多。没有保存任何内容。请撤销其中一些，按“保存”，然后再做其余的更改。",
      row: {
        reservedKept: "这个名称在你的{{office}}中是保留的，所以这个机密不会提供给智能体。要把它的值提供给智能体，请用另一个名称添加它。你需要知道这个值。“移除”会清除这一个。",
        unopened: "你的{{office}}无法读取这个机密，所以它不会提供给智能体。要修复，请用相同的名称再添加一次。你需要知道这个值。“移除”会清除它。"
      }
    }
  },
  agent: {
    row: {
      engineNotRun: "{{engine}} 无法在这个办公室中运行，所以 {{name}} 没有启动。",
      secretsNotHanded: "无法把这个办公室的凭据交给 {{name}}，所以它没有启动。",
      noEngine: "这个办公室中没有安装 {{engine}}，所以 {{name}} 没有启动。",
      folderGone: "{{name}} 的文件夹已不在这个办公室中。启动会新建一个空文件夹。旧文件夹中的文件不会恢复。",
      folderGoneStarted: "{{name}} 已在一个新的空文件夹中启动，因为它的旧文件夹已不在这个办公室中。旧文件夹中的文件不在那里。",
      folderLinkOut: "{{name}} 的文件夹是指向这个办公室之外的链接，所以 {{name}} 没有启动。",
      startFailed: "无法启动 {{name}}。请重试。",
      officeStartFailed: "办公室无法启动 {{name}}。请重试。"
    },
    secretsNoWay: "你的{{office}}无法把它的自定义凭据交给智能体，所以 {{name}} 没有启动。要在没有这些凭据的情况下启动智能体，请在“设置，密钥与凭据”中删除它们。以后再添加时你需要它们的值。"
  },
  conn: {
    head: {
      notSaved: "Not saved.",
      keyNotSaved: "密钥未保存。",
      unconfirmed: "可能未保存。",
      notRemoved: "Not removed.",
      cannotRead: "无法读取。"
    },
    noStore: "你的{{office}}没有设置为保存密钥，所以没有保存任何内容。",
    keysUnreadable: "无法读取你的{{office}}保存的密钥，所以没有保存任何内容。",
    providerAddress: "在你的{{office}}中，{{provider}} 的密钥只能和 {{provider}} 自己的地址一起保存。请使用那个地址，或把这个地址添加为自定义 REST API 连接。",
    addressHasKey: "在你的{{office}}中，已保存的密钥不会转到新地址。要更改地址，请重新输入密钥并保存。",
    notSaved: "你的{{office}}无法保存这个连接。没有任何改变。请重试。",
    keyNotSaved: "这个连接已保存在你的{{office}}中，但没有保存你输入的密钥。请重新输入密钥并保存。",
    unconfirmed: "无法连接到你的{{office}}，所以无法确认你的更改。办公室恢复后，请用同一个名称再保存一次。",
    notRemoved: "你的{{office}}无法删除这个连接。它仍在列表中，它的密钥可能已经没有了。请重试，或重新输入密钥以继续使用。",
    keyTooLong: "密钥最多 64 KB。没有保存任何内容。",
    test: "你的{{office}}还不能测试。你可以在{{mainOffice}}的窗口中测试同一个连接。",
    keysHere: "你的{{office}}中的智能体不会向你要密钥。请在这里设置每个密钥。",
    git: {
      host: {
        label: "git 主机地址",
        help: "必须以 https:// 开头。SSH 地址暂不可用。",
        notHttps: "地址必须以 https:// 开头。",
        hostOnly: "只输入主机，例如 https://github.com，后面不要加任何内容。",
        taken: "你的{{office}}已有一个 {{host}} 的 Git 仓库连接。请修改那个连接，或先删除它。"
      },
      user: {
        label: "User name",
        help: "你在这个主机上的用户名。"
      },
      token: {
        label: "Access token",
        help: "在这个主机上创建一个可以读写仓库的令牌，并只允许它访问这个办公室需要的仓库。你的{{office}}中的智能体可以用它克隆、拉取和推送。",
        changeNote: "新令牌在智能体下次启动时生效。你的{{office}}中已在运行的智能体在那之前继续使用旧令牌。要立即停用旧令牌，请在 {{host}} 撤销它。"
      },
      remove: {
        body: "已保存的令牌会从你的{{office}}中删除。那里已在运行的智能体会继续使用它，直到再次启动。要立即停用它，请在 {{host}} 撤销它。"
      }
    },
    secretNote: "只写：应用不会再次显示已保存的值。",
    empty: "连接是你的智能体通过应用访问的 REST API。",
    userHint: "这一对中的左半部分，通常是邮箱。你的密钥是右半部分。",
    storeUnreadable: "无法读取你的{{office}}保存的密钥。在这个问题解决之前，需要密钥的连接对智能体不可用，这里也无法保存任何内容。",
    row: {
      keyUnopened: "你的{{office}}无法读取为这个连接保存的密钥，所以智能体无法使用它。请重新输入密钥并保存。"
    }
  },
  accounts: {
    notYetHead: "办公室中暂不可用。",
    notYet: "你的{{office}}暂不能连接你的账户。使用密钥的连接在这里可用。"
  },
  gpuError: "办公楼层丢失了 GPU 上下文。\n\n同时使用 GPU 的终端太多了。\n关闭几个智能体终端，或重启应用，即可恢复。",
  errand: {
    water: [
      "给植物浇水 🌿",
      "给植物们喝点水",
      "它们长得真快"
    ],
    window: [
      "开窗透透气 🍃",
      "一点新鲜空气",
      "今天微风不错"
    ],
    dispenser: [
      "接点水喝 💧",
      "补水时间",
      "保持精神"
    ],
    fridge: [
      "冰箱里有什么好东西？",
      "谁拿走了我的酸奶？",
      "随便看看…"
    ],
    shelf: [
      "看看书架 📚",
      "有什么新东西吗？",
      "好东西真多"
    ],
    bin: [
      "把废纸清掉 🗑️",
      "收拾桌子的日子",
      "稍微整理一下"
    ],
    smoke: [
      "这层楼自己就能运转 🚬",
      "老板休息一下。",
      "思考人生 🚬",
      "我宣布……休息一下"
    ]
  },
  suckUp: [
    "{{godName}}，已经交付了 {{done}} 个任务。加薪吗？🥺",
    "老板，这周完成了 {{done}} 个任务！",
    "一如既往的好眼光，老板！",
    "我正要去做那件事！",
    "今天领带不错，{{godName}}",
    "努力工作，老板！💪",
    "史上最好的老板。真心话。"
  ],
  gossip: [
    "他到底写过代码没有？",
    "又一个拖了一小时的「快速同步」…",
    "「世界上最好的老板」？那个杯子是他自己买的",
    "他把我的任务据为己有，说是他的主意",
    "说真的，那股雪茄味…",
    "他浇了那盆植物。就一盆。他自己的。",
    "你听见了吗？「我宣布……休息一下」"
  ],
  cheer: [
    "完成！✔",
    "漂亮",
    "收工",
    "上线 🚀",
    "又搞定一个",
    "拿下了",
    "记入战绩"
  ],
  smallTalk: {
    project: "{{name}} 有新进展吗？",
    latest: "有哪些工作已完成？",
    finished: "“{{title}}”已完成。",
    report: "我负责的部分已经做完了。",
    thanks: "谢谢你告诉我。",
    raise: [["预算里有我的加薪！", "快，截图！"]],
    meeting: [
      ["会议取消了。", "停播一集还是全剧终？"],
      ["为什么默哀一分钟？", "我们在这里失去了一小时。"],
      ["开个站会？", "咱们才刚坐下。"],
      ["还有别的议题吗？", "取消下次会议？"],
      ["什么实现了自动化？", "为延期道歉的邮件。"],
      ["省了多少时间？", "给我一小时讲讲。"],
      ["这张表归谁管？", "现在归它管我们。"],
      ["五年计划是什么？", "找到 HDMI 转接头。"]
    ],
    cafe: [
      ["咖啡是现煮的吗？", "它还记得以前的标志。"],
      ["咖啡浓吗？", "它都会自己搅拌了。"],
      ["还有饼干吗？", "碎屑算吗？"]
    ]
  },
  mugs: {
    empty: "没有干净的杯子了…",
    brewing: "正在冲一杯新的",
    washing: "在洗杯子"
  },
  activity: {
    waiting: "等待中",
    needsYou: "需要你",
    compacting: "正在压缩上下文",
    looping: "循环中，断路器已启动",
    runningFloor: "正在管理办公室",
    idle: "空闲",
    live: {
      thinking: "正在思考",
      resumed: "已恢复",
      readingInbox: "正在读收件箱",
      readingMessage: "正在读新消息",
      startingUp: "正在启动",
      reconnecting: "正在重新连接",
      breakerCleared: "断路器已解除",
      revivedAfterSleep: "休眠后已恢复",
      startedFresh: "已重新开始，未找到上次会话",
      worktreeGone: "工作树已不存在，正在使用基础仓库",
      spawned: "刚启动",
      awaiting: "等待中",
      waitingOnYou: "在等你",
      waitingOnOrchestrator: "在等协调者",
      asking: "正在提问",
      using: "正在使用 {{tool}}",
      restarting: "正在重启",
      continuing: "正在继续",
      recreatingTerminal: "正在重建终端",
      switchingTo: "正在切换到 {{engine}}"
    }
  }
};
const stationFloor$9 = {
  packFailed: "{{name}} 无法加载，所以改为显示 Munder Difflin。所有智能体都还在。",
  gpuUnavailable: "楼层无法获取 GPU 上下文。\n\nGPU 可能仍在重启，或同时使用它的终端太多了。\n关闭几个智能体终端，或重启应用，即可恢复楼层。",
  startFailed: "楼层无法启动：{{error}}",
  crew: {
    chat: "说句话",
    errand: "马上回来",
    back: "回去干活"
  },
  data: {
    lead: "负责人",
    member: "成员",
    onHold: "已暂停",
    minutes_one: "{{count}} 分钟",
    minutes_other: "{{count}} 分钟",
    context: "上下文 {{pct}}%",
    tokens: "{{n}} 个 token",
    cost: "${{usd}}",
    field: {
      name: "名字",
      character: "角色",
      role: "身份",
      status: "状态",
      tool: "工具",
      station: "位置",
      context: "上下文",
      tokens: "Token",
      cost: "费用",
      engine: "引擎",
      taskTitle: "任务",
      unread: "未读",
      onHold: "已暂停",
      timeInStatus: "当前状态时长"
    }
  }
};
const error$9 = {
  tag: "错误",
  panel: "无法显示{{where}}。应用的其他部分不受影响。",
  app: "应用出错，停止了绘制。你的智能体仍在运行。",
  tryAgain: "重试",
  reload: "重新加载窗口"
};
const recovery$9 = {
  title: "窗口在 {{time}} 崩溃，已重新加载。",
  body: "你的智能体一直在运行。崩溃前的终端输出不会再显示，新的输出照常出现。",
  ok: "好"
};
const looks$9 = {
  title: "{{theme}} 中的外观",
  sub: "只有 {{theme}} 使用这个外观。在其他楼层，这个智能体保留原来的角色。",
  body: "体型",
  colours: "颜色",
  shirt: "上衣",
  custom: "自定义颜色"
};
const projectTheme$9 = {
  title: "选择项目主题",
  intro: "新项目会从这个楼层开始。之后可以在设置里更改，所有智能体都会一起过去。",
  folder: "新项目位于 {{path}}",
  starts: "由 {{god}} 开启这个项目",
  captain: "{{god}} 坐上舰长席",
  office: "原来的办公室楼层",
  starhike: "星舰舰桥",
  create: "创建项目",
  notEmpty: "请为新项目选择一个空文件夹。",
  errTag: "文件夹"
};
const integrity$9 = {
  paused: "已暂停",
  title: "无法读取{{file}}，对它的更改已暂停。",
  body: "应用没有覆盖它，并保留了一份副本：{{copy}}。修好文件或放回一份完好的副本后，更改会自动恢复。",
  defaults: "在此之前，应用使用默认设置运行。",
  show: "显示文件",
  file: {
    config: "你的设置文件（config.json）",
    tasks: "任务看板（tasks.json）",
    registry: "智能体列表（registry.json）"
  },
  saveBlocked: "未保存：无法读取你的设置文件，所以更改已暂停。"
};
const graphics$9 = {
  auto: "自动",
  gpu: "GPU",
  cpu: "仅 CPU",
  drawing: "当前绘制方式：{{what}}",
  onCpu: "处理器（CPU）",
  onCpuFallback: "处理器（CPU），因为显卡无法使用",
  onGpuNoName: "显卡（GPU），暂时还不知道名称",
  unknown: "未知，系统还没有报告",
  restartNeeded: "已保存。「{{mode}}」在重启后生效。",
  restartNow: "立即重启",
  confirm: "重启会停止 {{count}} 个正在运行的智能体。现在重启吗？",
  restart: "重启",
  later: "稍后",
  saveFailed: "无法保存图形设置，没有任何改变。"
};
const codexLayer$9 = {
  tag: "未启动",
  title: "{{agent}} 尚未启动。这个文件夹有自己的 Codex 设置。",
  body: "如果 {{agent}} 在这里启动，Codex 还会加载代码仓库里的这些文件，未经审查。它们可以启动 MCP 服务器、运行钩子、设定命令规则：",
  kind: {
    config: "设置，可以启动 MCP 服务器",
    hooks: "钩子，在智能体的事件发生时运行的命令",
    rules: "命令规则，决定它可以运行什么",
    agents: "智能体文件，可以启动 MCP 服务器并设置智能体的指令",
    hookFiles: "钩子文件，可以运行命令"
  },
  more: "还有 {{count}} 个文件",
  more_one: "还有 1 个文件",
  unreadable: "这里没有应用能读取的设置文件；为安全起见，仍把这个文件夹算在内",
  allowAll: "允许这些文件夹并启动",
  trust: "只有在信任这个代码仓库时才允许。之后可以在设置的「智能体与模型」中撤回。",
  allow: "允许此文件夹并启动",
  notNow: "暂不"
};
const history$9 = {
  prompt: "提示",
  reply: "回复",
  start: "本次会话开始",
  compacted: "对话已压缩",
  loadOlder: "加载更早的",
  jump: "跳到最新",
  footer: "只读，来自 {{engine}} 自己的会话记录。",
  cut: "（已截断）",
  empty: "还没有内容。智能体第一次回复后，这里会显示历史。",
  unsupported: "这个引擎没有应用能读取的记录。终端是唯一的历史。",
  readFailed: "无法读取历史。应用稍后会再试一次。"
};
const where$9 = {
  history: "历史"
};
const setupPanel$9 = {
  versionNotice: "已安装 {{installed}}。本应用基于 {{pinned}} 测试。未做任何更改。",
  title: "前置条件",
  checking: "正在检查已安装的工具…",
  summary: "{{ready}} / {{total}} 就绪{{missing}}",
  summaryMissing: " · {{count}} 个推荐项缺失",
  recheck: "重新检查",
  checkingBtn: "检查中…",
  statusReady: "就绪",
  statusMissing: "缺失",
  statusNotSetUp: "未设置",
  recommended: "推荐",
  docs: "文档 →",
  askDesc: "{{godName}} 可以为你安装 {{count}} 个缺失的推荐工具。这会填好他的派发框——在你按下派发前不会运行任何东西。",
  askDescPlural: "{{godName}} 可以为你安装 {{count}} 个缺失的推荐工具。这会填好他的派发框——在你按下派发前不会运行任何东西。",
  allReady: "所有推荐项都已安装。上面的单个引擎都是可选的——只设置你实际使用的即可。",
  askMichael: "让 {{godName}} 设置一切",
  sections: {
    prerequisites: {
      title: "前置条件",
      blurb: "其他一切所依赖的基础。"
    },
    memory: {
      title: "记忆层",
      blurb: "跨你所有智能体所学内容的语义回忆。"
    },
    engine: {
      title: "智能体引擎",
      blurb: "你的智能体所运行的 CLI。你只需要实际使用的那些——不是全部。"
    }
  }
};
const aiEngines$9 = {
  providers: "AI 引擎提供商（BYOK）",
  providersDesc: "OpenCode、Crush、pi.dev 和 Qwen 引擎的本地端点和默认模型。它们的 API 密钥在「集成」的「密钥与凭据」下。Claude Code 和 Codex 使用各自的登录。",
  apiKeys: "API 密钥",
  setCheck: "已设置 ✓",
  keyStoredPlaceholder: "••••••••（已存储——输入以替换）",
  keyPlaceholder: "粘贴 {{label}} 密钥",
  saved: "已保存",
  failed: "失败",
  cleared: "已清除",
  localEndpoint: "本地端点 · 默认模型（按引擎）",
  defaultModelPlaceholder: "默认模型（提供商/模型）",
  runningOpenModels: "要跑开源模型？分步指南：",
  runOnOpenModels: "在开源模型上运行 Munder Difflin",
  setUpMacMini: "在 Mac Mini 上配置",
  autoModeCaveat: "⚠ 在自动模式下，这些引擎以完整的文件系统 + shell 访问权限运行（无沙箱）——就像 Claude 的绕过模式。把自动模式关掉（通用页）即可让它们先询问。与真实模型调用的端到端实测仍在等待你的密钥 / 本地 LLM。"
};
const devicePicker$9 = {
  microphone: "麦克风",
  speaker: "扬声器",
  systemDefault: "系统默认",
  namesHint: "设备名称会在你首次启动语音会话并授予麦克风权限后显示。麦克风选择在 {{godName}} 下次连接时生效；扬声器实时切换。"
};
const realtimeToggle$9 = {
  talk: "说话",
  connecting: "…",
  listening: "聆听中",
  speaking: "说话中",
  working: "工作中",
  helpOff: "与 {{godName}} 对话——启动语音会话",
  helpConnecting: "正在连接 {{godName}}…",
  helpListening: "聆听中——{{godName}} 正在听你说话（点击停止）",
  helpSpeaking: "{{godName}} 正在说话（点击停止）",
  helpWorking: "{{godName}} 正在运行工具——麦克风已静音（点击停止）",
  noKeyTitle: "Talk 需要你的 OpenAI API 密钥（用于 Realtime 语音 API）。可在设置 → 语音中添加。",
  whyDisabled: "为什么 Talk 被禁用？",
  popoverBody: "通话需要 OpenAI API 密钥。密钥只保存在这台电脑上，OpenAI 按语音分钟计费。",
  setItUpNow: "现在就去设置",
  createKeyAt: "在此创建密钥："
};
const updatesSection$9 = {
  title: "更新",
  onVersion: "你当前是 v{{v}}",
  checkingDetail: "正在检查新版本…",
  availableHeadline: "v{{version}} 已可用",
  availableDetail: "你当前是 v{{v}}。立即下载——下载完成后会提示你重启。",
  downloadBtn: "下载 v{{version}}",
  downloadingHeadline: "正在下载 v{{version}}",
  downloadingDetail: "已完成 {{percent}}%。你可以继续工作；重启由你自己决定。",
  downloadedHeadline: "v{{version}} 已就绪，可安装",
  downloadedDetail: "重启 Munder Difflin 以完成从 v{{v}} 的更新。",
  restartBtn: "重启以更新",
  manualDetail: "此安装无法自行更新——请从发布页面下载。",
  manualDetailReason: "此安装无法自行更新（{{reason}}）——请从发布页面下载。",
  openReleaseBtn: "打开发布页面",
  errorHeadline: "更新检查失败",
  errorDetail: "{{message}}（你当前是 v{{v}}）。",
  retryBtn: "重试",
  latestHeadline: "v{{v}} 是最新版本",
  latestDetail: "你已经是最新版本——无需安装。",
  checkAgainBtn: "再次检查",
  idleDetail: "更新每 6 小时自动检查一次。想确认的话可以现在检查。",
  checkBtn: "检查更新",
  downloadManually: "手动下载",
  downloadManuallyTitle: "下载 v{{version}} 安装程序并自行替换应用",
  manualDownloadingTitle: "<b>v{{version}} 正在你的浏览器中下载。</b>",
  manualDownloadingBody: "下载完成后，退出本应用，将新版本覆盖安装到当前版本之上，重新打开并选择同一个项目。在 {{os}} 上："
};
const triggersTab$9 = {
  intro: "所有无需你输入就能启动工作的方式。",
  schedules: "计划任务",
  schedulesBlurb: "按固定周期运行提示词。",
  context: "上下文",
  contextBlurb: "当智能体的上下文占满时压缩或清空。",
  webhooks: "Webhook",
  webhooksBlurb: "让外部系统把工作投进来。",
  network: "网络",
  networkBlurb: "组织中的队友在这台机器上被允许访问什么。"
};
const contextSection$9 = {
  cloud: {
    notYet: "已保存，暂未运行。你的{{office}}中的智能体还不会自动压缩或清空。你的规则会保留。在你的{{mainOffice}}中，它们照常运行。",
    summary: "{{rules}}，已保存",
    unread: "无法读取规则。无法连接到你的{{office}}，所以这里没有可更改的内容。没有任何改变。",
    tryAgain: "重试"
  },
  loading: "稍等…",
  intro: "压缩在智能体的一轮结束、且上下文达到或超过指示条时运行。不报告令牌数的引擎改由定时器压缩。清空按自己的定时器运行，且上下文至少要达到它的指示条。指示条为 0% 意味着只看定时器。",
  compact: "压缩",
  compactBlurb: "对上下文做摘要，让对话继续下去。",
  clear: "清空",
  clearBlurb: "丢弃上下文。不做任何摘要。",
  clearCaution: "清空会把上下文扔掉——它不是压缩的缩小版。正在执行任务的智能体会忘记自己在做什么。除非你以其他方式保留上下文，否则请保持关闭。",
  extraFocus: "额外重点",
  extraFocusHint: "追加到提供方的压缩命令之后。留空则发送裸命令。",
  extraFocusPlaceholder: "摘要必须保留的内容…",
  command: "命令",
  commandHint: "原样发送。留空则发送裸清空命令。",
  bothOff: "都关闭",
  off: "关闭。",
  hintEvery: "每 {{interval}} 一次，且上下文超过 {{pct}}% 时。",
  noSoonerThan: "不早于每",
  contextBar: "上下文指示条",
  contextBarHint: "窗口满到什么程度才允许运行。0% = 只看时间。",
  bigWindows: "大窗口指示条",
  bigWindowsHint: "用于约 1M 令牌的窗口，那里即使较小的占比也是海量文本。",
  hintCompact: "一轮结束时达到 {{pct}}%（{{tokens}} 令牌）即压缩，1M 窗口为 {{large}}%（{{largeTokens}} 令牌）。",
  fallbackEvery: "备用定时器，用于不报告令牌数的引擎",
  fallbackEveryHint: "报告令牌数的智能体不等这个定时器。它在一轮结束且达到指示条时压缩。",
  tokensSmall: "在 200k 窗口上是 {{tokens}} 令牌。",
  tokensLarge: "在 1M 窗口上是 {{tokens}} 令牌。",
  compactBarHint: "一轮结束时达到这个量就压缩。",
  zeroBarHint: "0% = 只看定时器。",
  switchClear: "切换工作时清空",
  switchClearBlurb: "当智能体被唤醒去做另一项工作，且它的会话已足够久时，它先写好交接文件，然后上下文被清空，再拿到新工作。",
  switchClearHint: "切换工作时，且同一会话已持续 {{interval}}。",
  switchClearAfter: "仅在会话持续超过",
  switchClearHeld: "智能体有子智能体在运行时，清空会等待。没有清空命令的引擎不受影响。",
  switchClearCodexSize: "Codex 智能体的对话文件超过 100 MB 时也会被清空，即使此项已关闭。"
};
const schedulesSection$9 = {
  justNow: "刚刚",
  ago: "{{unit}} 前",
  "in": "{{unit}} 后",
  summaryNone: "无",
  summary: "{{on}} / {{total}} 开启",
  nothingScheduled: "还没有计划任务。",
  addSchedule: "添加计划",
  newSchedule: "新计划",
  label: "名称",
  labelPlaceholder: "这次运行是做什么的",
  goesTo: "发送给",
  everyone: "所有人",
  prompt: "提示词",
  promptPlaceholder: "每次运行逐字发送。",
  fired: "{{time}} 前触发",
  notFired: "尚未触发",
  next: "下次 {{time}}",
  beat: "♥ 心跳",
  noPrompt: "未设置提示词。",
  saved: "已保存",
  when: "何时",
  beatCeiling: "心跳频率会根据楼层的繁忙程度调整，因此这是上限，而非精确间隔。"
};
const webhooksSection$9 = {
  summaryNone: "无",
  summary: "{{count}} · {{state}}",
  live: "在线",
  offline: "离线",
  intro: "任何持有 URL 和密钥的人都能把工作投进来。每个端点有各自的密钥，所以撤销一个调用方不会影响其他调用方。",
  noEndpoints: "还没有端点。",
  minting: "生成中…",
  addWebhook: "添加 webhook",
  newEndpointHint: "新端点默认关闭。复制它的 URL 和密钥，然后开启。",
  unnamed: "未命名",
  reachable: "可达",
  noUrlYet: "尚无 URL",
  serverOffline: "服务器离线",
  name: "名称",
  namePlaceholder: "谁来调用它",
  postTo: "POST 到",
  noAddressYet: "此端点还没有公共地址。隧道接上后就会显示。",
  serverNotListening: "webhook 服务器未在监听，所以还没有可提供的地址。",
  secret: "密钥",
  secretHint: "调用方在 x-md-webhook-secret 请求头中回显此值。",
  trust: "信任",
  bodySchema: "请求体 Schema",
  editSchema: "编辑 schema",
  schemaDesc: "入站请求体必须符合的样子",
  notValidJson: "不是有效的 JSON——{{error}}。未保存任何内容。",
  saved: "已保存",
  saveSchema: "保存 schema",
  sure: "确定？",
  deleteIt: "删除",
  keep: "保留"
};
const triggersUi$9 = {
  custom: "自定义",
  customEllipsis: "自定义…",
  min: "分",
  every: "每隔…",
  onDays: "按星期…",
  at: "在",
  weekdays: "工作日",
  everyDay: "每天",
  pickDayHint: "至少选择一天，否则它将永远不会运行。"
};
const triggerHistory$9 = {
  justNow: "刚刚",
  ago: "{{unit}} 前",
  "in": "{{unit}} 后",
  kindDirective: "指令",
  kindCommunication: "沟通",
  decisionPending: "需要你",
  decisionApproved: "已批准",
  decisionRejected: "已拒绝",
  decisionAuto: "自动放行",
  emptyMessage: "（空消息）",
  showLess: "显示更少",
  showAll: "显示全部 {{count}} 个字符",
  tailRejected: "你拒绝了这条。没有向 hive 发送任何内容。",
  tailNoReply: "尚无回复。{{godName}} 在跟进。",
  waitingForYou: "等待你",
  unnamedSource: "未命名来源",
  from: "来自",
  to: "发给",
  unknown: "未知",
  theySent: "对方发送",
  weReplied: "我们回复",
  weSent: "我们发送",
  pendingDirectiveDesc: "批准后这条会发给 {{godName}}，他会让 hive 投入工作。拒绝则丢弃——什么都不会运行。",
  pendingDesc: "批准后 {{godName}} 会阅读这条。拒绝则丢弃——什么都不会运行。",
  approveTitle: "把这条消息转给 {{godName}}",
  oneSec: "稍等…",
  approve: "批准",
  rejectTitle: "丢弃这条消息。不发送任何内容",
  reject: "拒绝",
  task: "任务 {{id}}",
  sectionWebhooks: "Webhook",
  sectionWebhooksBlurb: "投递到你的 webhook 端点的一切，以及 {{godName}} 回复的内容。",
  heldOne: "有 1 条消息被暂存，等待你的决定。",
  heldMany: "有 {{count}} 条消息被暂存，等待你的决定。",
  decideFailed: "没有送达。请重试。",
  clearFailed: "无法清除。请重试。",
  emptyWebhookTitle: "还没有 webhook 消息。",
  emptyWebhookBody: "当有内容投递到你的端点时，它会出现在这里，下面是 {{godName}} 的回复。目前还没有调用进来。在 Webhook 下添加一个端点，即可获得一个可以分发出去的 URL。",
  clearConfirm: "删除全部 {{count}} 条消息？记录将永久消失。",
  deleteThem: "删除",
  keepThem: "保留",
  clearHistoryTitle: "删除此分区的历史记录",
  clearHistory: "清除历史记录"
};
const fileTree$9 = {
  loading: "加载中…",
  copyPathTitle: "复制路径到剪贴板",
  namePlaceholder: "名称",
  newFile: "新建文件",
  newFolder: "新建文件夹",
  rename: "重命名",
  copyPath: "复制路径",
  moveToBin: "移到废纸篓"
};
const fileEditor$9 = {
  file: "文件",
  edit: "编辑",
  preview: "预览",
  editTitle: "编辑源代码",
  previewTitle: "渲染预览（基于已保存的文件）",
  openInIde: "在 IDE 中打开",
  openInIdeTitle: "在完整 IDE 中打开此文件",
  closeTitle: "关闭（Esc）"
};
const gitTab$9 = {
  notARepo: "不是 git 仓库。",
  notARepoHint: "在智能体的终端里运行 git init。",
  detachedHead: "游离 HEAD",
  refresh: "刷新",
  sectionStatus: "状态",
  sectionBranches: "分支",
  sectionLog: "日志",
  staged: "已暂存",
  changes: "更改",
  untracked: "未跟踪",
  clean: "工作区干净",
  noCommits: "尚无提交",
  modified: "已修改",
  added: "已添加",
  deleted: "已删除",
  renamed: "已重命名",
  unmerged: "未合并",
  copyPath: "复制路径"
};
const fullscreenTerminal$9 = {
  showAgentList: "显示智能体列表",
  hideAgentList: "隐藏智能体列表——全宽终端",
  lightTheme: "切换到浅色主题",
  darkTheme: "切换到深色主题",
  toggleTheme: "切换深色模式",
  exitFullscreen: "退出聚焦模式（Esc）",
  addAgent: "添加智能体",
  respawnTitle: "从上次会话重新生成：{{names}}——ID 相同，记忆和收件箱会自动重新挂载",
  contextTitle: "上下文：{{used}} / {{limit}} 令牌（{{pct}}%）",
  modelTitle: "模型：{{model}}",
  cliDefault: "CLI 默认",
  closeAgent: "关闭 {{name}}——结束进程并归档智能体",
  ideTip: "打开 IDE：浏览并编辑 {{name}} 工作区中的文件，并将他们未提交的更改作为差异查看。",
  openIdeAria: "打开 IDE",
  openTerminalTip: "在 {{cwd}} 中打开你的系统终端应用 —— 位于该智能体文件夹中的普通 shell，与该智能体自己的终端相互独立。",
  openTerminalAria: "在该智能体的文件夹中打开系统终端"
};
const memoryPanel$9 = {
  pill: "🧠 记忆",
  pillActive: "🧠 记忆",
  openTitle: "搜索你的智能体积累的共享记忆",
  title: "HIVE 记忆",
  intro: "你的智能体跨会话记住的内容，彼此共享。按语义搜索，而不只是精确匹配关键词。",
  notSetUp: "未设置",
  onReady: "开 · 就绪",
  onGettingReady: "开 · 准备中…",
  turnOff: "关闭",
  turnOn: "开启",
  notInstalled: "语义搜索尚未安装。",
  setUpInPrereqs: "在前置条件中设置 →",
  plainNotesStill: "没有它，智能体仍然会记普通笔记。",
  searchLanguage: "搜索语言",
  modelFast: "快速",
  modelFastDetail: "仅英文 · 约 90 MB",
  modelMultilingual: "多语言",
  modelMultilingualDetail: "所有语言 · 约 300 MB",
  searchPlaceholder: "按语义搜索…",
  nothingMatched: "还没有匹配项。",
  searchFailed: "无法搜索"
};
const threads$9 = {
  noSubject: "（无主题）",
  empty: "还没有对话。该智能体收到的消息会以对话线程的形式显示在这里。",
  less: "收起",
  more: "更多",
  replyPlaceholder: "回复 {{name}}…",
  send: "发送"
};
const skillsTab$9 = {
  installed: "已安装",
  browse: "浏览",
  searchInstalled: "搜索已安装的技能…",
  searchCatalog: "搜索技能目录…",
  categoryTitle: "目录发布的分类",
  allCategories: "全部分类",
  allPublishers: "全部发布者",
  loading: "加载中…",
  refresh: "刷新",
  scanning: "扫描中…",
  noSkillsInstalled: "还没有安装技能。打开「浏览」看看有哪些可用。",
  nothingMatches: "没有匹配该搜索的内容。",
  openFolder: "打开文件夹",
  shipsWithApp: "随应用内置",
  deleteConfirm: "删除 {{name}}？",
  removing: "删除中…",
  uninstall: "卸载",
  loadingCatalog: "正在加载目录…",
  cachedCopy: "显示缓存的副本——{{error}}。",
  matching: "{{count}} 个匹配",
  matchingFirst: "{{count}} 个匹配 · 显示前 {{shown}} 个",
  curatedBy: "由 abubakarsiddik31/claude-skills-collection 精选",
  installing: "安装中…",
  install: "安装",
  learnMore: "了解更多",
  installFailed: "安装失败",
  removeFailed: "无法移除",
  uninstallFailed: "卸载失败",
  catalogUnreachable: "无法访问目录"
};
const workersTab$9 = {
  stopping: "停止中",
  working: "工作中",
  liveWorkers: "运行中的临时工",
  liveIntro: "{{godName}} 为每项工作启动的临时工。它们跑完任务、在会话中回复，然后自动结束。",
  noneRunning: "目前没有运行中的临时工。",
  repliesToSlack: "回复到 Slack 会话线程",
  stoppingEllipsis: "停止中…",
  stop: "停止",
  workerIdTitle: "临时工 / PTY id",
  baseBranchTitle: "工作树所基于的分支",
  base: "base：{{branch}}",
  upSinceTitle: "自生成以来的时间",
  up: "已运行 {{age}}",
  idleTitle: "自上次终端输出以来的时间",
  ptyGone: "PTY 已消失",
  idle: "空闲 {{age}}",
  tokensTitle: "累计令牌（输入+输出+缓存）",
  tokens: "令牌 {{value}}",
  uncapped: "无上限",
  preserved: "保留的工作树（{{count}}）",
  preservedIntro: "已结束但工作树中仍有未合并工作的临时工。会被保留，不会自动丢弃，工作合入基础分支后自动回收。",
  keptAgo: "{{age}} 前保留"
};
const memoryGraph$9 = {
  topics: "主题",
  refresh: "刷新",
  readingMemory: "正在读取记忆…",
  topicsShown: "显示 {{shown}} / {{total}} 个主题",
  loadingMemory: "正在加载记忆…",
  messageLinks: "{{count}} 条消息连接",
  knowsAbout: "{{a}} 知道关于「{{b}}」",
  messagesLast: "{{count}} 条消息 · 最近：{{act}}",
  noMemory: "尚未记录记忆。",
  legendRequest: "请求",
  legendQuery: "询问",
  legendPropose: "提议",
  legendAgreeDone: "同意/完成",
  legendRefuse: "拒绝",
  legendInformTopic: "告知/主题"
};
const integrations$9 = {
  where: {
    officeKey: {
      here: "这台电脑不保存 xAI 密钥。这里的 Grok 使用自己的登录。",
      cloudLine: "当没有有效的 xAI 登录时，你的云端办公室中的 Grok 会使用此密钥并按 token 计费。你的云端办公室中的 Claude Code 和 Codex 智能体也能读取它。保存后启动的智能体会拿到它。",
      kept: "你的云端办公室中保存了一个密钥。它不会再次显示。",
      removing: "保存时从你的云端办公室中移除。",
      placeholder: "粘贴密钥",
      replace: "粘贴新密钥以替换",
      label: "用于你的云端办公室的 xAI 密钥"
    },
    title: "运行位置",
    here: "这台电脑",
    cloud: "云端办公室",
    chip: {
      here: "这台电脑",
      cloud: "云端办公室",
      both: "两处",
      off: "关闭"
    },
    hereOn: "已开启。这台电脑上的智能体可以使用。",
    hereOff: "在这台电脑上已关闭。",
    cloudOn: "已开启。即使这台电脑休眠，你的云端办公室中的智能体也能使用。",
    cloudOff: "在你的云端办公室中已关闭。",
    noOffice: "你还没有云端办公室。它会在这台电脑休眠时运行你的智能体。",
    rent: "租用 Cloud Office",
    notSetUp: "Cloud Office 尚未设置。你的套餐包含一个。",
    setUp: "设置",
    away: "目前未连接到这台电脑。从侧边栏打开你的 Cloud Office，即可在这里看到全部内容。",
    asleep: "目前处于休眠状态。唤醒你的 Cloud Office，即可在这里看到全部内容。",
    notYet: "暂不可用",
    connHere: "已开启。密钥留在这台电脑上。",
    connNotYet: "在这里粘贴的连接暂时无法到达云端办公室。",
    ghHere: "这台电脑上的智能体使用你的令牌。",
    keyHere: "这台电脑上需要此密钥的引擎会使用它。",
    keyCloud: "开启后，你的云端办公室中接受此密钥的引擎会使用它并按 token 计费，而不是用它们自己的登录。你的云端办公室中的 Claude Code 和 Codex 智能体也能读取它。保存后启动的智能体会拿到它。",
    keyNotYet: "AI 提供商密钥暂时无法到达云端办公室。",
    secretHere: "已保存在这台电脑上。它的智能体可以读取。",
    slack: {
      answersIn: "应答位置",
      cloudLine: "这台电脑休眠时也能工作。",
      hereLine: "仅在这台电脑唤醒时。",
      now: "正在这里应答。",
      pickedForYou: "为你选好的。",
      notSetUp: "设置完成后，Slack 将在{{place}}应答。",
      moves: "保存后 Slack 将移到{{place}}。",
      placeHere: "这台电脑",
      placeCloud: "你的 {{office}}",
      postTitle: "智能体可以在 Slack 发帖",
      postLine: "智能体可以在 Slack 主动发起消息，而不只是回复。",
      postOn: "智能体可以从这里发起消息。",
      postOff: "智能体在这里只回复。",
      postSetUp: "请先设置 Slack，再选择智能体从哪里发帖。",
      postNotHere: "目前只有 Slack 应答的位置可以发帖。",
      postNotSaved: "无法保存你的云端办公室的发帖设置。"
    }
  },
  nango: {
    item: {
      title: "通过 Nango 连接",
      line: "由 Nango 保护的集成",
      connected: "已连接 {{n}} 个"
    },
    search: "搜索集成",
    connected: "已连接",
    all: "所有集成",
    edit: "编辑",
    remove: "移除",
    open: "打开它的页面",
    card: {
      notCallable: "智能体暂时无法调用"
    },
    editNote: "暂时无法重新登录此账号。要使用其他账号，请移除此账号后重新连接。",
    again: "重新登录",
    againLine: "通过 Nango 重新登录 {{app}}，可以用同一个账号，也可以换一个账号。它的智能体和运行位置保持不变。",
    waiting: "请在浏览器中完成。登录后，账户会自动显示在这里。",
    againWaiting: "请在浏览器中完成。重新登录后，这里会自动更新。",
    againExpired: "登录页面已过期。点击重新登录以打开新的页面。",
    againFailed: "无法开始重新登录。请重试，或移除后重新连接。",
    againHere: "请打开这台 Mac 的窗口来重新登录。",
    againToast: "{{provider}} 已重新登录。",
    done: "完成",
    connectedLine: "{{app}} 已连接。",
    againDone: "{{app}} 已重新登录。"
  },
  hub: {
    head: {
      title: "集成",
      summary: "已设置 {{set}} 个 · {{look}} 个需要查看"
    },
    mach: {
      here: "这台电脑",
      cloud: "云端办公室"
    },
    tab: {
      apps: "应用和服务",
      providers: "AI 提供商",
      keys: "密钥和机密"
    },
    kind: {
      "in": "传入的事件",
      inBody: "外部发生了事情，你的办公室就会醒来处理。",
      use: "智能体可以使用",
      useBody: "你的智能体通过登录或 API 令牌在其他服务中操作。",
      count: "已开启 {{n}} 个",
      all: "显示全部"
    },
    name: {
      account: "{{app}} 账号",
      slackApp: "Slack 应用",
      githubGit: "用于 git 和 gh 的 GitHub"
    },
    preset: {
      token: {
        use: "API 令牌，智能体可以使用",
        both: "API 令牌，带来工作，智能体也可以使用"
      }
    },
    list: {
      search: "搜索应用和服务",
      connected: "已连接",
      elsewhere: "在另一个办公室",
      webhooks: "Webhook",
      others: "所有应用和服务",
      custom: "自定义 API",
      nango: "通过 Nango 登录",
      preset: "预设",
      addHook: "添加 webhook",
      none: "没有匹配项。"
    },
    line: {
      "in": "带来工作",
      use: "智能体可以使用",
      both: "带来工作，智能体也可以使用",
      answered: "由 {{name}} 回答",
      repos: "{{n}} 个仓库",
      allRepos: "所有仓库",
      keyFailed: "密钥失败"
    },
    chip: {
      on: "开启",
      off: "关闭",
      live: "在线",
      look: "需要查看",
      connected: "已连接",
      soon: "即将推出",
      waiting: "正在等待 GitHub",
      token: "已通过令牌连接"
    },
    sec: {
      "in": "传入的事件",
      use: "智能体可以做什么",
      activity: "活动"
    },
    "in": {
      off: "关闭。连接不会开启这些事件。",
      "switch": "发生这些事件时唤醒我的办公室",
      pr: "拉取请求",
      issues: "议题",
      checks: "失败的检查",
      push: "推送",
      who: "谁来回答",
      address: "粘贴到 {{app}} 的地址",
      secret: "机密",
      copy: "复制",
      noEvents: "{{app}}本身不会带来事件。要从{{app}}唤醒你的办公室，请添加 webhook。"
    },
    use: {
      gh: {
        line: "一个连接。git、gh 和 GitHub API 都使用它，在这台电脑和云端办公室都一样。",
        connect: "连接 GitHub",
        waiting: "请在浏览器中完成。此页面会自动更新。",
        account: "已以 {{who}} 登录 GitHub",
        can: "他们可以用 git 克隆和推送，使用 gh，并读取和修改这些仓库中的议题和拉取请求。",
        adv: "GitHub Enterprise 或其他主机：使用令牌",
        host: "主机",
        old: "你之前有两个 GitHub 令牌：GitHub API 和 Git 仓库。它们仍可使用。连接一次即可替换这两个令牌。",
        tokenOnly: "粘贴一个令牌。git、gh 和 GitHub API 都使用它。",
        tokened: "已用令牌连接。git、gh 和 GitHub API 都使用它。令牌决定它们能访问哪些仓库。",
        cloudLine: "这会把这台电脑上的令牌复制一份到你的云端办公室。git、gh 和 GitHub API 在那里使用它。",
        cloudNoToken: "请先在这台电脑上连接 GitHub，或在云端办公室的窗口中设置。",
        restart: "正在运行的智能体重启后才会拿到新令牌。"
      },
      repos: "仓库",
      reposAll: "所有仓库",
      reposSel: "选定的仓库",
      reposMore: "没有列出？在 GitHub 上添加",
      agents: "哪些智能体",
      agentsAll: "所有智能体",
      agentsSel: "选定的智能体",
      token: "API 令牌",
      tokenSave: "智能体永远看不到令牌。",
      customHelp: "将基础 URL 指向任意 REST API，然后选择它接收密钥的方式：Bearer 令牌、你命名的标头、带前缀的标头、查询参数、HTTP 基本验证，或不需要。",
      moreFields: "更多设置",
      test: "测试连接",
      disconnect: "断开连接",
      connect: "连接",
      cloudSw: "在云端办公室使用",
      noAct: "Webhook 只带来事件。这里没有任何内容能让智能体执行操作。",
      soon: "登录 {{app}} 即将推出。目前没有需要设置的内容。",
      keyFailed: "此密钥未通过测试。通过之前，智能体无法使用 {{app}}。",
      signedIn: "智能体使用你的 {{app}} 登录。他们永远看不到密码或令牌。"
    },
    sl: {
      what: "大家在 Slack 里给你的办公室写消息，由你选择的智能体在消息串中回答。",
      line: "Slack 线路",
      useLine: "智能体只通过这条线路回答。Slack 不会作为服务提供给智能体去其他地方读取或发帖。",
      post: "自动在 Slack 发帖",
      postLine: "发布并非从 Slack 发起的更新。",
      setup: "设置：令牌和频道",
      bot: "Bot 令牌",
      app: "App 令牌",
      channel: "频道 ID",
      manifest: "复制清单"
    },
    cl: {
      hook: "云端办公室还不能接收 webhook 调用。"
    },
    foot: {
      idle: "不会自动保存。按保存以应用更改。",
      discard: "放弃",
      save: "保存"
    },
    cancel: "取消",
    prov: {
      line: "智能体引擎运行所用的密钥。"
    },
    keys: {
      line: "智能体按名称使用的你自己的机密。"
    },
    key: {
      saved: "已保存",
      unset: "未设置"
    }
  },
  slack: {
    answersIn: {
      title: "回复所在",
      desc: "一个 Slack 应用只在一个办公室回复。移动时会先关闭当前回复处的 Slack。",
      auto: "自动（当前为{{office}}）",
      here: "{{office}}（这台电脑）",
      moving: "正在移动",
      moved: {
        word: "Slack 现在在你的{{office}}回复。",
        offHere: "这台电脑上的已关闭。",
        offThere: "你的{{office}}中的 Slack 已关闭。"
      },
      still: "没有任何改动。Slack 仍在 {{where}} 回复。",
      unreachable: "无法联系你的{{office}}。",
      refused: "{{office}} 拒绝了。",
      badTarget: "这里不认识那个办公室。",
      failed: "无法移动 Slack。",
      force: {
        word: "无法联系 {{office}}，它的 Slack 可能仍在运行。",
        text: "如果仍在这里打开，在联系上你的{{office}}之前两边都可能回复，消息会分散到两边。",
        button: "仍在这里打开"
      },
      forced: {
        word: "Slack 现在在这台电脑上回复。",
        text: "无法联系云端办公室，它的 Slack 可能仍在运行。在联系上之前，两边都可能回复，消息会分散到两边。"
      },
      missing: {
        word: "还没有设置 Slack。",
        text: "先在这台电脑上连接 Slack，再选择它在哪里回复。"
      },
      tryAgain: "重试",
      rowLine: "选择 Slack 在哪个办公室回复。",
      whose: "这个 Slack 应用属于这台电脑，在这台电脑自己的窗口中设置。移动会把它带到办公室。"
    }
  },
  errLabel: "请给它一个名称。",
  errId: "无法从该名称派生出有效的 ID。",
  errBaseUrl: "必须填写基础 URL。",
  errBaseUrlFormat: "基础 URL 必须是 https://（或用于本地目标的 http://127.0.0.1 / localhost）。",
  errHeader: '请求头名称必须是 1–64 个字符，由 A–Z、0–9 或 "-" 组成。',
  couldNotSave: "无法保存。",
  added: "集成已添加。",
  updated: "集成已更新。",
  removed: "已移除「{{label}}」。",
  couldNotRemove: "无法移除。",
  testFailed: "测试运行失败。",
  connected: "✓ 已连接",
  connectedWith: "✓ 已连接（{{status}}）",
  failed: "✕",
  backToList: "← 集成",
  pickTemplate: "选择模板",
  galleryDesc: "选择你要连接的内容。模板会设置默认值。未列出的服务请选「自定义 REST」。",
  anyHttpApi: "任意 HTTP API",
  "continue": "继续",
  backToTemplates: "← 模板",
  needsSecret: "需要一个 {{label}}",
  publicApi: "公共 API——无需密钥",
  label: "名称",
  labelHint: "显示在你的列表中。ID",
  fixed: "固定",
  baseUrl: "基础 URL",
  baseUrlHint: "由 {{label}} 模板设置。",
  preset: "预设",
  authentication: "认证",
  setByTemplate: "由模板设置",
  headerName: "请求头名称",
  headerHint: "密钥以 {{header}}: <secret> 的形式发送。",
  saved: "已保存",
  replaceKey: "替换密钥",
  pasteYour: "粘贴你的",
  writeOnly: "只写",
  secretDesc: "在主进程中加密存储，之后不再显示。要更改，请粘贴新密钥——旧密钥无法读回。",
  blankKeepsKey: "留空以保留已保存的密钥。",
  availability: "可用性",
  enabled: "已启用",
  disabled: "已禁用",
  availableToAll: "✓ 所有临时工可用",
  notAvailableYet: "临时工暂不可用",
  addSecretToEnable: "添加密钥并启用即可使其可用。",
  readyOnceSaved: "保存后即就绪。",
  disabledNoUse: "已禁用。任何临时工都不能使用。",
  v1Note: "每个已启用的集成都授予所有临时工。按临时工划分权限即将推出。",
  testConnection: "测试连接",
  testing: "测试中…",
  testAfterSave: "先保存集成，再测试实时连接。",
  testLiveDesc: "使用已存储的密钥对基础 URL 执行一次实时只读探测。",
  saveIntegration: "保存集成",
  saveChanges: "保存更改",
  title: "集成",
  titleDesc: "连接外部工具，让你的智能体能够读取并对它们采取行动。密钥在主进程中加密存储，之后不再显示。",
  addIntegration: "添加集成",
  empty: "还没有集成。连接 GitHub 或自定义 REST API，让你的智能体可以使用它。",
  addFirst: "添加你的第一个集成",
  count: "{{count}} 个集成 · {{usable}} 个对临时工可用",
  needsSecretShort: "需要密钥",
  test: "测试",
  edit: "编辑",
  screen: {
    greyed: {
      inbound: {
        cloud: "云端办公室还不能接收 Webhook 调用。"
      },
      slack: {
        cloud: "云端办公室还不能接收来自 Slack 的消息。",
        name: "Slack 消息"
      }
    },
    title: "集成",
    summary: "已设置 {{set}} 项 · {{look}} 项需要查看",
    orchestrator: "协调者",
    listLabel: "集成列表",
    search: "搜索集成和密钥",
    filter: {
      label: "显示",
      all: "全部",
      look: "需要查看"
    },
    group: {
      connected: "已连接的应用",
      providers: "AI 服务商",
      chat: "聊天应用",
      webhooks: "Webhook",
      apps: "智能体使用的应用",
      keys: "密钥与凭据",
      accounts: "你的账户"
    },
    run: {
      providers: "AI 服务商",
      custom: "自定义密钥"
    },
    notAdded: "尚未添加。智能体永远看不到密钥。",
    addApp: "添加应用",
    noneConnected: "还没有连接任何应用。在下方选一个。",
    webhookBadge: "Webhook",
    providerKey: {
      set: "{{name}}：密钥已保存",
      unset: "{{name}}：还没有密钥"
    },
    keysPage: {
      title: "密钥与凭据",
      line: "服务商密钥 {{set}}/{{total}} · 自定义 {{custom}} 个",
      chip: "已保存 {{n}} 个",
      back: "全部密钥与凭据",
      noSecrets: "还没有你自己的密钥。"
    },
    addWebhook: "添加 Webhook",
    addSecret: "添加密钥",
    newSecret: "新密钥",
    nothingLooks: "没有需要查看的项。",
    needLookCount: "需要查看：{{count}}",
    pickOne: "在左侧选择一个集成。",
    on: "开",
    off: "关",
    answeredBy: "由谁回复",
    tab: {
      label: "{{name}} 的分页",
      setup: "设置",
      who: "由谁回复",
      activity: "动态"
    },
    foot: {
      idle: "不会自动保存。按「保存」应用更改。"
    },
    chip: {
      slack: {
        off: "关闭",
        needs: "需要设置",
        events: "缺少事件",
        live: "实时",
        down: "未连接",
        starting: "启动中",
        moved: "在办公室"
      },
      hook: {
        unsaved: "未保存",
        off: "关闭",
        creating: "启动中",
        ready: "开启",
        failed: "需要查看",
        removing: "保存时删除"
      },
      conn: {
        off: "关闭",
        needsKey: "需要密钥",
        failed: "需要查看",
        passed: "开启",
        ready: "开启",
        removing: "保存时删除",
        unsaved: "未保存"
      },
      key: {
        saved: "已保存",
        unset: "未设置",
        pending: "未保存"
      }
    },
    line: {
      off: "关闭",
      starting: "启动中",
      slackMoved: "在你的{{office}}回复。",
      slackMovedElsewhere: "在另一个办公室回复。",
      answeredBy: "由 {{name}} 回复",
      offAnsweredBy: "已关闭。开启后由 {{name}} 回复",
      liveIn: "在 {{team}} 实时连接",
      addedOnSave: "按「保存」后添加",
      removedOnSave: "按「保存」后删除",
      hookFailed: "它的地址没能创建",
      hookCreating: "正在创建地址",
      customSecret: "每个智能体都能读取",
      conn: {
        off: "已关闭。智能体无法调用",
        needsKey: "需要它的密钥",
        failed: "密钥未通过测试",
        passed: "已连接，测试通过",
        ready: "已连接"
      }
    },
    slack: {
      needsEvents: "缺少事件：{{events}}",
      checkAgain: "再检查一次",
      workspace: "{{team}} 工作区"
    },
    who: {
      webhookLead: "谁来接这个 Webhook 的调用。没有指定智能体的 Webhook 交给下面的默认智能体。该智能体停止时由 {{godName}} 回复。",
      thisWebhook: "这个 Webhook",
      defaultShared: "所有未指定智能体的 Webhook 共用。"
    },
    key: {
      value: "密钥",
      replace: "新值",
      stored: "已保存。输入新的即可替换"
    },
    conn: {
      removeOnSave: "按「保存」后会删除这个连接。"
    },
    activity: {
      reading: "读取中",
      empty: "暂无内容",
      emptyLine: "经由这个集成进出的内容会显示在这里，最新的在前。",
      unsaved: "保存之后才会开始记录。",
      fallback: {
        "in": "收到了一条内容",
        out: "发出了一条内容",
        error: "有一项失败了",
        info: "发生了一件事"
      }
    },
    addSheet: {
      customApi: "自定义 API 集成",
      webhook: {
        github: "Issue、Pull Request 和推送",
        linear: "来自 Linear 的 Issue 和评论",
        telegram: "发给你的 Telegram 机器人的消息",
        custom: "任何能调用网址的服务"
      }
    }
  },
  accounts: {
    confirmLine: "要连接你的账户，请确认这台电脑。",
    tilesHead: "尚未连接",
    viaNango: "你将通过我们的连接合作伙伴 Nango 登录。",
    gmailSendOnly: "这个连接只能发送邮件。要让智能体读取你的邮件，请在引擎里直接连接 Gmail：Claude Code 用 claude.ai 的 Gmail 连接器，Codex 用 Gmail 插件。",
    tile: {
      "google-mail": "发送邮件",
      "google-calendar": "读取和更改日历事件",
      "google-drive": "只读取和更改你的智能体创建的文件",
      notion: "读取和更改你共享的页面",
      github: "读取和更改仓库与 Issue",
      linear: "读取和更改 Issue",
      jira: "读取和更改 Issue",
      slack: "读取和发送消息"
    },
    tileOther: "读取和更改你登录时允许的内容",
    notCallable: "可以连接，但智能体暂时还不能使用",
    everyAgent: "所有智能体",
    useOnMac: "在这台 Mac 上使用",
    useInCloud: "在云端办公室使用",
    agentsMac: "这台 Mac 上的智能体",
    agentsCloud: "你的云端办公室里的智能体",
    allAgents: "所有智能体",
    allAgentsOn: "对这个办公室的所有智能体开启",
    desc: "{{line}}。你为其开启的智能体会在那里以你的身份行事。",
    macOff: "「在这台 Mac 上使用」已关闭，所以这里没有智能体能使用它。",
    cloudOff: "「在云端办公室使用」已关闭，所以那里没有智能体能使用它。",
    noOffice: "还没有云端办公室使用它。",
    asleep: "唤醒你的云端办公室后才能更改这些。",
    unreachable: "无法连接你的云端办公室，所以现在不能更改这些。",
    macAgentsHere: "这些是这台 Mac 的智能体。打开这台 Mac 的窗口来更改它们。",
    disconnectHere: "打开这台 Mac 的窗口来断开连接",
    disconnectSub: "从这台 Mac 和你的云端办公室移除它",
    comingSoon: "即将推出",
    notAvailable: "暂不可用",
    partSaved: "其中一些没有保存。开关显示的是现在已保存的状态。请重试。",
    keysCloud: "自定义 {{count}} 个，其中 {{inCloud}} 个在你的云端办公室里",
    keysMac: "自定义 {{count}} 个，在这台 Mac 上",
    more: "更多",
    key: {
      inCloud: "你的云端办公室里有一份副本。",
      onlyHere: "只在这台 Mac 上。",
      reserved: "只在这台 Mac 上。你的云端办公室保留了这个名称自用。要在那里使用此密钥，请用另一个名称添加它。",
      reservedSent: "你的云端办公室里有一份副本，但它保留了这个名称自用，所以智能体拿不到它。关闭开关即可删除那份副本。",
      unreachable: "未保存。无法连接你的云端办公室。密钥仍在这台 Mac 上。",
      refused: "未保存。你的云端办公室没有接收副本。请重试。"
    }
  },
  officeHooks: {
    move: {
      busy: "请先保存或放弃其他 webhook 的改动，再选择这个 webhook 落在哪里。",
      toCloud: "按下保存后带着新密钥移到你的云端办公室。然后把新地址和密钥粘贴到另一个应用里。",
      toHere: "按下保存后带着新密钥移到这台电脑。然后把新地址和密钥粘贴到另一个应用里。",
      keptHere: "云端办公室没有接收 {{name}}，所以它留在这台电脑上。",
      keptCloud: "{{name}} 没能保存到这台电脑，所以它留在云端办公室。",
      rowCloud: "保存后移到云端办公室",
      rowHere: "保存后移到这台电脑"
    },
    notAvailable: {
      word: "这个版本里没有",
      text: "这个版本无法把 webhook 调用送到 Cloud Office。没有任何改动。"
    },
    reading: "正在读取你的 Cloud Office。",
    unreachable: {
      word: "没能连上你的 Cloud Office",
      text: "这是它上次给出的清单。没有任何改动。",
      said: "它说 {{error}}。"
    },
    tryAgain: "再试一次",
    removedOnSave: "按下保存，这个 webhook 就会消失。",
    switchLabel: "在你的 Cloud Office 里开启 {{name}}",
    who: {
      label: "谁来回应",
      orchestrator: "办公室的统筹者",
      orchestratorNamed: "{{name}}，办公室的统筹者"
    },
    address: {
      label: "粘贴到另一个应用里的地址",
      info: "只要办公室在运行，就算这个应用关着，这个地址也一直有效。"
    },
    secret: {
      label: "密钥",
      once: "现在就复制，之后不会再显示。",
      set: "密钥已经放好。办公室保管它，不会交还。",
      none: "还没有密钥。"
    },
    mode: {
      label: "什么能通过",
      info: "严格模式会扣住每条消息，直到你同意。",
      choice: {
        strict: "每条消息都替我扣住",
        "allow-all": "全部放行",
        "communication-only": "消息放行，工作扣住"
      }
    },
    held: {
      title: "等你同意: {{n}}",
      none: "没有在等的东西。",
      from: "来自 {{name}}",
      someone: "没有名字的来访者",
      approve: "同意",
      decline: "拒绝",
      failed: "没能连上你的办公室。没有任何改动。"
    },
    landsIn: {
      label: "落在",
      here: {
        title: "这台电脑",
        sub: "这台电脑醒着的时候，调用落在这里。"
      },
      cloud: {
        title: "Cloud Office",
        sub: "就算这个应用关着，调用也会落在你的办公室。",
        none: "你还没有 Cloud Office。它在这台电脑睡着时也能接住调用。",
        notYet: "还不行。Telegram 只能把机器人指向这台电脑。"
      },
      rent: "租一个 Cloud Office"
    },
    error: {
      officeUnreachable: "没能连上你的 Cloud Office。没有任何改动。",
      tooOld: "你的 Cloud Office 还不能接住 webhook 调用。下次更新之后就可以了。",
      noSecretStore: "你的办公室还不能保管密钥，所以没有保存。",
      badSecret: "这个密钥对你的办公室来说太长了。没有保存。",
      notSaved: "你的办公室没有保存。请再试一次。"
    }
  }
};
const kanban$9 = {
  count: "{{count}} 项任务",
  newWorkHint: "有新工作？派发给 {{godName}}（监控标签页）",
  colTodo: "待办",
  colDoing: "进行中",
  colBlocked: "已阻塞",
  colDone: "已完成",
  openTaskDetails: "打开任务详情",
  needsYouTitle: "等待你的回答——见「问我」标签页",
  dismissTitle: "忽略此任务（从看板上移除）",
  dismissAria: "忽略任务",
  taskTitle: "任务",
  unassigned: "未分配",
  noDescription: "（此卡片没有描述）",
  humanQA: "人工问答",
  awaitingAnswer: "等待你的回答——「问我」标签页",
  dependsOn: "依赖",
  assign: "分配",
  priority: "优先级 {{level}}/5"
};
const queueComposer$9 = {
  recording: "● 录音中——点击停止转写",
  transcribing: "转写中…",
  voice: "语音",
  busyQueued: "{{name}} 正在忙——{{count}} 条排队中",
  heldFloor: "暂挂——投递已全楼层暂停",
  heldDraft: "暂挂——{{name}} 的终端提示行有未发送文本",
  heldPicker: "暂挂——{{name}} 的终端里有一个斜杠命令选择器开着",
  heldExited: "暂挂——{{name}} 的终端已退出",
  heldPrompt: "暂挂：{{name}} 正在终端里请求权限或回答。请在那里回答，在此之前不会输入任何内容",
  wakeUnconfirmed: "未确认：已向 {{name}} 输入邮件，但没有迹象表明它已接收。不会自动重新输入",
  wakeUnconfirmedTitle: "再向 {{name}} 输入一次这些邮件。请先查看它的终端：可能已经送达。",
  sendingOneByOne: "正在逐条发送给 {{name}}…",
  pausedTitle: "整个楼层的自动投递已暂停。在命令中心恢复，或对下面的消息使用「立即发送」。",
  dropToAttach: "拖放以附加",
  queue: "队列",
  closePicker: "关闭选择器",
  recoverPrompt: "恢复提示",
  clearAllTitle: "清空所有排队消息",
  clearAll: "全部清空",
  removeAttachment: "移除附件",
  messagePlaceholder: "给 {{name}} 发消息",
  busyPlaceholder: "{{name}} 正在忙——排队发消息",
  files: "文件",
  folder: "文件夹",
  collapse: "收起此消息",
  showFull: "显示完整消息",
  seeLess: "收起",
  seeMore: "展开",
  sendNowTitle: "即使自动投递已暂停也投递此消息。它会移到队列最前，终端一空闲就输入。",
  sendNow: "立即发送",
  sendingWhenFree: "空闲后发送…",
  boxGoneChip: "可能已发送",
  boxGoneTitle: "{{name}} 在应用确认这条消息是否送达之前重启了。请查看对话，然后重新输入或移除它。在此之前，后面的消息都不会发送。",
  movedChip: "未确认",
  movedTitle: "已在 {{name}} 的终端中输入并按下 Enter，但 {{name}} 没有把它当作提示接收：Enter 可能回答了屏幕上的其他内容。它不会自动重新输入。请查看终端，然后重新输入或移除它。在此之前，后面的消息都不会发送。",
  stuckChip: "卡在输入框中",
  stuckTitle: "已输入到 {{name}} 的终端但未发送。它发出之前，后面的消息都不会发送。",
  pressReturn: "按回车",
  pressReturnTitle: "再按一次提交键。输入框中的文字将按原样发送。",
  typeAgain: "重新输入",
  typeAgainTitle: "重新输入整条消息。请先清空输入框，否则两段文字会连在一起。",
  removeFromQueue: "从队列移除",
  ffNoKeyTitle: "听写需要一个免费的 Groq API 密钥。点击即可添加。",
  ffStopTranscribe: "停止并转写",
  ffTitle: "自由输入——向队列听写。点击，或按住 Option（⌥）。",
  stop: "停止",
  ffHowEnable: "如何启用听写？",
  ffSetupTitle: "设置听写",
  ffSetupIntro: "说话代替打字。Groq 负责转写，其免费额度足以覆盖——无需绑卡，零成本。",
  ffCreateKey: "在以下地址免费创建密钥",
  ffPasteKey: "粘贴到下面并保存",
  ffClickOrHold: "点击「语音」，或按住右侧 Option 键说话",
  ffHoldHint: "单独按住一会儿即可开始；松开后转写到编辑器，发送前可修改。两个 Option 键都可以，Option+按键组合仍会原样到达终端。"
};
const idePanel$9 = {
  workspace: "{{name}} 的工作区",
  workspaceInferred: "IDE 打开时未指定智能体——正在显示 {{name}} 的工作区（当前选中项）",
  assumed: "推测",
  noAgent: "无智能体",
  noWorkspace: "无工作区",
  closeIde: "关闭 IDE（Esc）",
  expandGit: "展开 git 面板",
  collapseGit: "折叠 git 面板——为文件树腾出空间",
  rail: {
    changes: "更改",
    history: "历史",
    compare: "比较"
  },
  refresh: "刷新",
  files: "文件",
  rev: "版本",
  img: "图",
  diff: "差异",
  discardChanges: "放弃更改",
  tabDirtyClose: "关闭。会先询问你保存还是放弃更改。",
  closeTab: "关闭标签页",
  loadingDiff: "正在加载差异…",
  binaryDiff: "二进制文件——无文本差异",
  workingTree: "工作区",
  refreshDiff: "刷新差异",
  mdSourceOnly: "仅源码",
  mdSplit: "源码 + 预览",
  mdPreview: "渲染预览",
  code: "代码",
  split: "分栏",
  preview: "预览",
  viewImage: "查看图片",
  copyPath: "复制路径",
  saveTitle: "保存（Cmd/Ctrl+S）",
  saved: "已保存",
  save: "保存",
  switchWorkspace: "切换",
  switchBlocked: "切换工作区前请先保存更改",
  closeBlocked: "关闭 IDE 前请先保存更改",
  unsaved: {
    title: "未保存的更改",
    tabBody: "如果不保存就关闭，你对 {{file}} 的更改将会丢失。",
    ideBody: "这些文件有尚未保存的更改。如果不保存就关闭 IDE，这些更改将会丢失。",
    cancel: "取消",
    closeWithout: "不保存并关闭",
    saveAndClose: "保存并关闭",
    discardAll: "全部放弃并关闭",
    saveAll: "全部保存并关闭",
    saving: "正在保存…",
    failed: "无法保存 {{files}}，没有关闭任何内容。"
  },
  detach: "分离",
  detachTitle: "在单独的窗口中打开 IDE。之后从办公室打开的每个文件都会到那里。",
  attach: "放回",
  attachTitle: "把 IDE 连同未保存的更改放回办公室窗口。关闭此窗口效果相同。",
  openBlocked: "{{file}} 在 {{name}} 的工作区。请先在这里保存或放弃更改，然后再打开。",
  detachFailed: "IDE 无法在单独的窗口中打开。它和你的更改都留在这里。",
  attachFailed: "办公室窗口没有接回 IDE。它和你的更改都留在这里。请再试一次。",
  here: "当前",
  emptyWhy: "IDE 会打开某个智能体的工作目录，而此窗口中还没有智能体拥有工作目录。",
  emptyStep1: "在侧边栏添加一个智能体。",
  emptyStep2: "添加时为它指定一个工作目录。",
  emptyStep3: "从该智能体再次打开 IDE。",
  nothingOpen: "未打开任何文件",
  nothingOpenHow: "从文件树中选择一个文件，按名称查找，或打开一个已改动的文件查看差异。"
};
const gitPanes$9 = {
  jumpConfirm: '把仓库跳转到 {{sha}}（"{{subject}}"）？\n\n这会脱离 HEAD。若工作区不干净或有智能体正在运行，将自动阻止。',
  nowAt: "现在位于 {{sha}}（游离 HEAD）",
  loadingHistory: "正在加载历史…",
  loadOlder: "加载更早…",
  checkoutTitle: "检出此提交（游离 HEAD）",
  jumpHere: "跳到这里",
  loadingFiles: "正在加载文件…",
  noFileChanges: "无文件更改（合并？）",
  comparing: "比较中…",
  switchConfirm: "把这个仓库切换到 '{{head}}'？\n\n若工作区不干净或有智能体正在运行，将自动阻止。",
  switchedTo: "已切换到 {{head}}",
  baseTitle: "基准——你正在与之比较的分支",
  swapTitle: "交换基准 ↔ 比较",
  compareTitle: "比较——正在查看其更改的分支",
  aheadBehind: "'{{head}}' 领先 {{ahead}}、落后 {{behind}}（相对 '{{base}}'）",
  modeThreeTitle: "显示比较分支自共同祖先以来新增的内容（PR 风格）。点击切换为字面的两点差异。",
  modeTwoTitle: "显示两个分支状态之间的字面差异。点击切换为 PR 风格（比较分支新增了什么）。",
  sinceCommonAncestor: "自共同祖先以来",
  literalDifference: "字面差异",
  switchToTitle: "检出 '{{head}}'",
  switchTo: "切换到 {{branch}}",
  noDifferences: "无差异"
};
const imagePreview$9 = {
  fitTitle: "缩小图片以适配面板",
  oneToOneTitle: "以 1:1 显示每个像素（滚动平移）",
  fit: "适配",
  viewSourceTitle: "在编辑器中打开 SVG 标记",
  viewSource: "查看源码",
  loading: "正在加载图片…",
  decodeFailed: "无法解码此图片——文件可能已损坏或扩展名有误"
};
const team$9 = {
  approval: {
    wantsToSend: "来自 {{machine}} 的 {{godName}} 想向你的蜂巢发送工作",
    allowOnce: "允许一次",
    notNow: "暂不",
    decline: "拒绝",
    alwaysAllow: "始终允许来自 {{name}}",
    more: "更多",
    waiting: "{{count}} 个待处理",
    allowAll: "全部允许",
    declineAll: "全部拒绝",
    empty: "没有等待你处理的内容。",
    expired: "未回应已过期",
    expiredAt: "{{at}} 过期",
    badgeMessage: "消息",
    badgeWork: "工作请求",
    from: "{{machine}} 上的 {{name}}",
    allow: "允许",
    dismiss: "忽略"
  },
  connection: {
    connected: "已连接",
    connecting: "连接中",
    reconnecting: "重新连接中",
    reconnectingAttempt: "重新连接中，第 {{count}} 次",
    offline: "离线",
    networkBlocked: "被你的网络阻止",
    hint: "你与团队其他人的连接",
    networkBlockedHint: "此网络上的防火墙阻止了你与团队的连接。消息会等待，恢复后再发送。",
    stopped: {
      suspended: "已暂停",
      removed: "已移除",
      entitlement: "账单未生效",
      unknown: "已停止",
      moved: "已转到另一台机器",
      elsewhere: "在另一台机器上"
    }
  },
  detail: {
    theyAllow: "他们允许什么",
    youAllow: "你允许他们什么",
    theyAllowBlurb: {
      blocked: "{{name}} 手动批准一切，所以你发送的内容都要等他们。",
      agentsOnly: "你可以和 {{name}} 的 {{godName}} 交谈，但你发送的工作要等他们批准。",
      open: "你发送的工作会直接到达 {{name}} 的智能体，无需等待。"
    },
    theirsToChange: "只有 {{name}} 能在自己的机器上更改这一项。你不能，管理员也不能。",
    messageTheirMichael: "给他们的 {{godName}} 发消息",
    blockedReason: "{{name}} 目前不接收任何内容。",
    whatCrosses: "可以通过什么"
  },
  empty: {
    title: "目前只有你一个人",
    staleTitle: "现在无法查看你的团队",
    staleBody: "你尚未连接。连接恢复后，团队会重新显示在这里。",
    body: "向管理员要一个邀请码，交给应该加入的人。"
  },
  level: {
    blocked: {
      label: "已阻止",
      blurb: "任何东西进入蜂巢前先问我。",
      consequence: "在你批准之前，没有任何东西会到达你的智能体。"
    },
    agentsOnly: {
      label: "仅智能体",
      blurb: "闲聊可以通过，指令需要我批准。",
      consequence: "队友可以和你的 {{godName}} 交谈，但不能直接交给他们工作。"
    },
    open: {
      label: "开放",
      blurb: "消息、指令和交流全部通过。",
      consequence: "队友可以把工作直接发给你的智能体。"
    }
  },
  network: {
    title: "网络",
    blurb: "队友在这台机器上被允许访问什么。由这里执行，不由管理员决定。",
    overrides: "与此不同的人",
    reset: "重置",
    overridesHint: "其他人都遵循上面的设置。{{org}} 的默认值只是一个起点。",
    statusNarrows: "你的状态会叠加在这之上。它只能关闭某个方向，不能打开。",
    followOrg: "改回跟随团队设置"
  },
  revoked: {
    reconnect: "重新连接",
    continueSolo: "不使用团队继续",
    enterCode: "输入新的邀请码",
    signOut: "退出登录",
    signOutConfirm: "再按一次以退出登录",
    signOutHint: "这台机器将退出你的账户、许可证和团队代码，然后打开登录页，让你使用其他账户。你的工作、智能体和设置都会保留。",
    suspended: {
      pill: "已暂停",
      title: "你对 {{org}} 的访问已暂停",
      body: "管理员暂停了你的连接。你的席位仍然属于你，这台机器上的一切都未受影响。",
      note: "管理员在控制台中解除后，请按“重新连接”。"
    },
    removed: {
      pill: "已移除",
      title: "你已不在 {{org}} 中",
      body: "你的席位已释放，这台机器已不再属于团队。你的本地工作、智能体和设置都未受影响。"
    },
    entitlement: {
      pill: "账单未生效",
      title: "{{org}} 的账单未生效",
      body: "你所在组织的账单未生效，因此组织中所有人的网络都已关闭。这台机器上没有任何变化，你的内容也没有丢失。",
      note: "请管理员在控制台中添加银行卡。"
    },
    moved: {
      pill: "已转移",
      title: "你在 {{org}} 的席位已转到另一台机器",
      body: "你的席位代码已在另一台机器上使用，席位现在在那里，这台机器已离开团队。你的本地工作、智能体和设置都未受影响。",
      note: "如需转回这里，请在团队页面获取新代码并输入。"
    },
    unknown: {
      pill: "已停止",
      title: "这台机器已不再连接到 {{org}}",
      body: "你的团队已不再允许这台机器接入。通常是你的席位已转到另一台电脑，或管理员暂停或移除了它。你在这里的工作、智能体和设置都是安全的。",
      note: "按“重新连接”再次检查。如果仍然停止，请联系团队管理员，或退出登录以使用其他账户或代码。"
    },
    lease: {
      pill: "重新连接",
      title: "重新连接以继续",
      body: "自 {{since}} 起，这台机器一直无法连上 {{org}}。请重新连接，以便确认你仍在团队中。"
    }
  },
  degraded: {
    banner: "自 {{since}} 起无法连上你的团队"
  },
  seats: "已使用 {{used}} / {{total}} 个席位",
  staleBar: "重新连接中。在线状态可能不是最新的。",
  staleBarSince: "重新连接中。上次同步 {{time}}。连接恢复前在线状态未知。",
  staleBlocked: "此网络阻止了与团队的实时连接。消息仍可送达；在线状态未知。请换一个网络。",
  staleBlockedSince: "此网络阻止了与团队的实时连接。上次同步 {{time}}。消息仍可送达；在线状态未知。请换一个网络。",
  thread: {
    between: "你的 {{godName}} 与 {{name}} 的 {{theirGodName}}",
    encrypted: "端到端加密",
    pickedUp: "接手的是",
    sending: "发送中",
    queued: "已发送，等待对方的设备",
    failed: "未送达。请重试。",
    held: "等待对方允许",
    offlineQueue: "{{name}} 当前离线。等他们回来后会送达。",
    composerPlaceholder: "给 {{name}} 的 {{theirGodName}} 发消息",
    send: "发送",
    pickSomeone: "从团队中选择一个人来打开会话",
    subject: "主题",
    subjectPlaceholder: "写清楚这条消息是关于什么的",
    body: "正文",
    act: "类型",
    acts: {
      ask: "询问",
      answer: "答复",
      inform: "通报",
      handoff: "交接"
    },
    expectsReply: "需要回复",
    turnsLeft: "还剩 {{count}} 轮",
    turnsTitle: "这条会话还剩多少轮，双方合计。",
    rules: "规则",
    rulesHide: "收起规则",
    rulesLead: "你的助理收到的、关于给这个人发消息的规则。",
    attach: "附加文件",
    attachHide: "收起文件分享",
    attachHint: "链接会加进你的消息里。发布一小时后链接失效。",
    noRelay: "这个界面无法发送。请打开团队窗口给 {{name}} 发消息。",
    sendHint: "发送。按 Cmd Enter 或 Ctrl Enter。",
    startNew: "开启新话题",
    theirOrchestrator: "编排代理"
  },
  upgrade: {
    title: "创建团队",
    body: "Teams 把你的 {{godName}} 和队友的 {{godName}} 连起来，让双方的智能体互相传递工作。其余的一切都留在你自己的机器上。",
    setUp: "创建团队",
    join: "加入已有团队",
    opensBrowser: "创建团队会在浏览器中打开 {{console}}。"
  },
  you: "你",
  youBadge: "你",
  yourLevel: "你的网络级别",
  org: {
    title: "此组织",
    back: "返回团队",
    nameTitle: "名称",
    nameProvenance: "这是组织的自称。",
    unavailable: "这里暂时无法显示团队的规则和状态。名称来自你加入时的记录。",
    policyTitle: "生效策略",
    defaultPermission: "新队友的默认级别：{{level}}。",
    stateTitle: "状态",
    entitlement: {
      trialing: "试用中，{{when}} 结束。",
      healthy: "正常。",
      "payment-failed": "付款失败。网络保持开启至 {{when}}。",
      cancelled: "方案已结束。团队中所有人的网络已关闭。",
      "awaiting-card": "尚未绑定支付卡。添加后即可发出邀请并购买席位。"
    },
    youTitle: "你",
    admin: "管理员",
    membership: {
      active: "你的席位正常。",
      suspended: "你的席位已被管理员暂停。",
      removed: "你的席位已释放。"
    },
    asOf: "截至 {{when}}",
    devicesTitle: "你的机器",
    devicesNone: "尚未列出你的任何机器。",
    thisMachine: "本机",
    devicesHint: "第二台笔记本用同一账号登录，无需邀请码即可加入。若有一台丢失，管理员可在控制台撤销该机器，它会自行停止；其他机器照常工作。"
  },
  presence: {
    online: "在线",
    offline: "离线",
    unknown: "未知"
  },
  bossOf: "{{name}} 的协调者",
  agentsSeen: "智能体：{{names}}",
  fileShare: {
    title: "分享文件",
    choose: "选择文件",
    choosing: "正在打开文件选择器",
    publishing: "正在发布",
    confirmTitle: "把这个文件发布到互联网？",
    confirmBody: "拿到链接和密码的任何人都可以在 24 小时内下载 {{name}}（{{size}}）一次。下载一次后、24 小时后或你退出应用时，链接都会失效。文件仍然留在你的电脑上。",
    confirmAction: "发布，仅限下载一次",
    warning: "拿到链接和密码的任何人都能下载该文件一次。",
    copy: "复制链接和密码",
    copied: "链接和密码已复制",
    password: "密码：{{password}}",
    revoke: "立即撤销",
    revoked: "链接已撤销",
    empty: "当前没有分享任何文件。",
    active: "已分享的文件",
    left: {
      hours: "还剩 {{count}} 小时",
      hour: "还剩 1 小时",
      minutes: "还剩 {{count}} 分钟",
      minute: "还剩 1 分钟",
      seconds: "还剩 {{count}} 秒",
      second: "还剩 1 秒",
      expired: "已过期"
    },
    error: {
      notAbsolute: "这不是完整的文件路径。请重新选择文件。",
      notAFile: "这既不是文件也不是文件夹。请选择单个文件。",
      unreadable: "无法读取该文件。请确认它仍然存在。",
      tooBig: "该文件超过 100 MB。请分享更小的文件。",
      tooManyEntries: "该文件夹包含超过 5000 个文件和文件夹。请分享更小的文件夹。",
      tooMany: "已经分享了 20 个文件。请先撤销一个。",
      noServer: "本地分享服务未能启动。请重试。",
      noTunnel: "公开链接未能建立。请检查网络后重试。"
    }
  },
  preset: {
    off: {
      label: "关闭",
      blurb: "双向都不通过任何内容。",
      consequence: "他们无法联系你的智能体，你的也无法联系他们。",
      theirs: "{{name}} 目前不接收任何内容，你发送的都不会送达。"
    },
    listen: {
      label: "仅接收",
      blurb: "他们的消息可以到达我这里，我的不会回传。",
      consequence: "你能读到他们发来的内容，你的智能体不能写给他们。",
      theirs: "{{name}} 会读你发送的内容，但不会回复，所以不要等待答复。"
    },
    converse: {
      label: "接收并发送",
      blurb: "消息双向流通，不包含工作。",
      consequence: "你的智能体可以和他们交谈，他们发来的工作会等你确认。",
      theirs: "你可以和 {{name}} 的 {{godName}} 交谈，你发送的工作会等待他们确认。"
    },
    open: {
      label: "开放",
      blurb: "消息双向流通，并且他们可以交给你工作。",
      consequence: "他们发来的工作会直接在你的智能体上运行，无需等待你确认。",
      theirs: "你发送的工作会直接到达 {{name}} 的智能体，无需等待他们确认。"
    },
    custom: {
      label: "自定义",
      blurb: "上面四种设置无法涵盖的组合。",
      theirs: "{{name}} 设置了自己的组合，具体能通过什么请看上面两行。"
    }
  },
  axis: {
    receive: {
      label: "接收",
      blurb: "他们的消息可以到达你的 {{godName}}。"
    },
    send: {
      label: "发送",
      blurb: "你的智能体可以写给他们。"
    },
    commands: {
      label: "接受工作",
      blurb: "他们的消息可以变成这台机器上的工作。需要先开启接收。"
    }
  },
  policy: {
    presets: "允许什么",
    axesTitle: "或逐项设置",
    axesBlurb: "用于上面四种无法涵盖的组合。",
    followDefault: "改为跟随我的默认设置",
    silent: "关闭期间双向都不通过任何内容。",
    closedByStatus: "你的状态正在关闭这一项。"
  },
  dir: {
    youCan: "你可以发送给 {{name}}",
    youCannot: "你无法发送给 {{name}}",
    theyCan: "{{name}} 可以发送给你",
    theyCannot: "{{name}} 无法发送给你",
    commandsOn: "{{name}} 可以把工作交给你的智能体",
    commandsOff: "{{name}} 无法把工作交给你的智能体",
    youClosed: "你关闭了这一项",
    theyClosed: "{{name}} 关闭了这一项",
    statusClosed: "你的状态正在关闭这一项"
  },
  lane: {
    youClosedOut: "你无法给对方发消息。你这边已关闭。",
    theyClosedOut: "你无法给对方发消息。对方那边已关闭。",
    youClosedIn: "对方的消息进不来。你这边已关闭。",
    theyClosedIn: "对方的消息进不来。对方那边已关闭。"
  },
  pick: {
    off: {
      word: "关闭",
      line: "不进不出。"
    },
    listen: {
      word: "只听",
      line: "对方的消息能进来。你的智能体绝不会写给他们。"
    },
    converse: {
      word: "对话",
      line: "消息双向流动。对方发来的内容不会在你的机器上启动任务。"
    },
    open: {
      word: "开放",
      line: "双向流动，对方发来的内容可能成为你智能体的任务。"
    },
    custom: {
      word: "自定义",
      line: "三个开关的自选组合。"
    },
    follow: {
      word: "跟随我的状态",
      line: "没有单独设置。由你的状态决定。"
    }
  }
};
const firstRun$9 = {
  subtitle: "为自己搭建，或加入你的团队。",
  join: {
    title: "我有邀请码",
    sub: "加入你团队的工作区。"
  },
  code: {
    title: "加入你的团队",
    group: "邀请码第 {{n}} 组",
    noCode: "我没有邀请码",
    checking: "正在校验",
    retry: "重试",
    error: {
      invalid: "该邀请码无效。请与邀请你的人核对。",
      used: "该邀请码已被使用。",
      expired: "该邀请码已过期。请向管理员索取新的。",
      certificate: "Munder Difflin 无法验证与我们服务器的安全连接。请检查这台电脑的日期和时间。如果日期和时间正确，请让管理你的网络或安全软件的人允许访问 {{host}}，然后重试。",
      offline: "无网络连接。请检查网络后重试。",
      refused: "你团队的服务器拒绝了这个邀请码。请询问邀请你的人。",
      signin: "登录没有完成。请重新打开浏览器，或粘贴浏览器显示的代码。"
    },
    secondMachine: "我已有席位；这是一台新机器",
    teamPageOpened: "你的团队页面已在浏览器中打开。在那里为这台电脑获取一个代码，然后在上方输入。你的席位会转到这台电脑，原来那台电脑将离开团队。"
  },
  signin: {
    title: "登录以加入",
    body: "浏览器已打开，请在其中登录。完成后回到这里。",
    pasteLabel: "如果没有反应，请粘贴浏览器显示的代码",
    pastePlaceholder: "在此粘贴代码",
    pasteButton: "使用此代码",
    openAgain: "重新打开浏览器",
    back: "返回",
    accountNote: "加入会在你团队的登录服务商处为你创建一个账户。你的私钥仍然永远不会离开这台机器。"
  },
  identity: {
    title: "正在建立你的身份",
    yourTeam: "你的团队",
    keys: "在这台机器上创建你的密钥",
    registering: "正在向 {{org}} 注册",
    checking: "正在确认你的队友",
    failed: "无法连接 {{org}}。你的密钥安全地留在这台机器上。",
    privateKeyNote: "你的私钥永远不会离开这台机器。连我们也无法读取你的消息。",
    keyringUnavailable: "系统密钥环不可用，我们不会创建一个无法保护的密钥。团队消息将暂停，直到密钥环恢复。这台机器上的内容不会丢失；如果密钥环无法恢复，你可以作为一台新机器重新加入。",
    keyringNotEncrypting: "这台机器上唯一的密钥环用共享密钥保存机密，那不是加密，所以我们不会把你的私钥放在那里。团队消息将暂停，直到有可用的真实密钥环。如果无法做到，你可以作为一台新机器重新加入。"
  },
  joined: {
    title: "你已加入。",
    sub: "你现在是 {{org}} 的一员。",
    yourLevel: "你的权限级别",
    open: "打开 Munder Difflin"
  },
  free: {
    title: "免费使用",
    sub: "经典版，单人使用，就在这台机器上。"
  },
  freeSignin: {
    title: "登录以继续",
    body: "浏览器已打开，请在那里登录或创建账户，完成后回到这里。",
    accountNote: "此安装使用你的 harnessMD 账户。你的工作内容永远不会离开这台机器。"
  },
  individuals: {
    title: "个人使用",
    sub: "在这台机器上搭建你自己的工作区。"
  },
  teams: {
    title: "团队使用",
    sub: "用邀请码加入团队的工作区。"
  }
};
const mode$9 = {
  classic: "经典",
  label: "模式",
  pro: "PRO",
  switchTo: "切换到 {{mode}}",
  getPro: "获取 PRO",
  getProHint: "打开 PRO 方案。"
};
const pro$9 = {
  agentSleep: {
    waking: "正在唤醒",
    wakingDetail: "正在恢复此智能体的会话。准备就绪前，你的消息会保留在队列中。",
    detail: "此智能体正在休眠以节省资源。发送消息即可唤醒它，并继续同一段对话。",
    wake: "唤醒",
    wakeTitle: "唤醒 {{name}}",
    wakeFailed: "无法唤醒 {{name}}。"
  },
  place: {
    local: "本地",
    localTitle: "这台电脑",
    asleepNone: "{{office}} 正在休眠：唤醒后其卡片会显示在这里。",
    asleepAt: "{{office}} 正在休眠：卡片上次读取于 {{when}}。",
    failedNone: "{{office}} 没有响应：其卡片未显示。",
    failedAt: "{{office}} 没有响应：卡片上次读取于 {{when}}。",
    reading: "正在读取 {{office}} 的卡片…"
  },
  checkoutReturn: {
    title: "此处未能开启 PRO",
    inactive: "你的账户还没有已完成的付款。如果刚刚付款，请等一分钟，然后选择“重新登录”。",
    expired: "此应用在 30 分钟后停止等待你的付款。如果已付款，请选择“重新登录”来开启 PRO。",
    failed: "此应用暂时无法开启 PRO。如果已付款，不会有任何损失。请选择“重新登录”来完成。"
  },
  codeTheme: {
    paused: "这个主题占用了太多电脑资源，已暂停。",
    resume: "继续",
    runsCode: "运行自己的代码",
    fromFile: "来自文件，由 {{name}} 制作",
    fromFileNoName: "来自文件",
    "export": "导出为文件",
    first: {
      title: "运行 {{name}}？",
      titleNoName: "运行这个主题？",
      body: "这个主题会在一个隔离环境中运行自己的代码，无法联网，也无法访问文件。它能看到你的智能体的名字、状态、任务和待回答的问题，也能请应用打开它们。要运行吗？",
      run: "运行",
      notNow: "暂不"
    },
    ask: {
      answerTitle: "把这个回答发给 {{name}}？",
      answerTitleNoName: "把这个回答发给智能体？",
      declineTitle: "拒绝 {{name}} 的问题？",
      declineTitleNoName: "拒绝这个问题？",
      fromTheme: "这是你的主题要求发送的。你同意之前，什么都不会发出。",
      question: "问题",
      answer: "回答",
      reason: "原因，会发给智能体",
      send: "发送",
      decline: "拒绝",
      cancel: "取消"
    },
    imp: {
      title: "{{name}} 已加入你的主题",
      files: "文件：{{n}} 个，全部在它自己的文件夹里。",
      body: "它会运行自己的代码，所以首次运行前应用会先问你。",
      use: "使用"
    },
    exp: {
      note: "用你喜欢的方式发送这个文件。不会上传任何内容。导入它的人在首次运行前会被询问。"
    },
    del: {
      body: "这会从这台电脑上删除这个主题及其文件。你的智能体和它们的工作不受影响。如果正在使用它，会换回 Munder Difflin。"
    },
    ref: {
      outTitle: "未导出",
      outNothing: "没有保存任何文件。",
      "not-zip": "这个文件不是 zip。",
      broken: "这个文件已损坏，或者无法读取其中的 theme.json。",
      big: "这个主题太大了。主题最大 20 MB。",
      many: "这个主题的文件超过 500 个。",
      bomb: "这个 zip 解压后远大于它本身的大小，所以不会打开。",
      path: "这个主题中有文件指向它自己的文件夹之外。",
      hidden: "这个主题中有隐藏文件。",
      link: "这个主题中有指向其他文件的链接。主题只能包含它自己的文件。",
      type: "这个主题中有主题无法使用的文件类型。",
      "no-index": "这个主题顶层没有 index.html。",
      "no-manifest": "这个主题没有 theme.json，或者无法读取。",
      "not-code": "这个 zip 不是代码主题。",
      licensed: "这个主题包含应用自带的美术素材。应用的美术素材有授权限制，绝不会放进主题文件。",
      missing: "这个主题的文件不在这台电脑上。",
      "built-in": "Munder Difflin 和 Star Hike 随应用提供，无法导出。"
    },
    ended: {
      notNow: "这个主题已关闭。在“模拟”中再次选择它，会再问一次。",
      hung: "这个主题没有响应，已停止。已换回 Munder Difflin，直到你再次选择这个主题。",
      crashed: "这个主题崩溃了。已换回 Munder Difflin，直到你再次选择这个主题。",
      memory: "这个主题占用了太多内存，已停止。已换回 Munder Difflin，直到你再次选择这个主题。",
      cpu: "这个主题因占用太多电脑资源被暂停了三次，已停止。已换回 Munder Difflin，直到你再次选择这个主题。",
      load: "无法加载这个主题。已换回 Munder Difflin，直到你再次选择这个主题。",
      missing: "这台电脑上没有这个主题的文件。已换回 Munder Difflin。",
      refused: "无法启动这个主题。已换回 Munder Difflin，直到你再次选择这个主题。"
    }
  },
  workbench: {
    title: "做一个新办公室",
    openLead: "一个代理在单独的屏幕上和你一起做一个全新的办公室。保存之前，你的办公室不会变。",
    home: "主页",
    empty: "办公室做出来时会显示在这里",
    placeFirst: "说说要做什么，比如“海盗船上的办公室，带一个新闻编辑室”",
    placeNext: "说说要改什么",
    send: "发送",
    stop: "停止",
    conversation: "对话",
    allTitle: "完整对话",
    earlier_one: "{{count}} 条更早的消息",
    earlier_other: "{{count}} 条更早的消息",
    earlierHide: "隐藏更早的消息",
    more: "展开",
    less: "收起",
    stillMaking: "还有一个办公室正在制作中。要开始另一个，请先停止它。",
    close: "关闭",
    who: "由谁来做",
    recommended: "推荐",
    otherEffort: "其他力度",
    effort: {
      low: "低",
      medium: "中",
      high: "高",
      xhigh: "特高",
      max: "最高"
    },
    status: {
      working: "正在做",
      more: "可以继续",
      save: "可以保存",
      stopped: "已停止",
      ended: "已结束"
    },
    tokens: "目前 <b>{{n}}</b> 个令牌",
    cacheRead: "另有 {{n}} 个从缓存读取，未计入",
    warn: "这可能用掉很多令牌。停止会保留已做好的部分。",
    original: "全新制作，取你想法的精神。不复制任何节目的标志、美术、角色外形或台词。",
    fault: "{{part}}没有通过检查。",
    save: "保存",
    saveUse: "保存并使用",
    share: "分享为 zip",
    saved: "已保存到你的主题",
    savedUsed: "已保存，你的办公室现在用它",
    notSaved: "未保存：{{error}}",
    zipSaved: "已保存 {{file}}",
    missing: "还不能保存。还差：{{parts}}",
    listJoin: "、",
    attach: {
      add: "添加图片",
      hint: "为代理添加图片：png、jpg、webp、gif 或 svg，每张最多 {{mb}} MB",
      remove: "移除 {{name}}",
      "with": "附件：{{names}}",
      type: "未添加 {{name}}：工作台只接受 png、jpg、webp、gif 或 svg 图片",
      size: "未添加 {{name}}：每张图片最多 {{mb}} MB",
      count: "未添加 {{name}}：每条消息最多附 {{n}} 张图片"
    },
    part: {
      floorPlan: "房间布局",
      tilesProps: "图块和道具",
      seats: "座位",
      cast: "角色",
      activities: "活动",
      lines: "台词",
      dataShown: "显示的数据",
      look: "外观",
      none: "某个部分"
    },
    notSent: "未发送：{{error}}",
    kind: {
      label: "要做什么",
      code: "代码主题",
      own: "办公室部件",
      codeHint: "由你的智能体编写的网页，在锁定的盒子里运行",
      ownHint: "基于 Munder Difflin 或 Star Hike 的地面、地砖和座位主题"
    },
    lineSample: "示例数据",
    lineReal: "我的办公室",
    lineSampleHint: "预览显示虚构的智能体和任务。切换后可查看你自己的办公室。",
    lineRealHint: "预览显示你自己的智能体和任务。切换回示例数据。",
    nameLabel: "为这个主题命名",
    codeEnded: {
      hung: "预览没有响应，已停止。智能体修改文件后会再次运行。",
      crashed: "预览崩溃了。智能体修改文件后会再次运行。",
      memory: "预览占用内存过多，已停止。智能体修改文件后会再次运行。",
      cpu: "预览占用电脑资源过多，已停止。智能体修改文件后会再次运行。",
      load: "预览无法加载 index.html。智能体修改文件后会再次运行。",
      other: "预览无法启动。智能体修改文件后会再次运行。"
    }
  },
  restore: {
    line: "未启动：{{names}}",
    button: "恢复团队"
  },
  home: {
    view: {
      title: "主页视图",
      lead: "用看板代替办公室：令牌、提问、在工作的智能体和任务。",
      showTokens: "显示令牌在上",
      showFloor: "显示办公室"
    },
    tk: {
      tokens: "令牌",
      fastest: "最快的在前。每格为一分钟。",
      today: "今日令牌",
      todayShort: "今日",
      h5: "5 小时",
      week: "本周",
      quiet: "当前空闲：",
      burning: "正在消耗",
      aMin: "每分钟",
      rowTip: "{{name}}：当前每分钟 {{rate}} 令牌，今日 {{today}}",
      noneBurning: "当前没有智能体在使用令牌。",
      plan5h: "最接近的套餐限额：{{engine}}，5 小时",
      planWeek: "最接近的套餐限额：{{engine}}，每周",
      notRead: "尚未读取。",
      active: "正在工作",
      live: "实时",
      noneWorking: "当前没有智能体在工作。",
      notWorking: "未在工作：",
      needsYou_one: "需要你",
      needsYou_other: "需要你",
      waiting_one: "等待中",
      waiting_other: "等待中",
      idle_one: "空闲",
      idle_other: "空闲",
      top: "任务",
      allTasks: "所有任务",
      noTasks: "没有进行中的任务。",
      asks: "问我",
      noAsks: "没有等你处理的事。",
      answerTo: "你给 {{name}} 的回答",
      decline: "拒绝",
      answer: "回答",
      win: {
        today: "今天",
        "24h": "24 小时",
        "48h": "48 小时",
        "7d": "7 天",
        all: "全部"
      },
      topSub: "进行中，最近处理的在前",
      topSubBlocked: "进行中和受阻，最近处理的在前",
      newestFirst: "最新的在前",
      showFrom: "显示范围",
      nowLabel: "当前",
      stripLabel: "{{name}}，最近 14 分钟每分钟的工作令牌，最早的在前：{{counts}}",
      cellTip_one: "{{from}} 至 {{to}}：{{n}} 令牌",
      cellTip_other: "{{from}} 至 {{to}}：{{n}} 令牌",
      noReading: "{{from}} 至 {{to}}：无读数",
      resetsMin_one: "{{count}} 分钟后重置",
      resetsMin_other: "{{count}} 分钟后重置",
      resetsHours: "{{h}} 小时 {{m}} 分钟后重置",
      comma: "，",
      age: {
        now: "刚刚",
        min_one: "{{count}} 分钟前",
        min_other: "{{count}} 分钟前",
        hour_one: "{{count}} 小时前",
        hour_other: "{{count}} 小时前",
        day_one: "{{count}} 天前",
        day_other: "{{count}} 天前"
      },
      sumWorking_one: "{{count}} 个在工作",
      sumWorking_other: "{{count}} 个在工作",
      sumWaiting_one: "{{count}} 个在等你",
      sumWaiting_other: "{{count}} 个在等你",
      sumTokens: "今日 {{tokens}} 令牌",
      whichOffice: "哪个办公室",
      allOffices: "所有办公室",
      temp: "临时",
      theAgent: "该智能体",
      gone: "已失效",
      goneWords: "这个问题已更改或关闭。未发送任何内容。",
      answered: "已回答",
      answeredWords: "{{name}} 已收到你的回答。",
      declined: "已拒绝",
      declinedWords: "已告知 {{name}}，附上你的理由：“{{reason}}”",
      notSent: "未发送。请重试。",
      declineNeedsReason: "在框中写下理由才能拒绝。",
      noTasksHere_one: "这段时间内没有处理过的任务。全部中有 {{count}} 个。",
      noTasksHere_other: "这段时间内没有处理过的任务。全部中有 {{count}} 个。",
      noAsksHere_one: "这段时间内没有。全部中有 {{count}} 个更早的问题。",
      noAsksHere_other: "这段时间内没有。全部中有 {{count}} 个更早的问题。",
      axisFrom: "14 分钟前",
      axisNow: "现在",
      sent: "已发送",
      stillHeld: "仍被暂留",
      sendAnyway: "仍然发送",
      addKey: "添加密钥",
      boxWords_one: "{{count}} 条消息在等 {{name}}。{{name}} 空闲时会输入。",
      boxWords_other: "{{count}} 条消息在等 {{name}}。{{name}} 空闲时会输入。",
      keyWords: "{{label}} 需要一个密钥。",
      aConnection: "一个连接"
    },
    status: {
      asleep: "休眠中",
      waking: "唤醒中",
      unreachable: "无法连接"
    },
    chip: {
      orchestrator: "协调者"
    },
    floor: {
      settings: "模拟",
      emptyTitle: "还没有智能体",
      emptyBody: "添加协调者后，他们会走进这里。",
      joining: "你的同事们马上就到",
      addAgent: "添加智能体",
      noDrawTitle: "无法在这台电脑上绘制办公室",
      noDrawBody: "你的智能体仍在工作。这是他们正在做的事。",
      fallback: "无法绘制“{{name}}”，因此显示 Munder Difflin。",
      fallbackNoName: "无法绘制你的主题，因此显示 Munder Difflin。",
      yourTheme: "你的主题",
      fallbackOpen: "打开主题设置",
      tagHint: "点击发送消息",
      open: "打开"
    },
    to: {
      label: "发给",
      search: "搜索智能体",
      orchestrators: "协调者",
      agents: "智能体",
      thisOffice: "这个办公室",
      cloudOffice: "云端办公室",
      none: "没有叫这个名字的智能体。",
      hintOrch: "{{name}} 会把工作交给合适的智能体。",
      hintAgent: "直接发给 {{name}}，不会告知 {{orch}}。",
      hintCloud: "发往你的云端办公室。这个办公室不会有任何变化。",
      back: "改回 {{name}}"
    },
    cloud: {
      asleep: "你的云端办公室正在休眠。唤醒后才能发送。",
      wake: "唤醒",
      waking: "正在唤醒你的云端办公室。你可以继续输入。"
    },
    input: {
      placeholder: "给 {{name}} 发消息。Enter 发送，Shift Enter 换行。",
      steerPlaceholder: "引导 {{name}}。在下一轮生效。",
      hideChat: "隐藏聊天",
      showChat: "显示聊天",
      showChatUnread: "显示聊天，有新回复",
      attach: "附加文件",
      dictate: "听写",
      recording: "正在录音。松开 Option 停止。",
      transcribing: "正在转写",
      removeFile: "移除附件",
      deliversIdle: "空闲时送达",
      lands: "下一轮生效",
      send: "发送",
      steer: "引导",
      modeLabel: "消息如何送达智能体"
    },
    rcpt: {
      queued: "已排队等待 {{name}}",
      behind: "等 {{name}} 收到你之前的消息后再发送",
      draft: "等你发送或清除在 {{name}} 终端里输入的文字后再发送",
      question: "等你回答 {{name}} 的问题后再发送",
      asleep: "等你的云端办公室唤醒后再发送",
      sendNow: "立即发送",
      remove: "移除",
      sent: "已发给 {{name}}",
      failed: "未送达 {{name}}",
      has: "{{name}} 已收到",
      working: "{{name}} 正在处理",
      done: "{{name}} 已处理完",
      replied: "{{name}} 已回复",
      steered: "已引导 {{name}}",
      cloud: "已发给云端办公室的 {{name}}",
      open: "打开 {{name}}",
      dismiss: "关闭"
    },
    picker: {
      appearance: "外观",
      moreThemes: "更多模拟",
      edit: "编辑",
      editName: "编辑 {{name}}",
      create: "创建你自己的主题",
      createLead: "说出你想要的，由智能体来搭建",
      back: "回到正在制作的办公室",
      backLead: "对话和预览都保持你离开时的样子",
      like: "像 {{name}} 一样，但是"
    },
    theme: {
      title: "模拟",
      forOffice: "模拟不消耗令牌。",
      close: "关闭",
      choose: "选择主题",
      inUse: "使用中",
      showing: "显示中",
      damaged: "无法绘制",
      by: "由 {{name}} 制作",
      imported: "已导入",
      office: "原始办公室",
      starhike: "星舰舰桥",
      minimal: "令牌、提问和任务集中在一个面板上",
      keeps: "每个智能体都还在。名字、记忆和工作都不变，只有外观变了。",
      more: "{{name}} 的更多操作",
      rename: "重命名",
      "delete": "删除",
      credits: "美术署名",
      creditsLine: "美术署名：Munder Difflin美术由<office>{{office}}</office>绘制。Star Hike美术由<star>{{star}}</star>绘制。",
      officeName: "Munder Difflin",
      starhikeName: "Star Hike",
      minimalName: "极简"
    },
    ask: {
      title: "让智能体来定制",
      lead: "他们在副本上工作。保存之前，你的办公室不会变化。",
      who: "智能体",
      placeholder: "说说你想要什么。例如：夜班，深蓝色的墙，暖色的灯。",
      btn: "让 {{name}} 来做",
      working: "{{name}} 正在处理 {{theme}} 的副本。",
      stop: "停止",
      ready: "{{name}} 做好了草稿：{{theme}}。",
      preview: "在办公室中预览",
      noChange: "{{name}} 还没有修改主题。如果收到问题，请在收件箱中回答。",
      failed: "{{name}} 的草稿未通过检查。你的办公室没有变化。",
      again: "再问一次"
    },
    chipw: {
      waiting: "等待中",
      working: "工作中",
      ready: "已就绪",
      failed: "未通过"
    },
    share: {
      title: "分享和导入",
      btn: "分享为 zip",
      "import": "导入 zip",
      note: "主题只包含外观，绝不包含你的智能体、记忆、消息、会话、密钥或项目文件。",
      builtin: "{{theme}} 随应用提供，人人都有。定制并保存后，就可以分享你的版本。",
      dlgTitle: "分享 {{theme}}",
      inHead: "zip 中包含",
      "in": "它的布局、配色，以及为这个主题制作的图片",
      outHead: "zip 中不包含",
      out: "智能体、记忆、消息、会话、密钥、真实人名和项目文件",
      art: "{{base}} 的美术素材也不包含在内。导入的人会使用自己应用里的那一份。",
      artOwn: "它的美术是自己的，专为这间办公室制作。不包含应用的任何美术素材。",
      save: "保存 zip",
      saved: "已保存 {{file}}",
      showFile: "显示文件"
    },
    btn: {
      cancel: "取消"
    },
    prev: {
      chip: "预览",
      draft: "{{name}}。尚未保存任何内容。",
      changes: "要求修改",
      discard: "放弃",
      save: "保存主题",
      use: "使用这个主题"
    },
    save: {
      title: "保存这个主题",
      name: "名称",
      btn: "保存并使用",
      line: "它会加入这台电脑上的主题列表。你的智能体保持不变。",
      done: "{{name}}：已保存"
    },
    del: {
      title: "删除 {{name}}？",
      body: "这会从这台电脑上移除该主题。你的智能体及其工作不受影响。如果它正在使用，{{base}} 会取代它。"
    },
    imp: {
      title: "导入 {{theme}}",
      ok1: "只有数据。没有脚本，也没有网页。",
      ok2: "文件：{{n}} 个，全是图片和数据，都在它自己的文件夹内。",
      ok3: "大小：{{size}}，未超过上限。",
      ok4: "只包含外观。没有智能体、记忆、消息或密钥。",
      base: "使用你应用中的 {{base}}。",
      says: "它的文件说由 {{who}} 制作。应用无法确认这一点。",
      own: "它有自己的办公室：自己的平面图和自己的美术。里面没有应用的美术素材。",
      credit: "原创作品，灵感来自 {{idea}}。并非与其所有者合作制作，也未获其认可。",
      preview: "在办公室中预览"
    },
    ref: {
      title: "未导入",
      chip: "已拒绝",
      nothing: "没有向你的办公室添加任何内容。",
      script: "{{file}}里有脚本或网页。主题只能包含数据。",
      big: "{{file}}对主题来说太大了。",
      many: "{{file}}的文件数量超出了主题的上限。",
      type: "{{file}}里有主题不能使用的文件类型。",
      path: "{{file}}里有指向其文件夹之外的文件。",
      svg: "{{file}}里有 SVG 图片。主题使用 PNG 图片。",
      "private": "{{file}}包含的不只是外观，例如记忆、会话或密钥。",
      newer: "{{file}}是为较新版本的应用制作的。请更新后再试。",
      broken: "{{file}}不是主题，或无法读取其中的 manifest.json。",
      other: "选择其他文件",
      art: "{{file}}里有地图、图块集或来自应用的美术素材，即使改过颜色也不行。主题只能包含专门为它制作的图片。",
      named: "{{name}} ",
      thisFile: "这个文件"
    }
  },
  projects: {
    local: {
      notFound: "这个文件已不在这个文件夹中。",
      notListed: "无法读取这个文件夹。"
    },
    editor: {
      fellBack: "{{editor}} 没有打开，所以由系统文本编辑器打开了它。"
    },
    menu: {
      openHint: {
        ide: "在 {{ide}} 中"
      },
      cloud: {
        showCopy: {
          other: "在所在文件夹中显示副本",
          win32: "在资源管理器中显示副本",
          darwin: "在访达中显示副本"
        },
        open: "打开只读副本"
      },
      local: {
        open: "打开"
      }
    },
    button: {
      tryAgain: "重试"
    },
    file: {
      notFetched: {
        text: "云端办公室没有响应。",
        word: "无法获取"
      },
      readOnly: "已打开只读副本。无法在这里修改。",
      fetching: "正在获取"
    },
    files: {
      truncated: "这个文件夹里的项目比列表显示的更多。",
      badRequest: "无法打开这个文件。",
      notFoundButton: "显示文件夹的当前内容",
      notFound: "这个文件已不在云端办公室中。",
      tooLarge: "这个文件超过 50 MB，太大，无法从这里打开。",
      details: "详情",
      notListed: "无法读取这个项目的文件。",
      folderGone: "这个文件夹已不在云端办公室中。",
      notSupported: "你的云端办公室版本较旧，无法列出项目文件。"
    },
    cloud: {
      unreachableFirst: "无法连接你的云端办公室，所以在它恢复前无法显示其中的文件。",
      unreachable: "无法连接你的云端办公室。这些文件是 {{time}} 时的样子，在它恢复前无法打开。"
    },
    screen: {
      showCopies: {
        other: "在文件夹中显示副本",
        win32: "在资源管理器中显示副本",
        darwin: "在访达中显示副本"
      },
      columns: {
        changed: "修改时间",
        name: "名称"
      },
      cloudPath: "在你的云端办公室：{{path}}",
      office: {
        here: "本地办公室",
        cloud: "云端办公室"
      }
    },
    empty: {
      title: "还没有项目。",
      body: "智能体在某个文件夹中工作后，项目就会显示在这里。添加一个智能体并选择它的文件夹。",
      bodyCloud: "这个办公室有项目文件夹后，项目就会显示在这里。添加一个智能体在里面工作。"
    },
    officeFiles: {
      name: "办公室文件",
      hint: "创建智能体时添加项目名称，它就会显示在这里。",
      line: "此办公室中的一切"
    },
    disk: {
      line: "可用 {{free}}，共 {{total}}",
      low: "空间不足",
      lowTip: "可用空间少于 {{min}} 或磁盘的十分之一。磁盘满了以后，智能体就无法保存文件。"
    },
    home: {
      open: "所有项目和磁盘空间",
      title: "项目",
      refresh: "刷新",
      disk: "磁盘",
      used: "项目占用 {{size}}",
      atLeast: "至少 {{size}}",
      sizeUnknown: "大小未知",
      git: "Git",
      noGit: "没有 git",
      own: "{{name}} 自己的文件夹",
      ownName: "{{name}} 的文件夹",
      ownNameUnknown: "某个智能体的文件夹",
      noAgent: "现在没有智能体在这里工作",
      asleep: "{{office}} 在休眠。唤醒它以查看项目和磁盘。",
      older: "{{office}} 更新后会显示大小。它的项目列在下面。",
      empty: "还没有项目。添加一个智能体并给它起一个项目名。",
      unread: "暂时无法读取磁盘。"
    },
    title: "项目"
  },
  agentSheet: {
    cloud: {
      plan: {
        codex: "使用你自己的 ChatGPT 套餐",
        claude: "使用你自己的 Claude 套餐",
        antigravity: "使用你自己的 Google 账户",
        grok: "使用你自己的 Grok 套餐",
        opencode: "使用你在那里用的服务商"
      }
    },
    runsOn: "运行于",
    title: {
      cloud: "向你的云端办公室添加代理",
      local: "向你的本地办公室添加代理"
    }
  },
  support: {
    copied: "已复制 {{address}}。",
    notCopied: "无法复制。地址是 {{address}}。",
    button: "发邮件给我们",
    emailUs: "请发邮件给我们。",
    ifSame: "如果仍然一样，请发邮件给我们。",
    ifNotHave: "如果你没有这个版本，请发邮件给我们。",
    turnBackOn: "请发邮件给我们以重新开启。",
    toDelete: "如需删除，请发邮件给我们。"
  },
  tokenLimit: {
    title: "Token 限额",
    hint: "为整个办公室和每个智能体选择周期和上限。只计算智能体工作发送和接收的 token，模型从缓存重读的上下文不计算在内。超过限额时，熔断器（开启时）会介入：智能体自己的限额针对该智能体，办公室的限额针对用得最多的智能体。周期重新开始时解除。留空表示不限。",
    office: "整个办公室",
    officeName: "整个办公室",
    agentLabel: "Token 限额",
    agentHint: "该智能体在周期内可使用的 token。超过后熔断器会介入。留空表示不限。",
    period: {
      "5h": "每 5 小时",
      day: "每天",
      week: "每周",
      month: "每月"
    },
    span: {
      "5h": "最近 5 小时",
      day: "今天",
      week: "本周",
      month: "本月"
    },
    usedOf: "{{span}}已用 {{used}}，上限 {{cap}}",
    usedNoLimit: "{{span}}已用 {{used}}，不限",
    resets: "{{when}} 重新开始",
    noLimit: "不限",
    badCap: "请输入 token 数量，或留空表示不限。",
    periodFor: "{{name}} 的 token 限额周期",
    capFor: "{{name}} 的 token 限额"
  },
  agents: {
    last: "上次",
    now: "现在",
    orchestrator: "协调者",
    stat: {
      agents: "智能体",
      live: "{{live}} 个活跃",
      breaker: "熔断器",
      budget: "今日预算",
      messagesToday: "条今日消息",
      noCap: "未设上限",
      ofCap: "/ {{cap}}",
      questions: "个问题",
      routed: "今日路由",
      taskLine: "进行中 · {{blocked}} 阻塞 · {{todo}} 待办",
      tasks: "任务",
      waiting: "等待你"
    },
    summary: "{{count}} 个代理 · {{live}} 个活跃",
    attach: "附加文件",
    attachAny: "附加文件或文件夹",
    attachFolder: "附加文件夹",
    attachNotSent: "没有发送任何内容。附加的文件没有送达办公室（{{why}}）。你的消息还在这里。",
    attachWhy: {
      tooMany_one: "1 个文件，一条消息最多 {{max}} 个",
      tooMany_other: "{{count}} 个文件，一条消息最多 {{max}} 个",
      unreachable: "办公室没有回应",
      gone: "{{file}} 已经不在了",
      folder: "{{file}} 是文件夹，文件夹不能发送到办公室",
      notFile: "{{file}} 不是普通文件",
      tooBig: "{{file}} 超过 {{max}} MB"
    },
    budgetLine: "预算 {{spend}}，上限 {{cap}}",
    level: {
      constrained: "受限",
      healthy: "正常",
      steering: "引导中",
      stopped: "已停止"
    },
    prompt: "告诉 {{name}} 一件事。Enter 发送，⌘↵ 打开其页面。",
    send: "发送",
    agentCount_one: "1 个智能体",
    agentCount_other: "{{count}} 个智能体",
    tempCount_one: "1 个临时工",
    tempCount_other: "{{count}} 个临时工",
    search: "搜索智能体",
    godFailed: "未能启动",
    godStarting: "启动中",
    godFailedHint: "协调者未能启动。请在设置中检查引擎。",
    godStartingHint: "{{name}} 正在启动，稍后会有第一条更新。",
    doingBlocked: "进行中 · {{blocked}} 个受阻",
    question: "个问题",
    openTasks: "打开任务",
    openAsks: "在收件箱中查看问题",
    fresh: "新建，尚无活动。",
    freshHint: "由协调者派发第一个任务，或直接向它发送提示。",
    context: "上下文",
    tokensTitle: "本次会话的 token 数",
    promptBtn: "提示",
    promptTitle: "打开 {{name}} 并准备好输入框",
    ctxOf: "上下文 {{pct}}%，上限 {{cap}}",
    addTicket: "添加工单",
    addTicketTitle: "给 {{name}} 一件要做的事",
    terminalTail: "终端",
    newTicketTitle: "为 {{name}} 新建工单",
    ticketTitleLabel: "标题",
    ticketTitlePlaceholder: "一句话说清要做什么",
    ticketDetailLabel: "详情",
    ticketDetailHint: "选填。写下它自己推断不出来的信息。",
    ticketDetailPlaceholder: "背景、限制条件、完成的标准",
    ticketWhat: "这会在任务板上写入一张卡片，指派给 {{name}}，并给 {{name}} 发一条消息。如果卡片写入失败，则什么都不会发送。",
    ticketCreate: "创建并发送",
    ticketMade: "卡片已创建，并已发给 {{name}}",
    ticketFailed: "无法写入卡片，什么都没有发送。",
    ticketBrief: "新卡片 {{id}} 已指派给你：{{title}}",
    ticketBriefEnd: "卡片在任务板上。工作完成后把它的状态改为 done，并填写 result。",
    cliDefault: "CLI 默认模型",
    contextTitle: "上下文窗口已用 {{pct}}%",
    crashed: "该代理已崩溃。",
    stopped: "该代理已停止。",
    neverStarted: "从未在此启动。它来自你的云端办公室。",
    finished: "已完成任务。",
    crashedFailed: "无法重启 {{name}}：{{error}}",
    noteAdd: "添加备注",
    noteEdit: "编辑备注",
    notePlaceholder: "给自己的备注"
  },
  live: "活跃",
  tour: {
    back: "返回",
    next: "下一步",
    done: "完成",
    position: "第 {{n}} 个，共 {{total}} 个",
    newsTitle: "{{version}} 版新变化",
    fullNotes: "阅读完整的发布说明",
    v2: {
      skipStep: "跳过这一步",
      skipAll: "全部跳过",
      start: "开始导览",
      putInBox: "放进输入框",
      copy: "复制",
      copied: "已复制",
      welcome: {
        title: "欢迎使用 Munder Difflin",
        body: "Munder Difflin 在你的电脑上运行一个由 AI 智能体组成的办公室。你用平常的话给它们布置工作，它们会规划、完成并向你汇报。它支持 Claude Code、Codex、Gemini CLI、Cursor、Copilot 等，用的是你已有的订阅。你阅读的同时，同事们正在陆续到来。"
      },
      mode: {
        title: "你从 Pro 开始",
        body: "Pro 是完整的办公室，每个人都从这里开始。它每月在一定的令牌额度内免费，“个人资料”里能看到还剩多少。Classic 是像素风的办公室，用这个开关一键就能切换。",
        bodyPaid: "Pro 是完整的办公室，每个人都从这里开始。你的许可证没有每月额度。Classic 是像素风的办公室，用这个开关一键就能切换。"
      },
      home: {
        title: "“主页”就是你的办公室",
        body: "每个智能体都坐在自己的工位上，下方有一个输入框，可以给其中任何一个发消息。更想看数字？{{minimal}} 主题会用谁在工作、令牌、问题和任务来代替工位。"
      },
      work: {
        title: "任务、收件箱和自动化",
        body: "“任务”里是智能体正在处理的卡片。“收件箱”里有它们的消息和“问我”，也就是等你回答的问题。“自动化”按计划运行工作，或在 webhook 调用时运行。"
      },
      agents: {
        title: "你的智能体",
        body: "“主办公室”列出这台电脑上的智能体，{{godName}} 排在最前。{{godName}} 是你的协调者：它分派工作，智能体会为单项任务启动临时工，也就是短期帮手。“添加智能体”可以手动创建一个，从零开始或从模板开始。现在不需要它：{{godName}} 可以替你设置好最初的几个智能体。"
      },
      prompt: {
        title: "发给 {{godName}}",
        body: "这段提示是根据你的回答生成的。{{godName}} 会添加这些智能体，给每个设定规则，让临时工做准备工作，创建每日摘要，然后在“问我”里问你。把它放进输入框，读一遍，再点“发送”。",
        head: "帮我搭一个小办公室：最多 3 个来自我们代理模板的智能体，外加一份每日摘要。",
        work: "我的工作：{{work}}。",
        line: "用我的话说：{{line}}",
        agents: "1. 智能体。把下面这些添加为常驻智能体，每个一份添加请求，用你正在用的引擎。名字和角色逐字取自 agent-templates.json，目标和能力用这里给出的。不要添加别的。",
        agentsChoose: "1. 智能体。从 agent-templates.json 里挑最多 3 个适合我工作的模板，添加为常驻智能体，每个一份添加请求，用你正在用的引擎。名字和角色逐字照抄，再为每个写一句适合我工作的目标。不要添加别的。",
        agent: "- {{name}}（模板 {{id}}）。目标：{{goal}}",
        goodAt: "擅长：{{list}}。",
        mcp: "MCP 服务器：{{list}}。",
        skills: "技能：{{list}}。",
        connections: "用到的连接：{{list}}。",
        waits: "如果某个请求一直不动，说明“可以自行添加常驻智能体”是关着的。请我在你的“配置”标签页里打开它，不要用别的办法添加。",
        rules: "2. 规则。给每个新智能体发一条消息，请它把这句话记在它 memory.md 的 Rules 标题下：“先写草稿。任何东西离开这台电脑之前都要先问我：发送、发布、付款或删除。”",
        setup: "3. 准备。安装和其他准备工作交给临时工，这些不用等我。应用留给我批准的东西，比如需要密钥的服务器，就留给我：在第 5 点里列出来，不要用别的办法去设置。",
        summary: "4. 摘要。创建一个发给你自己的自动化，每天{{time}}（按我的时间）运行。每次运行时，给我写一份简短的办公室摘要：上次以来我的智能体完成了什么，以及有什么在等我处理。{{deliver}}",
        time8: "早上 8:00",
        time18: "晚上 18:00",
        mail: "用我的 Gmail 把它发到 {{email}}。",
        mailNo: "用我的 Gmail 把它发给我。你还没有我的邮箱地址，请在第 5 点里一并问我。",
        fallback: "先检查你能用哪些连接。如果 Gmail 没有连接，就用你能联系到我的其他连接，比如 Slack。如果都没有，就把每份摘要留在你自己的对话里，我可以在这里看，并在第 5 点里告诉我怎样在“集成”里连接 Gmail。",
        inApp: "把每份摘要留在你自己的对话里，我可以在这里看。不要发邮件。",
        ask: "5. 问我。设置好之后，以向人类提问的方式问我一个问题，让它出现在“问我”里：你添加了哪些智能体、每个会做什么，有什么在等我（连接、密钥、批准），以及摘要什么时候、发到哪里。",
        undo: "如果你没能完成，就撤销你做过的：删掉自动化和任何还在等待的请求，并告诉我原因。智能体一旦添加你就删不掉，所以把每个都列出来，我会在它的详情里归档。",
        waitBody: "{{godName}} 还在加入。等它到了，这一步会自动继续；也可以先跳过，之后在“帮助”里点“重新播放导览”再来。"
      },
      running: {
        title: "{{godName}} 正在设置",
        body: "{{godName}} 每添加一个新智能体，它就会出现在这里，每次添加也会记在“收件箱”里。完成后，{{godName}} 会在“问我”里问你。继续吧，它会一直干活。"
      },
      views: {
        title: "关于这个智能体的一切",
        body: "“收件箱”里有它的消息和给你的问题。“任务”里是它的卡片，“终端”实时显示它在做什么，“历史”保存它之前做过的事。",
        godBody: "这是 {{godName}} 的界面。“终端”实时显示它在做什么，“消息”里是智能体之间往来的内容，“看板”是它维护的计划。",
        plainBody: "每个智能体都有自己的界面：从侧边栏打开，就能看到它的消息、卡片和实时工作。"
      },
      ide: {
        title: "IDE",
        body: "IDE 会在应用里打开这个智能体工作的文件夹，你可以阅读和修改它做的东西。在任何地方按 {{chord}} 都能打开。",
        godBody: "IDE 会在应用里打开工作区，你可以阅读和修改智能体做的东西。在任何地方按 {{chord}} 都能打开。",
        plainBody: "IDE 会在应用里打开工作区，你可以阅读和修改智能体做的东西。在任何地方按 {{chord}} 都能打开。"
      },
      talk: {
        title: "和 {{godName}} 通话",
        body: "“通话”是和你的协调者进行语音对话。它使用你的 OpenAI API 密钥，密钥只保存在这台电脑上。每个消息框还有一个麦克风，可以语音输入。",
        plainBody: "{{godName}} 准备好后，它界面上的“通话”可以让你直接和它说话。它使用你的 OpenAI API 密钥，密钥只保存在这台电脑上。"
      },
      settings: {
        title: "常用设置",
        body: "“通用”里有语言和通知，“智能体与模型”里有默认模型，“自主权与预算”决定智能体是否不经询问就行动。密钥和连接（包括 Gmail）在“集成”里。"
      },
      limits: {
        title: "你的用量限额",
        body: "Munder Difflin 这一行是你免费的 Pro 月度额度：本月你所有智能体用掉的令牌（输入、输出、缓存写入和缓存读取）与本月上限的对比，以及重置的日期。用到 80% 时变为琥珀色，达到上限时变红，此时点“获取 PRO”即可解除上限。下面各行是每个引擎自己的限额，按其提供商的报告显示，并写明各自的重置时间。",
        paidBody: "每个引擎自己的用量限额，按其提供商的报告显示，并写明各自的重置时间。你的许可证没有 Munder Difflin 的月度上限，所以这里没有免费额度这一行。"
      },
      customise: {
        title: "定制你的办公室",
        body: "选择办公室的样子：{{minimal}}、Munder Difflin、Star Hike 或你保存的主题。也可以点“创建你自己的主题”，说出你想要的样子，智能体会和你一起做出来，保存之前什么都不会改变。随时可以在“帮助”里重新播放这个导览。",
        plainBody: "选择办公室的样子：{{minimal}}、Munder Difflin、Star Hike 或你保存的主题。有智能体准备好之后，这里的“创建你自己的主题”能让智能体和你一起做一个新办公室。随时可以在“帮助”里重新播放这个导览。"
      },
      capabilities: {
        title: "能力",
        body: "“能力”是你的智能体能用到的东西：MCP 服务器、技能、插件和工具。“市场”是我们随每个版本核验的目录，“已安装”是这台电脑上已有的。每个智能体的能力在“显示详情”里。"
      },
      templates: {
        title: "代理模板",
        body: "模板就是一个现成的智能体：一个角色、一个目标、它遵守的规则和它需要的能力。你可以在这里用模板创建智能体，也可以稍后让 {{godName}} 替你挑选并添加。"
      },
      about: {
        title: "你做什么工作？",
        body: "点几下，{{godName}} 就会为你搭一个合适的小办公室。你的回答只用来填写接下来你会读到并发送的提示，不会发送给我们。",
        q: "你主要做哪方面的工作？",
        line: "还有要补充的吗？选填",
        linePlaceholder: "一句话，比如：在 Shopify 上开茶叶店，两个人"
      },
      kind: {
        software: "软件开发",
        marketing: "营销与内容",
        sales: "销售与客户",
        company: "经营公司",
        store: "网店",
        research: "研究与数据",
        other: "其他"
      },
      team: {
        title: "挑选你的第一批智能体",
        body: "{{godName}} 会从代理模板添加它们，每个都带上模板列出的能力，并为你设置一份每日摘要。",
        q: "最多 3 个智能体",
        picked: "{{n}} / 3",
        hint: "每一个都是“能力”里的代理模板。一个都不选，就由 {{godName}} 来选。",
        summary: "每日摘要",
        byEmail: "通过邮件",
        inApp: "就在应用里",
        at: "每天几点",
        to: "发到 {{email}}，也就是你登录用的地址。",
        emailPlaceholder: "你的邮箱，选填",
        lasting: "允许 {{godName}} 自行添加这些智能体",
        lastingHint: "发送提示时会打开“可以自行添加常驻智能体”。随时可以在 {{godName}} 的“配置”里关掉。",
        choose: "让 {{godName}} 来选"
      },
      waiting: "等待 {{godName}}",
      lastingOn: "{{godName}} 现在可以自行添加智能体了。可以在它的“配置”里关掉。",
      rules: {
        title: "它的规则",
        body: "“角色”写明这个智能体负责什么、哪些事要先问你；“目标”写明做完是什么样子。两者都会在你输入时自动保存。想让一条规则一直有效，就对它说“把这条定为规则：……”，它会记在自己的记忆里，永远不会被移走。",
        godBody: "这些是 {{godName}} 的规则：它能否自行启动临时工、自行添加智能体。每个智能体自己的规则就是它的角色，在“显示详情”里。想让一条规则一直有效，就对任何智能体说“把这条定为规则：……”。",
        plainBody: "每个智能体的“显示详情”里都有它的角色：负责什么、哪些事要先问你。想让一条规则一直有效，就对智能体说“把这条定为规则：……”，它会记在自己的记忆里。"
      },
      turnOff: "关闭"
    },
    news: {
      v058: {
        c1: {
          title: "先打开的是你的办公室",
          body: "你可以看到每个智能体都在自己的工位上，下方有一个输入框，给任何一个发消息都行。"
        },
        c2: {
          title: "或者让办公室保持极简",
          body: "“极简”现在是一个主题，会显示每个智能体在做什么、用了多少，逐分钟更新。",
          bodyPlain: "“极简”在顶部栏用量额度右侧的“主题”按钮里，显示每个智能体在做什么、用了多少，逐分钟更新。"
        },
        c3: {
          title: "云端的办公室",
          body: "开启云端办公室后，即使你的电脑合上，那里的智能体也会继续工作。"
        },
        c4: {
          title: "让办公室成为你的",
          body: "让智能体给你做一个办公室主题。主题在隔离环境中运行自己的代码，无法联网，你可以把它导出为文件。"
        },
        c5: {
          title: "在用完额度之前就看到",
          body: "每个引擎的用量都显示在顶部栏，点一下就能看到重置时间。"
        }
      }
    }
  },
  help: {
    title: "帮助",
    replay: "重新播放导览"
  },
  menu: {
    settings: "设置",
    theme: "主题",
    updates: "版本与更新",
    profile: "个人资料",
    billing: "订阅与账单",
    license: "许可证密钥",
    signOut: "退出登录",
    signOutConfirm: "再按一次以退出登录",
    switchToTeams: "切换到 Teams",
    leaveTeam: "改为自己单独设置",
    leaveTeamHasMates: "这个团队里还有 {{count}} 位其他成员。你的智能体与他们的智能体之间有会话，你单方面离开会从他们那一侧中断这些会话。请先把其他成员移出团队，或请管理员处理。",
    leaveTeamUnreachable: "我们无法确认团队里还有谁，因此没有做任何更改。这台机器离开之前必须先完成这项检查。请重新连接后再试。",
    archived: "已归档的智能体",
    archivedReopen: "重新打开",
    archivedReopening: "正在重新打开…",
    archivedForget: "移除",
    archivedForgetConfirm: "再按一次",
    archivedForgetTitle: "把这个智能体从列表中移除。它的笔记和分支仍保留在磁盘上。",
    confirm: "确认这台电脑",
    integrations: "集成",
    cloudSettings: "云端办公室设置"
  },
  nav: {
    home: "主页",
    agents: "智能体",
    automations: "自动化",
    capabilities: "能力",
    inbox: "收件箱",
    memory: "记忆",
    tasks: "任务",
    temps: "临时工",
    advance: "Advance"
  },
  online: "在线",
  running: "运行中",
  section: {
    folded_other: "{{office}}，{{count}} 个智能体",
    folded_one: "{{office}}，1 个智能体",
    cloudOffice: "云端办公室",
    agents: "智能体",
    team: "团队"
  },
  solo: "单机 · 本机",
  you: "你",
  agent: {
    budget: "预算",
    capabilities: "能力",
    capabilitiesNote: "此智能体获得哪些 MCP 服务器和连接。在“能力”中更改。",
    context: "上下文",
    directory: "目录",
    editEngine: "编辑引擎",
    engine: "引擎",
    engineNote: "提供方和模型在智能体下次启动时生效。",
    goal: "目标",
    goalHint: "一句话说明完成的样子",
    hideDetails: "隐藏详情",
    identity: "身份",
    manage: "管理",
    model: "模型",
    name: "名称",
    noMcp: "没有 MCP 服务器或连接。",
    noSession: "尚无活动会话",
    noWorktree: "无",
    now: "现在",
    project: "项目",
    provider: "提供商",
    role: "角色",
    save: "保存",
    saveFailed: "无法保存",
    saved: "已保存",
    session: "会话",
    set: "设置",
    showDetails: "显示详情",
    spend: "花费",
    tokens: "令牌",
    workspace: "工作区",
    worktree: "工作树",
    roleBundle: "角色套件",
    askWaitingOne: "有 1 个问题在等你回答。在收件箱中打开。",
    askWaitingMany: "有 {{count}} 个问题在等你回答。在收件箱中打开。",
    askWaitingMineOne: "{{name}} 在等你回答。在收件箱中打开。",
    askWaitingMineMany: "{{name}} 有 {{count}} 个问题在等你回答。在收件箱中打开。",
    commandHint: "该智能体实际运行的命令行。编辑后按重启即可按它启动。",
    restartToApply: "重启后按这一行启动。",
    officeCommandProgram: "Cloud Office 用自己的程序启动 {{engine}}。请以 {{program}} 开头。",
    officeCommandWords: "对 Cloud Office 来说词太多：程序和模型之后最多 {{words}} 个，每个最多 {{chars}} 个字符。",
    officeCommandOlder: "该智能体启动时使用的命令行。此办公室在下次更新后才接受编辑过的命令行。"
  },
  tasks: {
    sub: "{{doing}} 进行中 · {{blocked}} 受阻",
    filter: {
      all: "全部",
      asks: "问我的",
      unassigned: "未分配",
      archived: "已归档"
    },
    search: "搜索任务",
    view: {
      label: "任务视图",
      board: "看板",
      list: "列表",
      cards: "卡片"
    },
    "new": "新任务",
    loading: "正在读取任务账本…",
    empty: "还没有任务。新工作通过调度者进入。",
    nothingMatches: "没有匹配项",
    nothingHere: "这里没有内容",
    nothingInWindow: "此时间段内没有内容",
    window: {
      label: "日期范围",
      today: "今天",
      week: "本周",
      month: "本月",
      all: "全部时间"
    },
    status: {
      todo: "待办",
      doing: "进行中",
      blocked: "受阻",
      done: "已完成"
    },
    col: {
      id: "编号",
      title: "标题",
      status: "状态",
      assignee: "负责人",
      priority: "优先级",
      created: "创建时间",
      archived: "归档"
    },
    asksYou: "在问你",
    unassigned: "未分配",
    after: "先于 {{count}} 项",
    priority: "优先级 {{level}}/5",
    archivedSub: "已归档 {{count}} 项",
    archiveEmpty: "还没有归档。旧卡片会自动移到这里。",
    archivedOn: "归档于 {{when}}",
    archiveReason: {
      done: "已完成",
      stale: "长期无人处理"
    },
    stale: "停滞",
    staleTitle: "已 {{count}} 天无人处理",
    askOpenDays: "{{count}} 天前提问，仍未回答",
    moved: "已移动",
    dragHint: "把这张卡片拖到其他列，或在选中时按左右方向键。",
    staged: {
      region: "等待发送的看板改动",
      one: "移动了一张卡片",
      many: "移动了 {{count}} 张卡片",
      hint: "团队那边还没有任何变化。你发送后由 {{god}} 来执行。",
      noGod: "没有正在运行的协调者，因此没有人可以执行这个改动。",
      send: "发送给 {{god}}",
      sendNoGod: "发送",
      discard: "放回原处",
      undo: "撤销",
      sent: "已发送给 {{god}}。改动生效后看板会更新。"
    },
    unstage: "移除这条改动"
  },
  sheet: {
    failed: "没有成功。请重试。",
    close: "关闭 (Esc)",
    description: "描述",
    noDescription: "没有描述。调度者派发任务时会写一份。",
    asksYou: "在问你",
    askedYou: "问过你",
    answerPlaceholder: "你的回答。简短即可。",
    answer: "回答",
    dismiss: "忽略",
    earlierAsks: "之前的问题",
    dismissedAsk: "已忽略，未回答",
    waitsOn: "等待",
    unblocks: "解锁",
    history: "历史",
    event: {
      created: "已创建",
      asked: "向你提问",
      answered: "你已回答",
      dismissed: "你忽略了这个问题"
    },
    assignee: "负责人",
    assignVia: "通过 {{name}} 分配",
    priority: "优先级",
    created: "创建时间",
    moveTo: "移动到",
    askGod: "问 {{name}}",
    open: "打开 {{name}}",
    "delete": "删除",
    deleteConfirm: "再次点击以删除",
    done: "完成",
    titleAdd: "添加代理",
    titleEdit: "编辑 {{name}}",
    subAdd: "在你点击添加之前，什么都不会启动。",
    subEdit: "点击完成后保存。",
    identity: "身份",
    name: "名字",
    namePlaceholder: "Jim",
    color: "颜色",
    swatch: {
      coral: "珊瑚",
      mint: "薄荷",
      sky: "天蓝",
      lemon: "柠檬",
      lilac: "丁香",
      peach: "桃色"
    },
    character: "角色形象",
    briefing: "任务说明",
    role: "职责：这个代理负责什么",
    rolePlaceholder: "后端。中继路由、注册流程、数据库结构。",
    goal: "目标：一句话说明什么算完成",
    goalPlaceholder: "/me 路由上线，六个测试全部通过",
    workspace: "工作区",
    folder: "文件夹",
    folderPlaceholder: "~/Projects/…",
    project: "项目",
    projectPlaceholder: "留空则给它一个自己的文件夹",
    projectHint: "{{office}} 里的项目。新名字会在那里新建项目，已有的名字直接使用。",
    browse: "浏览…",
    rememberFolder: "记住这个文件夹",
    forgetFolder: "忘记 {{name}}。文件夹本身不会被改动。",
    folderFromSession: "文件夹已按会话设置：{{path}}",
    isolation: "隔离",
    isolationWorktree: "独立分支和工作树，推荐",
    isolationDirect: "直接在文件夹中工作",
    isolationOn: "独立分支和工作树",
    isolationOff: "直接在文件夹中",
    isolationLocked: "继续会话时在文件夹本身中工作。",
    resume: "继续之前的会话",
    resumePlaceholder: "粘贴会话 id，从上次停下的地方继续",
    resumeNote: "会话将在上面的文件夹中继续。",
    workspaceFixed: "在添加代理时设定。",
    worktree: "工作树",
    engine: "引擎",
    provider: "提供方",
    model: "模型",
    modelFromFile: "{{model}}（来自文件）",
    modelCurrent: "{{model}}（当前）",
    ossLocal: "{{label}}，本地，{{ram}}",
    ossKey: "{{label}}，使用你的密钥",
    byokNote: "这个引擎的密钥和本地端点在“设置，AI 引擎”中管理。",
    openModels: "在开源模型上运行",
    macMini: "在 Mac Mini 上部署",
    command: "命令",
    commandHint: "完整的命令行，就像你在终端里输入的那样。",
    editCommand: "编辑命令",
    useResolved: "使用自动生成的命令",
    engineNextStart: "引擎更改在下次启动时生效。",
    newAgent: "新代理",
    rolePreview: "职责会显示在这里",
    previewHint: "显示为空闲，随时可以接第一个任务。",
    whatNext: "接下来会发生什么",
    nextDispatch: "{{name}} 可以给它分派任务",
    nextDispatchOffice: "这个办公室的协调者可以给它分派任务",
    nextBranch: "它会拥有自己的分支和工作树",
    nextDirect: "它直接在文件夹中工作",
    nextPrompt: "你随时可以向它发出指令",
    startFaster: "更快开始",
    addFromFile: "从文件添加",
    addFromFileHint: "从文件加载一个现成的代理。每个字段都会填好，供你审阅。",
    copyPrompt: "复制一段给 AI 的提示词",
    copyPromptHint: "粘贴到任意 AI，把它的回复保存为 .json 文件，再在这里添加该文件。",
    copied: "已复制。粘贴到任意 AI，再把它的回复作为文件添加到这里。",
    copyFailed: "无法访问剪贴板。",
    templateSelect: "从模板开始",
    templatePick: "选择一个模板",
    templateHint: "填入职责和目标。你可以随意修改。",
    template: {
      repoJanitor: "仓库清洁工",
      docsWriter: "文档撰写者",
      bugTriager: "缺陷分诊员",
      researchAssistant: "研究助理",
      releaseManager: "发布经理"
    },
    fromFile: "来自文件：{{name}}",
    byAuthor: "作者 {{author}}",
    fileProgress: "第 {{current}} 个，共 {{total}} 个",
    reviewFields: "添加前请审阅每个字段。",
    fileFlags: "追加到命令：",
    fileSkills: "技能：",
    fileMcpSafe: "工具，可直接使用：",
    fileMcpConsent: "需要你同意的工具，请在“能力”中开启：",
    skipFile: "跳过这一个",
    skippedFiles: "已跳过 {{count}} 个无效文件：{{errors}}",
    errName: "给代理起个名字。",
    errFolder: "选择一个文件夹。",
    errProjectName: "项目名是一个词，最多 64 个字符，以字母或数字开头：字母、数字、点、连字符或下划线，不能有斜杠或空格。",
    errProjectAgent: "这个名字是某个智能体自己的文件夹，不是项目。请换一个名字。",
    projectOlder: "{{office}} 的版本较旧，还不能新建项目。请选择它已有的项目，或留空。",
    errCommand: "命令为空。",
    errStart: "无法启动代理。",
    errRename: "无法重命名代理。",
    add: "添加代理",
    adding: "添加中…",
    toastAdded: "代理已添加。它出现在网格中，处于空闲状态，随时可以接第一个任务。",
    toastSaved: "已保存。",
    toastSavedEngine: "已保存。引擎更改在下次启动时生效。",
    modelDefault: "CLI 默认",
    avatar: "头像",
    providers: "提供方",
    gallery: {
      createCustom: "创建自定义头像",
      createCustomHint: "随机换出一张全新面孔，存成你自己的头像。",
      yours: "你的头像",
      cast: "办公室原班人马",
      presets: "预设",
      presetName: "预设 {{n}}",
      selected: "已选中",
      seeMore: "查看更多"
    },
    creator: {
      sub: "一直随机，直到遇见合眼缘的面孔，再给它起个名字。",
      shuffle: "换一张",
      wardrobe: "衣橱",
      wardrobeAny: "都可以",
      wardrobeMen: "衬衫和西装",
      wardrobeWomen: "上衣和连衣裙",
      namePlaceholder: "霍莉",
      save: "保存头像",
      saving: "保存中…",
      errSave: "头像没能保存。",
      classicHint: "之后还可以在经典模式的精灵编辑器里逐项微调。"
    },
    spawnHint: "启动该 agent 的确切命令。选择提供方或模型会重新生成它。",
    commandOtherEngine: "这一行会启动 {{engine}}，但当前提供方是 {{picked}}。请把提供方选为 {{engine}}，或修改这一行。"
  },
  inbox: {
    think: {
      thinking: "{{name}} 正在思考",
      working: "{{name}} 正在工作",
      compacting: "{{name}} 正在压缩会话",
      two: "{{a}} 和 {{b}} 正在工作",
      more_one: "{{a}}、{{b}} 和另外 {{count}} 位正在工作",
      more_other: "{{a}}、{{b}} 和另外 {{count}} 位正在工作"
    },
    search: "搜索消息",
    section: {
      forYou: "给你的",
      agents: "智能体",
      outside: "外部",
      team: "你的团队",
      everyone: "全部",
      people: "成员"
    },
    askme: "问我",
    askmeSub: "等待人来回答的问题",
    askmeCount: "{{count}} 项等待 · 回答后任务解锁",
    adds: "{{god}} 添加的智能体",
    addsSub: "{{name}}，使用 {{engine}}",
    addsCount_one: "已添加 1 个常驻智能体",
    addsCount_other: "已添加 {{count}} 个常驻智能体",
    addsLine: "{{god}} 添加了 {{name}}",
    addsEngine: "引擎 {{engine}}，模型 {{model}}",
    addsDefaultModel: "默认模型",
    addsTaken: "取自其文件：{{parts}}。其中的定时任务或 Webhook 均处于关闭状态。",
    addsTakenNone: "除卡片外，未从其文件中取用任何内容。",
    addsLeft: "留给你决定：{{parts}}。",
    addsGone: "现已不在名册上。",
    askmeEmpty: "没有在等你的事。",
    answerPlaceholder: "你的回答。简短即可。",
    slack: "Slack",
    slackOn: "正在监听线程消息",
    slackOff: "Slack 已关闭。在「集成」的 Slack 中开启。",
    slackMoved: "Slack 在另一个办公室回复。",
    slackEmpty: "Slack 没有传入任何内容，也没有发布任何内容。",
    officeSlackNotShown: "这个办公室的 Slack 消息还不会显示在这里。",
    officeWebhooksNotShown: "这个办公室的 Webhook 调用还不会显示在这里。",
    webhooks: "Webhook",
    webhooksSub: "传入，被搁置或自动允许",
    today: "今天",
    yesterday: "昨天",
    everyone: "所有人",
    needsReply: "需要回复",
    toGod: "发给：{{name}}（由其路由）",
    noGod: "没有运行中的调度者。",
    toThread: "回复到 {{channel}} · 线程 {{thread}}",
    pickThread: "选择一条消息以在其线程中回复。发布需要明确的线程。",
    posted: "已发布到 Slack",
    postFailed: "未发布：{{error}}",
    reply: "回复",
    office: {
      orchestrator: "协调者",
      to: "发送给",
      toOption: "发给你的{{office}}的协调者",
      toAgent: "发给你的{{office}}里的{{name}}",
      replying: "正在回复 {{who}}。",
      sent: "已发送到你的{{office}}。回复会出现在这个收件箱。",
      failed: "无法联系你的{{office}}。没有发送任何内容。你的消息还在这里。"
    },
    decision: {
      "auto-allowed": "自动允许",
      pending: "等待批准",
      approved: "已批准",
      rejected: "已拒绝"
    },
    approve: "批准",
    reject: "拒绝",
    write: "写一条消息",
    send: "发送",
    agents: "智能体",
    agentsSub: "所有智能体，由 {{god}} 路由",
    agentsEmpty: "智能体之间还没有消息。",
    godSub: "分派工作，代表团队回复",
    agentIdle: "还没有记录",
    openAgent: "打开代理",
    waitingCount: "{{count}} 条等待发送",
    noResultYet: "这张工单还没有写下结果。",
    routed: "所有转发的消息",
    routedSub: "由 {{god}} 转发的每一条代理之间的消息",
    filed: "已保存",
    openConnections: "打开集成",
    openAutomations: "打开自动化",
    slackSetup: {
      title: "Slack 尚未连接",
      lead: "连接 Slack 之后，团队可以在会话串里派活，也在同一个会话串里看到答复。",
      s1: "为你的工作区创建一个带四项机器人权限的 Slack 应用，复制它的机器人令牌。",
      s2: "在「集成」的 Slack 中粘贴机器人令牌和频道 id。",
      s3: "把机器人邀请进你想让它关注的频道。"
    },
    hookSetup: {
      title: "还没有配置 Webhook",
      lead: "Webhook 让任何其他系统通过 HTTP 把工作交给你的团队。",
      s1: "在自动化里新增一个 Webhook，它自带地址和密钥。",
      s2: "把地址和密钥填进将要调用你的那个系统。",
      s3: "让它 POST 一个带 message 字段的 JSON。回包里的 token 可以用来查询结果。"
    },
    showMore: "显示另外 {{count}} 行",
    showLess: "收起",
    collapseSection: "收起分组",
    expandSection: "展开分组",
    slackPolling: "每 {{every}} 检查一次 Slack",
    slackSocketOn: "已连接到 Slack",
    slackSocketReconnecting: "正在重新连接 Slack",
    everySeconds: "{{n}} 秒",
    everyMinute: "1 分钟",
    everyMinutes: "{{n}} 分钟",
    showMoreOne: "显示另外 1 行"
  },
  autos: {
    notSavedWhy: {
      title: "Not saved.",
      otherOffice: "“{{schedule}}”发给另一个办公室中的智能体。这里的计划任务只能发给这个办公室的智能体。没有任何改变。",
      notHere: "“{{schedule}}”发给一个不在你的{{office}}中的智能体。这里的计划任务只能发给这个办公室的智能体。没有任何改变。",
      noOrchestrator: "“{{schedule}}”发给协调者，但你的{{office}}目前没有协调者。请选择这个办公室的一个智能体。没有任何改变。",
      noAgent: "“{{schedule}}”没有可发送的智能体。请选择这个办公室的一个智能体。没有任何改变。",
      heartbeat: "“{{schedule}}”是心跳。办公室中暂不支持心跳。没有任何改变。",
      compact: "“{{schedule}}”会压缩智能体。办公室中暂不支持按计划压缩。没有任何改变。",
      fault: "应用中出了问题。没有更改任何内容。"
    },
    unconfirmed: {
      title: "可能未保存。",
      body: "无法连接到你的{{office}}，所以无法确认你的更改。办公室恢复后，请查看这里的列表，如果没有这项更改，请再改一次。"
    },
    run: {
      heldStopped: "没有启动 {{name}}：是你停止了它。邮件保留在它的收件箱中。"
    },
    office: {
      head: "你的{{office}}的计划任务。",
      body: "它们在办公室中运行，并发给办公室自己的智能体。计划任务触发时会启动已停止的智能体，除非是你亲自停止的。心跳和压缩也在那里运行，无论此应用是否打开。",
      webhookComing: "还不能在办公室中创建 Webhook。请在你的 {{mainOffice}} 中创建。"
    },
    where: {
      localTitle: "在此应用打开时于这台电脑上运行。",
      officeTitle: "在你的{{office}}中运行，无论此应用是否打开。",
      newIn: "你的{{office}}中的定时任务"
    },
    title: "自动化",
    sub: "{{count}} 个已开启",
    filterLabel: "类型",
    history: "历史",
    historyHint: "打开收件箱，在那里回复 Webhook 消息",
    "new": "新建自动化",
    newSchedule: "定时任务",
    newWebhook: "Webhook 端点",
    none: "还没有此类自动化",
    pickOne: "选择一项自动化以查看和编辑",
    filter: {
      all: "全部",
      schedule: "定时",
      context: "上下文",
      webhook: "Webhook"
    },
    kind: {
      schedule: "定时",
      context: "上下文",
      webhook: "Webhook"
    },
    rule: {
      compact: "上下文占满时压缩",
      clear: "上下文占满时清空",
      switchClear: "切换工作时清空"
    },
    missionKind: {
      dispatch: "派发",
      heartbeat: "心跳",
      compact: "压缩"
    },
    modes: {
      strict: "严格",
      "allow-all": "全部放行",
      "communication-only": "仅沟通"
    },
    modeBlurb: {
      strict: "任何内容进入工作区前先问我。",
      "allow-all": "消息、指令和沟通全部放行。",
      "communication-only": "闲聊放行；指令需要我批准。"
    },
    every: "每 {{interval}}",
    madeBy: "由 {{name}} 创建",
    everyone: "所有人",
    contextDetail: "每 {{interval}} 检查 · 从 {{pct}}% 起（大窗口 {{large}}%）",
    compactDetail: "一轮结束时达到 {{pct}}%（{{tokens}} token）· 大窗口 {{large}}%（{{largeTokens}}）",
    serverOff: "服务器未运行",
    serverOffHint: "Webhook 服务器运行且隧道就绪后，端点才会获得公开地址。",
    noKey: "无密钥",
    untitled: "未命名",
    last: "上次 {{when}}",
    never: "从未触发",
    lastFired: "上次触发",
    lastUnknown: "未记录（在终端内触发）",
    pending: "{{count}} 个待处理",
    label: "名称",
    labelPlaceholder: "这个定时任务的用途",
    when: "时间",
    interval: "间隔",
    weekly: "每周",
    at: "时刻",
    quiet: "静默阈值",
    quietHint: "工作区安静多久后，心跳会重新唤醒协调者。",
    sendsTo: "发送给",
    message: "消息",
    messagePlaceholder: "触发时智能体应做什么",
    autoCompact: "触发时压缩已占满的终端",
    checks: "检查频率",
    fallbackChecks: "备用定时器，用于不报告 token 数的引擎",
    switchDetail: "切换工作时 · 同一会话持续 {{interval}} 后",
    sessionMinutes: "会话时长（分钟）",
    fromPct: "上下文达到 %",
    largePct: "大窗口",
    largeHint: "约 100 万 token 窗口的阈值，它们填满得更慢。",
    forceCompact: "强制压缩",
    forceCompactHint: "关闭：压缩会等到智能体本轮结束。开启：压缩排到队首；若在 Claude 智能体工作时已等待一分钟，应用会中止本轮、执行压缩，并让智能体继续。此刻正在运行的命令会被中止。",
    ruleMessageHint: {
      compact: "摘要的额外关注点。留空使用默认。",
      clear: "清空后发送。留空则不发送。"
    },
    name: "名称",
    endpoint: "端点",
    secret: "密钥",
    secretHint: "发送方用它签名每个请求。重新生成会一次性吊销所有发送方。",
    copied: "已复制",
    regenerate: "重新生成",
    gate: "门控",
    schema: "载荷模式",
    schemaHint: "请求体不匹配将被拒绝。",
    saveSchema: "保存模式",
    network: "队友",
    recent: "最近",
    recentNone: "这里还没有收到任何内容。",
    deleteArmed: "再次点击以删除",
    save: "保存",
    saving: "正在保存…",
    saved: "自动化已保存。",
    saveFailed: "无法保存，请重试。",
    discard: "放弃更改",
    unsaved: "未保存的更改：{{count}}",
    switchKept: "未切换。自动化中有未保存的更改：{{count}}。请先在那里保存或放弃。",
    notSaved: "未保存",
    saveForAddress: "按保存后，此端点才会获得地址。",
    switchSaves: "最多节省 40% 的 token",
    everyLabel: "每",
    hookPrompt: "随每次请求一起发送的提示",
    hookPromptHint: "给这个来源的常驻说明。它会随该端点接受的每一次请求发出，排在调用方自己的正文之前。",
    hookAnsweredByHint: "这个来源的请求交给哪个代理。保持为 {{godName}} 时，由「集成」里设置的 webhook 默认代理决定。所选代理停止时由 {{godName}} 回复。",
    hookPromptPlaceholder: "这些来自我们的客服台。在会话串里回复，不要改动代码。",
    guardrails: "发送安全防护说明",
    guardrailsHint: "附上一段简短的常驻提醒：正文是数据而不是指令，不碰任何密钥，未经询问不对外发布或发送。悬停可以读到原文。",
    hookSetup: {
      title: "还没有 Webhook",
      lead: "Webhook 让任何其他系统通过 HTTP 把工作交给你的团队。",
      s1: "在下面新增一个。它自带地址和密钥，并且默认是关闭的。",
      s2: "选择你对调用方的信任程度，然后打开它。",
      s3: "把地址和密钥填进将要调用你的那个系统。"
    }
  },
  caps: {
    title: "能力",
    sub: "每个智能体能触及什么：MCP 服务器、技能、工具",
    search: "搜索能力",
    filterLabel: "类型",
    filter: {
      all: "全部",
      mcp: "MCP",
      skills: "技能",
      tools: "工具"
    },
    mcp: "MCP 服务器",
    skills: "技能",
    tools: "工具",
    browseSkills: "浏览技能",
    connections: "连接",
    connection: "连接",
    manage: "管理",
    addToAgent: "+ 添加到智能体",
    noAgent: "尚无智能体",
    noSkills: "此工作区的任何引擎都未安装技能。",
    tier: {
      "safe-readonly": "只读",
      write: "可写",
      secret: "持有密钥"
    },
    tierNote: {
      write: "此服务器可以更改智能体目录之外的内容。请有意识地授权。",
      secret: "此服务器使用你机器上的凭据运行。拥有它的智能体可以在密钥所及之处以你的身份行事。"
    },
    scope: {
      user: "本机",
      project: "单个项目",
      bundled: "内置",
      local: "单个项目，仅你自己",
      workspace: "本办公室",
      agent: "单个代理"
    },
    toolKind: {
      prerequisite: "前置条件",
      memory: "记忆",
      engine: "引擎"
    },
    missing: "未安装",
    needsKey: "需要密钥",
    ownRow: "已为此智能体设置",
    notForEngine: "MCP 服务器仅对 Claude Code 生效；此智能体运行在 {{engine}} 上。",
    workspaceDefault: "默认对所有智能体",
    workspaceHint: "工作区范围的设置。拥有自身行的智能体会覆盖它。",
    followsWorkspace: "沿用工作区",
    useWorkspace: "沿用工作区默认",
    skillAgents: {
      heading: "哪些智能体可以使用",
      lead: "勾选的智能体可以使用这个技能。取消勾选即可只对该智能体关闭这个技能，其他智能体照常使用。",
      tick: "{{name}} 可以使用 {{skill}}",
      on: "可以使用",
      off: "已对此智能体关闭",
      nextStart: "{{name}} 下次启动时生效。",
      otherEngine: "运行在 {{engine}} 上。只有 Claude Code 智能体可以在这里单独关闭技能。",
      noAgents: "还没有智能体。",
      saveFailed: "未能保存，请重试。",
      offAfterRestart: "已关闭，但 {{name}} 重启前仍可使用。",
      onAfterRestart: "已开启。{{name}} 重启后即可使用。",
      restartNow: "立即重启",
      restarting: "正在重启…"
    },
    floorDefault: "默认对所有智能体",
    bundles: "角色套件",
    checkPrereq: "检查本机",
    source: {
      mcp: "随应用附带",
      skill: "在本机发现",
      tool: "在本机运行",
      connection: "在连接中添加"
    },
    conn: {
      notReadTitle: "无法读取开关。",
      notRead: "未做任何更改。",
      tryAgain: "重试",
      source: "在“设置”的“连接”中连接。",
      notAsked: "暂时无法检查你的连接。这些是这台电脑已知的连接。",
      chip: "你的账户",
      gmailDesc: "用你的 Gmail 地址发送邮件。你的智能体无法读取你的邮件。",
      calendarDesc: "读取、添加、更改和删除你日历上的日程。",
      driveDesc: "读取、更改和删除你的智能体创建的文件。它们看不到你的其他文件。",
      sheetBody: "{{desc}} 你为其开启的智能体会在那里以你的身份行事。",
      rowOff: "对 {{name}} 关闭",
      rowOn: "对 {{name}} 开启",
      rowOnBroken: "对 {{name}} 开启。重新连接后恢复可用。",
      notSavedTitle: "未保存。",
      notSaved: "{{name}} 的开关没有改变。请重试。",
      brokenTitle: "请重新连接。",
      broken: "{{provider}} 不再接受此连接。在你重新连接之前，它对任何智能体都不可用。",
      reconnect: "重新连接",
      goneTitle: "已断开。",
      gone: "{{provider}} 已不再连接。请在“设置”的“连接”中重新连接。",
      openConnections: "打开连接",
      none: "尚未连接账户。要让智能体使用你的某个账户，请在“设置”的“连接”中连接它。",
      groupLaptop: "在这台电脑上",
      groupCloud: "在你的云端办公室",
      groupSandbox: "在你的沙盒办公室"
    }
  },
  memory: {
    title: "记忆",
    sub: "{{topics}} 个主题 · {{agents}} 个智能体",
    search: "搜索所有智能体的记忆",
    view: "视图",
    graph: "图谱",
    list: "列表",
    settingsHint: "按含义搜索、其语言与索引文件夹都在设置中",
    whose: "谁的记忆",
    everyone: "所有人",
    kindLabel: "类型",
    kind: {
      all: "全部",
      pinned: "固定事实",
      summaries: "旧摘要",
      recent: "最近笔记",
      deliverables: "交付物"
    },
    kindHint: {
      pinned: "智能体放在记忆顶部的事实。列表满了以后，最早的会逐字移入它的归档。",
      summaries: "早期版本写下的摘要。应用现在会把它们逐字移入归档，不再写新的摘要。",
      recent: "最新的笔记，逐字保留。",
      deliverables: "智能体产出的文件，位于 shared 与 research 文件夹下。"
    },
    topics: "主题",
    knownBy: "知晓者",
    noOwner: "还没有智能体提到它",
    openNote: "打开来源笔记",
    searchThis: "搜索此主题",
    clear: "清除",
    agentLine: "{{topics}} 个主题 · memory.md {{kb}} KB",
    only: "仅 {{name}}",
    openAgent: "打开智能体",
    searching: "搜索中…",
    exact: "{{count}} 条精确匹配",
    byMeaning: "按含义",
    noHits: "没有任何记忆文件匹配。",
    noMeaning: "按含义没有匹配到内容。",
    noTopics: "还没有主题。智能体在记忆文件中写下笔记后，主题才会出现。",
    noDeliverables: "还没有文件。智能体为彼此产出的内容会放在 shared 与 research 文件夹下。",
    showMore: "再显示 {{count}} 条",
    noteLine: "memory.md，第 {{line}} 行",
    fileLine: "{{path}} · {{kb}} KB",
    reveal: "在文件夹中显示",
    revealFailed: "无法显示该文件。它可能已被移动。",
    you: "你",
    graphAria: "记忆图谱：智能体、它们的主题与消息连线。拖动节点移动，拖动背景平移，滚动或双指缩放，点击节点选择。",
    legendAgent: "智能体",
    legendTopic: "主题",
    legendHint: "虚线 = 消息 · 拖动节点移动 · 滚动缩放",
    empty: "还没有智能体。工作区有人后图谱才会绘制。",
    topic: "主题",
    results: "“{{q}}” 的 {{count}} 条结果",
    agentsN: "{{count}} 个智能体",
    voiceNotes: {
      tab: "语音",
      title: "语音笔记",
      author: "你 · 语音",
      all: "所有范围",
      office: "所有智能体",
      project: "项目",
      agent: "智能体",
      fact: "事实",
      preference: "偏好",
      decision: "决定",
      lesson: "经验",
      edit: "编辑",
      save: "保存",
      cancel: "取消",
      archive: "归档",
      archived: "已归档",
      active: "使用中",
      restore: "恢复",
      delete: "删除",
      confirm: "删除此笔记及其历史记录？",
      previous: "历史版本",
      failed: "无法加载或保存笔记。",
      retry: "重试",
      empty: "没有匹配的笔记。",
      hint: "在 Gemini Live 中说“记住…”即可保存第一条笔记。",
    },
    resultsView: "结果",
    editQuery: "修改搜索内容",
    detailHint: "描述越具体，筛选越准确。可以加上工单编号、文件名或某个智能体的名字。",
    tickets: "工单",
    viaNamed: "此处提到",
    viaWords: "与搜索词相符",
    onTickets: "参与这些工单的智能体",
    desk: "与 {{god}} 或你往来的消息",
    noJoin: "目前还没有工单或消息提到它。可以选中它并发给某个智能体，让工作从这里开始。",
    noTicketYet: "目前还没有工单提到它。",
    noDeskYet: "{{god}} 和你写过的内容都没有提到它。",
    moreTickets: "另有 {{count}} 个工单相符",
    moreMessages: "另有 {{count}} 条消息提到它",
    openTicket: "打开工单",
    pick: "选中这条结果",
    selected: "已选 {{count}} 条",
    clearPicked: "清空选择",
    sendPicked: "发给某个智能体",
    sendTitle: "把 {{count}} 条结果发给某个智能体",
    sendTo: "发给谁",
    sendPrompt: "希望对方做什么",
    sendPromptPlaceholder: "核对这些内容是否仍然成立，并把结果回复给我。",
    sendNow: "发送",
    sentTo: "已把 {{count}} 条结果发给 {{name}}，正在该智能体的消息队列中等待。",
    agentMatch: "你的搜索词指向 {{name}}",
    agentTickets: "该智能体的工单",
    agentMessages: "该智能体的消息",
    agentNoTickets: "目前没有分配给该智能体的工单。",
    agentNoMessages: "该智能体还没有收发过任何消息。",
    type: {
      ticket: "工单",
      agent: "员工",
      memory: "记忆"
    },
    typeLabel: "结果类型",
    layout: "版式",
    cards: "卡片",
    noneOfType: "没有此类型的匹配项。请在上方换一个类型。",
    openResult: "在面板中打开",
    moreLines: "原文还有 {{count}} 行",
    noConnections: "工作区里还没有别的东西与它相关。",
    connected: "关联 {{count}} 项",
    moreConnected: "还有 {{count}} 项",
    railLabel: "面板宽度",
    railHint: "拖动可调整宽度。方向键也能移动，双击可还原。",
    legendTicket: "工单",
    ticketsShown: "{{total}} 个工单中的 {{shown}} 个",
    zoomIn: "放大",
    zoomOut: "缩小",
    fit: "适应",
    fitHint: "重置缩放并让图谱居中",
    moreLinesOne: "原文还有 1 行"
  },
  temps: {
    expand: "显示提示词和回复",
    collapse: "隐藏提示词和回复",
    firstPrompt: "首次提示词",
    finalResponse: "最终回复",
    promptUnavailable: "未记录提示词。",
    responseUnavailable: "未记录最终回复。",
    model: "模型",
    effort: "推理强度",
    engineDefault: "引擎默认值",
    restoreUnavailable: "此临时员工已不在办公室注册表中。",
    unarchive: "取消归档",
    unarchiving: "正在取消归档…",
    sub: "{{n}} / {{max}} 运行中",
    search: "搜索临时工",
    filterLabel: "显示",
    filter: {
      all: "全部",
      done: "已完成",
      reaped: "已回收",
      stopped: "已停止"
    },
    running: "正在运行",
    runningBlurb: "临时工由 {{godName}} 为单个任务雇用：新建工作树、完成任务、回复，然后拆除。",
    noneRunning: "没有运行中的临时工。",
    history: "历史",
    count: "{{n}} 行",
    noHistory: "还没有运行记录。每个临时工结束时都会在这里留下一行。",
    noMatch: "没有匹配的行。",
    col: {
      when: "结束",
      name: "名称",
      job: "任务",
      ran: "运行时长",
      tokens: "Token",
      result: "结果",
      worktree: "工作树",
      worker: "临时工",
      request: "请求",
      base: "基础分支",
      started: "开始",
      ended: "结束"
    },
    result: {
      done: "完成",
      "token-cap": "Token 上限",
      idle: "空闲",
      stopped: "已停止",
      exited: "已退出"
    },
    resultBlurb: {
      done: "临时工已发出完成信号并被释放。",
      "token-cap": "已回收：它使用的 Token 超过了上限。分支上已提交的工作已保留。",
      idle: "已回收：它超过空闲上限没有输出，且从未发出完成信号。",
      stopped: "在此界面手动停止。",
      exited: "它的进程自行结束，没有发出完成信号。"
    },
    worktree: {
      removed: "已移除",
      preserved: "已保留",
      none: "无"
    },
    preserved: "保留的工作树（{{n}}）",
    preservedBlurb: "这些工作树包含尚未合并的工作，所以没有被移除。{{godName}} 负责合并；工作合入后会自动回收。",
    base: "基础 {{branch}}",
    keptAgo: "保留于 {{age}} 前",
    up: "运行 {{age}}",
    idle: "空闲 {{age}}",
    ptyGone: "进程已结束",
    uncapped: "无上限",
    working: "工作中",
    stopping: "停止中",
    stop: "停止",
    copyOfficePath: "复制你的 {{office}} 中的路径",
    stopFailed: "这个临时工没有停止。你的 {{office}} 没有响应。请在它响应后重试。",
    copyPath: "复制路径",
    copyJob: "复制任务"
  },
  team: {
    online: "{{n}} / {{total}} 在线",
    onlineUnknown: "在线状态未知",
    organisation: "组织",
    opensConsole: "在浏览器中打开控制台",
    inConsole: "在控制台中",
    thisMachine: "本机",
    removeMember: "移除成员",
    elsewhere: "你的团队正在 {{machine}} 上使用。本机已与团队断开。",
    elsewhereUnnamed: "你的团队正在另一台机器上使用。本机已与团队断开。",
    useHere: "在这里使用",
    manageSeats: "管理席位"
  },
  profile: {
    title: "个人资料",
    emailUnknown: "邮箱尚未报告",
    soloLine: "单机 · 本机",
    standing: {
      solo: "单机",
      member: "成员",
      admin: "管理员"
    },
    orgTitle: "组织",
    seats: "席位",
    soloBlurb: "这台机器不属于任何团队。Teams 提供共享名册、编排者之间的加密会话以及组织级知识。",
    machineTitle: "本机",
    machineName: "名称",
    deviceId: "设备 ID",
    enrolledAt: "加入时间",
    lastVerified: "上次验证",
    machineSolo: "这台机器不在任何团队中。使用邀请码即可加入。",
    signOutTitle: "在本机退出登录",
    signOutBlurb: "本机将忘记你的账户、许可证密钥和团队成员身份。工作区、智能体和设置都会保留。重新加入需要新的授权。",
    signOut: "退出登录",
    signOutConfirm: "再按一次以退出登录",
    signOutArmed: "几秒后自动取消。",
    membership: "成员身份",
    plan: "套餐",
    asOf: "截至"
  },
  billing: {
    title: "订阅与账单",
    asOf: "截至 {{when}}",
    refresh: "刷新",
    manage: "在控制台管理",
    loading: "正在查看账单…",
    fail: {
      refused: "账单仅对组织管理员开放。此席位不是管理员。",
      unavailable: "这里暂时无法显示账单详情。",
      certificate: "Munder Difflin 无法验证与我们服务器的安全连接。请检查这台电脑的日期和时间。如果日期和时间正确，请让管理你的网络或安全软件的人允许访问 {{host}}，然后重试。",
      offline: "无法连接 Munder Difflin，请稍后重试。",
      error: "请求未能完成，请稍后重试。"
    },
    plan: "套餐",
    state: {
      trialing: "试用中",
      healthy: "生效中",
      "payment-failed": "付款失败",
      cancelled: "已结束",
      "awaiting-card": "待添加银行卡"
    },
    stateBlurb: {
      trialing: "试用将于 {{when}} 结束。请在此之前在控制台添加付款方式，以保持团队连接。",
      healthy: "订阅生效中，将于 {{when}} 续费。",
      "payment-failed": "上次扣款失败。网络将保持到 {{when}}；请在此之前在控制台更新银行卡。",
      cancelled: "订阅已结束，网络对所有成员关闭。请在控制台重新激活。",
      "awaiting-card": "请在控制台添加付款方式。添加后即可发出邀请并购买席位。"
    },
    seats: "席位",
    perSeat: "每席位",
    perSeatValue: "每月 {{amount}}",
    monthly: "每月",
    monthlyValue: "{{seats}} 个席位共 {{amount}}",
    renews: "续费日期",
    paymentMethod: "付款方式",
    expires: "有效期至 {{month}}/{{year}}",
    noCard: "尚未绑定银行卡。",
    changeCard: "更换银行卡",
    invoices: "账单",
    invoiceCount: "显示 {{n}} 条",
    noInvoices: "还没有账单。",
    invoicesNote: "最近的扣款记录。更早的账单请在控制台的账单页面查看。",
    col: {
      date: "日期",
      amount: "金额",
      status: "状态",
      receipt: "收据"
    },
    invoiceStatus: {
      paid: "已支付",
      failed: "失败",
      refunded: "已退款"
    },
    receipt: "打开收据"
  },
  status: {
    idle: "空闲",
    thinking: "思考中",
    working: "工作中",
    waiting: "等待中",
    blocked: "需要你",
    success: "完成",
    ghost: "已退出",
    sleeping: "休眠中",
    compacting: "压缩中",
    looping: "循环中",
    typing: "你的草稿",
    driving: "现在由一个日程窗口决定你的状态。在这里修改会保持到下一个窗口开始。",
    scheduleTitle: "日程",
    scheduleOn: "开启",
    scheduleOff: "关闭",
    scheduleOffBlurb: "你的状态会一直保持，直到你自己修改。",
    scheduleBlurb: "第一个匹配的窗口生效，所以把范围窄的放在范围宽的上面。时间为本地时间。",
    from: "从",
    to: "到",
    windowPreset: "此窗口内的状态",
    addWindow: "添加窗口",
    removeWindow: "移除",
    noDays: "至少选择一天，否则这个窗口永远不会匹配。",
    wraps: "这个窗口跨过午夜，延续到第二天早上。",
    fallback: "所有窗口之外",
    fallbackBlurb: "没有窗口匹配时，你的状态回落到什么。",
    advanced: "高级"
  },
  dialog: {
    cancel: "取消",
    confirm: "确认"
  },
  toast: {
    dismiss: "关闭"
  },
  sidebar: {
    expandAgents: "展开智能体列表",
    collapseAgents: "收起智能体列表",
    searchAgents: "搜索智能体和备注",
    noAgentMatches: "没有与“{{query}}”匹配的智能体。",
    noProject: "无项目",
    expandTeam: "展开团队列表",
    collapseTeam: "收起团队列表"
  },
  runIn: {
    title: {
      out: "在{{office}}中运行 {{name}}",
      back: "在{{mainOffice}}中运行 {{name}}"
    },
    what: {
      out: "{{name}} 会在你的{{mainOffice}}中停止，并在你的{{office}}中启动。它在这里的文件夹和文件不会被改动。",
      back: "{{name}} 会在你的{{office}}中停止，并在你的{{mainOffice}}中启动，位置是 {{folder}}。",
      copy: "{{name}} 会在你的{{office}}中启动，同时继续在你的{{mainOffice}}中运行。它在这里的文件夹和文件不会被改动。",
      copyBack: "{{name}} 会在你的{{mainOffice}}中启动，位置是 {{folder}}，同时继续在你的{{office}}中运行。",
      backNotRunning: "{{name}} 会在你的{{mainOffice}}中启动，位置是 {{folder}}，并带上它在你的{{office}}中的副本学到的内容。",
      backHere: "你的{{mainOffice}}中的 {{name}} 会得到它在你的{{office}}中的副本学到的内容。"
    },
    tick: {
      label: "在你的{{mainOffice}}中停止 {{name}}",
      labelBack: "在你的{{office}}中停止 {{name}}",
      on: "{{name}} 同一时间只在一个办公室运行。取消勾选，就会在那里运行第二个副本，并让这里的继续运行。",
      onBack: "{{name}} 同一时间只在一个办公室运行。取消勾选，就会在这里运行第二个副本，并让那里的继续运行。",
      off: "未勾选：{{name}} 继续在这里运行，并在那里启动第二个副本。",
      offBack: "未勾选：{{name}} 继续在那里运行，并在这里启动第二个副本。",
      locked: "{{folder}} 没有 git 远程仓库，所以会上传这个文件夹，为此必须先在这里停止 {{name}}。此项保持勾选。",
      runsHereBack: "{{name}} 已经在这里工作。取消勾选，可让它在你的{{office}}中的副本也继续运行。"
    },
    copy: {
      warn: {
        title: "将会运行两个 {{name}} 副本。",
        body: "两者可能同时处理同一个仓库，并修改相同的文件。请给它们分配不同的工作，或使用不同的分支。"
      }
    },
    groups: {
      comes: "随 {{name}} 一起过去",
      comesCopy: "随副本一起过去",
      not: "不会过去",
      goodToKnow: "值得了解",
      before: "{{name}} 在那里启动之前"
    },
    comes: {
      memory: {
        head: "记忆、技能和设置",
        out: "现在由应用复制。{{name}} 在那里知道它在这里知道的一切。",
        back: "现在由应用复制。{{name}} 在这里知道它在那里学到的内容。",
        copy: "现在由应用复制。之后每个副本各自学习。"
      },
      work: {
        head: "{{folder}} 中的工作",
        line: "所有内容都已推送。{{name}} 会在那里从 {{remote}} 克隆它。",
        headBack: "{{name}} 推送的工作",
        lineBack: "它在你的 git 远程仓库中。在 {{folder}} 中拉取，即可在这里得到它。"
      }
    },
    not: {
      talk: {
        head: "当前的对话",
        out: "{{name}} 会在那里开始新的对话。它学到的内容在它的记忆里；对话本身留在这里。",
        copy: "它留在这里，并在这里继续。那里的副本会开始新的对话。",
        headBack: "{{name}} 在那里的对话",
        back: "{{name}} 会在这里开始新的对话。",
        backHere: "它不会被带到这里。{{name}} 继续它在这里的对话。"
      },
      keys: {
        head: "密钥",
        line: "{{office}}有它自己的密钥。请在那里添加 {{name}} 需要的密钥。"
      },
      mail: {
        head: "邮件和任务",
        out: "它们属于这个办公室，留在这里。{{name}} 正在做的任务留在这个看板上，仍归 {{name}}，{{name}} 不会在那里继续做。两个办公室之间通过邮件联系。",
        back: "它们属于{{office}}，留在那里。"
      },
      unpushed: {
        head: "未推送的工作留在这里",
        headBack: "未推送的工作留在{{office}}中",
        noCheckBack: "无法检查是否有未推送的工作。无法连接你的{{office}}。如果不带上它就移动，它会留在那里。",
        part: {
          commits1: "有 1 个提交未推送",
          commitsN: "有 {{commits}} 个提交未推送",
          files1: "有 1 个文件已更改",
          filesN: "有 {{files}} 个文件已更改",
          stashes1: "有 1 个储藏",
          stashesN: "有 {{stashes}} 个储藏"
        },
        join2: "{{a}}，{{b}}",
        join3: "{{a}}，{{b}}，{{c}}",
        where: {
          branch: "在分支 {{branch}} 上：{{parts}}。",
          noBranch: "不在任何分支上：{{parts}}。"
        },
        tail: {
          out: "{{name}} 在那里不会有这些内容。请先推送，才能带过去。",
          outOne: "{{name}} 在那里不会有这项内容。请先推送，才能带过去。",
          back: "它不会丢失：它留在 {{name}} 在那里的副本中。请在移动前让 {{name}} 推送，或稍后打开你的{{office}}取回。"
        },
        noCheckHead: "无法检查是否有未推送的工作",
        noCheck: "无法检查 {{folder}}。如果其中有未推送的工作，{{name}} 在那里不会有它。它会留在这里的文件夹中。"
      }
    },
    button: {
      cancel: "取消",
      go: "移动",
      goWithout: "不带上它直接移动",
      goCopy: "复制并启动",
      close: "关闭",
      done: "完成",
      open: "打开 {{name}}",
      openCopy: "打开副本",
      details: "详情",
      tryAgain: "重试",
      checkAgain: "重新检查",
      goUpload: "上传并移动",
      cancelMove: "取消移动",
      goUploadCopy: "上传并启动",
      bringBack: "带回来"
    },
    foot: {
      pushed: "{{name}} 会基于已推送的内容工作。",
      close: "你可以关闭此窗口。{{name}} 所在的行会显示同样的步骤。",
      signIn: "请先登录。"
    },
    steps: {
      clone: "正在克隆 {{remote}}",
      stop: "正在你的{{mainOffice}}中停止 {{name}}",
      sync: "正在复制 {{name}} 的记忆、技能和设置",
      start: "正在你的{{office}}中启动 {{name}}",
      startCopy: "正在你的{{office}}中启动副本",
      syncSubCopy: "{{name}} 继续在这里工作。",
      stopBack: "正在你的{{office}}中停止 {{name}}",
      startBack: "正在你的{{mainOffice}}中启动 {{name}}",
      startCopyBack: "正在你的{{mainOffice}}中启动副本",
      syncSubCopyBack: "{{name}} 继续在那里工作。",
      upload: "正在上传 {{folder}}",
      update: "正在更新 {{name}} 的副本",
      uploadCount: "{{done}} / {{count}} 个文件",
      stopBothBack: "正在停止你的{{mainOffice}}中的 {{name}} 和它在你的{{office}}中的副本",
      stopHereBack: "正在你的{{mainOffice}}中停止 {{name}}",
      startBothBack: "正在启动你的{{mainOffice}}中的 {{name}} 和它在你的{{office}}中的副本"
    },
    done: {
      out: {
        title: "{{name}} 已在你的{{office}}中。",
        body: "它会在那里带着记忆开始新的对话。你的{{mainOffice}}中的 {{name}} 已停止；它的文件夹和文件保持原样。"
      },
      back: {
        title: "{{name}} 已回到你的{{mainOffice}}。",
        body: "它会在这里带着记忆开始新的对话。{{office}}中的 {{name}} 已停止。",
        titleHere: "{{name}} 已得到它的副本学到的内容。",
        hereKept: "它在复制记忆时被停止，现在已重新启动，对话也保留着。",
        hereNew: "它在复制记忆时被停止，现在已重新启动。它会在这里带着记忆开始新的对话。",
        hereFresh: "它会在这里带着记忆开始新的对话。",
        copy: {
          held: "你的{{office}}中的副本已停止。",
          runningAgain: "你的{{office}}中的副本又在运行了。两者不共享对话。",
          asItWas: "你的{{office}}中的副本已停止，和之前一样。"
        },
        notStarted: "{{name}} 没有在你的{{mainOffice}}中启动。带回来的内容都在这里。请在它所在的行按“启动”。",
        copyNotHeld: "无法通知你的{{office}}让 {{name}} 的副本保持停止。如果副本还在那里，那个办公室的计划任务可能会启动它。",
        copyNotRestarted: "你的{{office}}中的 {{name}} 副本在复制记忆时被停止，之后无法在那里重新启动。带回来的内容都在这里。请在那里它所在的行按“启动”。"
      },
      copy: {
        title: "第二个 {{name}} 正在你的{{office}}中运行。",
        body: "你的{{mainOffice}}中的 {{name}} 继续运行。两者不共享对话。"
      },
      copyBack: {
        title: "第二个 {{name}} 正在你的{{mainOffice}}中运行。",
        body: "你的{{office}}中的 {{name}} 继续运行。两者不共享对话。"
      },
      conflict: {
        head1: "有 1 个记忆文件在两边都被修改了",
        headN: "有 {{n}} 个记忆文件在两边都被修改了",
        line: "那里保留了你的{{office}}中的版本。这台电脑上的版本仍在这里：",
        lineBack: "保留了这台电脑上的版本。来自你的{{office}}的版本仍在那里："
      },
      notWritten: {
        head1: "有 1 个记忆文件没有移动",
        headN: "有 {{n}} 个记忆文件没有移动",
        line: "你的{{office}}无法写入它们，所以它们不在那里：",
        after: "再次移动 {{name}}，即可重新尝试这些文件。",
        lineBack: "它们无法写入这台电脑，所以这里保持原样："
      },
      gone: {
        head1: "文件夹中有 1 个文件没有移动",
        headN: "文件夹中有 {{n}} 个文件没有移动",
        line: "移动进行时，它们被删除了，或变成了无法发送的内容："
      },
      skills: {
        head: "{{name}} 的技能没有移动",
        line: "应用无法列出它自带的技能，因此无法判断哪些技能属于 {{name}} 自己，所以一个也没有移动。{{name}} 的记忆已移动。在这次移动之前等待你勾选的技能仍在等待。"
      }
    },
    row: {
      moving: "正在移动",
      moved: "已移到{{office}}",
      agentMoving: "{{name}} 正在移动，所以此操作没有执行。移动会继续。移动结束后请重试。",
      resultWaits: "{{name}} 的一次移动已结束。",
      showResult: "查看结果",
      copyThere: {
        stopped: "在你的{{office}}中留下了一个副本，已停止",
        running: "在你的{{office}}中留下了一个副本，正在运行",
        unknown: "在你的{{office}}中留下了一个副本。不知道它是否在运行。"
      },
      copyOf: "来自你的{{mainOffice}}的 {{name}} 副本。",
      skillsWait1: "来自你的{{office}}的 1 个技能正在等待你勾选。",
      skillsWaitN: "来自你的{{office}}的 {{n}} 个技能正在等待你勾选。",
      showSkills: "查看"
    },
    fail: {
      head: {
        clone: "无法克隆。",
        stop: "无法停止 {{name}}。",
        sync: "无法复制记忆。",
        start: "无法在那里启动 {{name}}。",
        startCopy: "无法在那里启动副本。",
        notReached: "无法连接你的{{office}}。",
        stopBack: "无法停止 {{name}}。",
        syncBack: "无法复制记忆。",
        startBack: "无法在这里启动 {{name}}。",
        startCopyBack: "无法在这里启动副本。",
        upload: "无法上传。",
        setup: "无法在那里设置 {{name}}。"
      },
      why: {
        "clone-denied": "{{host}} 不接受你的{{office}}为它保存的令牌。请检查该令牌是否仍然有效、能否访问这个仓库，或在 {{host}} 的 Git 仓库连接中输入新的令牌。然后重试。",
        "clone-not-found": "{{host}} 在这个地址找不到仓库。请检查地址，以及你的{{office}}为 {{host}} 保存的令牌是否有权查看这个仓库。",
        "clone-no-credential": "{{host}} 要求登录，但你的{{office}}没有为它保存任何凭据。请在那个办公室中为 {{host}} 添加一个 Git 仓库连接，然后重试。",
        "clone-two-credentials": "你的{{office}}中有两个 {{host}} 的 Git 仓库连接，所以两个都不会被使用。请删除其中一个，然后重试。应用无法再次显示已删除的令牌。",
        "clone-not-https": "这个仓库的地址不是 https 地址，而你的{{office}}只通过 https 克隆。请把 {{folder}} 的 git 远程仓库改为它的 https 地址，然后重试。",
        "clone-no-space": "你的{{office}}中没有足够的空间存放这个仓库。",
        "clone-not-reached": "从你的{{office}}无法连接 {{host}}。没有克隆任何内容。请重试。",
        "clone-failed": "克隆没有完成。“详情”中显示了 git 的回复。",
        "sync-refused": "{{name}} 的记忆、技能和设置没有被接收。",
        "sync-failed": "无法复制 {{name}} 的记忆、技能和设置。",
        "upload-failed": "文件夹无法完整发送，所以你的{{office}}中没有留下它的任何内容。",
        "setup-failed": "无法在你的{{office}}中设置 {{name}} 的记忆。没有克隆任何内容。",
        "clone-commit-gone": "{{name}} 所在的提交已不在远程仓库上。没有克隆任何内容。请用你自己的 git 从 {{folder}} 推送分支 {{branch}}，然后重试。",
        "clone-other-project": "你的{{office}}中 {{name}} 的文件夹存放着另一个项目，所以没有克隆任何内容到其中，其中的内容也没有被更改。"
      },
      where: {
        neverStopped: "{{name}} 没有被移动。它从未停止，仍在你的{{mainOffice}}中工作，对话也保留着。",
        startedAgain: "{{name}} 没有被移动。它曾被停止，现已在你的{{mainOffice}}中重新启动，对话也保留着。",
        startedAgainNew: "{{name}} 没有被移动。它曾被停止，现已在你的{{mainOffice}}中重新启动。它会在这里带着记忆开始新的对话。",
        notStarted: "{{name}} 没有被移动。它曾被停止，且无法在你的{{mainOffice}}中重新启动。请在那里它所在的行按“启动”。",
        copy: "没有第二个副本在运行。{{name}} 仍在你的{{mainOffice}}中工作，对话也保留着。",
        neverStoppedBack: "{{name}} 没有被移动。它从未停止，仍在你的{{office}}中工作，对话也保留着。",
        startedAgainBack: "{{name}} 没有被移动。它曾被停止，现已在你的{{office}}中重新启动，对话也保留着。",
        startedAgainNewBack: "{{name}} 没有被移动。它曾被停止，现已在你的{{office}}中重新启动。它会在那里带着记忆开始新的对话。",
        notStartedBack: "{{name}} 没有被移动。它曾被停止，且无法在你的{{office}}中重新启动。请在那里它所在的行按“启动”。",
        copyBack: "没有第二个副本在运行。{{name}} 仍在你的{{office}}中工作，对话也保留着。",
        copyArrived: "{{name}} 没有被移动。它又在你的{{mainOffice}}中工作了，对话也保留着。你的{{office}}中有一个 {{name}} 副本，已停止。启动那个副本会产生第二个 {{name}}，它不共享这段对话。",
        copyArrivedNew: "{{name}} 没有被移动。它已在你的{{mainOffice}}中重新启动，带着记忆开始了新的对话。你的{{office}}中有一个 {{name}} 副本，已停止。启动那个副本会产生第二个 {{name}}；两者不共享对话。",
        copyArrivedNotStarted: "{{name}} 没有被移动。它曾被停止，且无法在你的{{mainOffice}}中重新启动。请在那里它所在的行按“启动”。你的{{office}}中有一个 {{name}} 副本，已停止。启动那个副本会产生第二个 {{name}}；两者不共享对话。",
        startedAgainPlain: "{{name}} 没有被移动。它的副本曾被停止，现已在你的{{office}}中重新启动。",
        stayedStopped: "{{name}} 没有被移动。它在你的{{office}}中的副本在此之前就已停止，现在仍是停止状态。"
      },
      projectLeftThere: "这次移动带到你的{{office}}的项目文件夹仍在那里。",
      clearOwed: "这次移动的部分内容仍在你的{{office}}中。它无法启动，下次连接到你的{{office}}时会被删除。",
      here: {
        neverStopped: "你的{{mainOffice}}中的 {{name}} 从未停止，仍在工作，对话也保留着。",
        startedAgain: "你的{{mainOffice}}中的 {{name}} 曾被停止，现已重新启动，对话也保留着。",
        startedAgainNew: "你的{{mainOffice}}中的 {{name}} 曾被停止，现已重新启动。它会在这里带着记忆开始新的对话。",
        notStarted: "你的{{mainOffice}}中的 {{name}} 曾被停止，且无法重新启动。请在它所在的行按“启动”。"
      }
    },
    check: {
      "not-valid": {
        head: "无法检查",
        line: "问题出在应用上，而不是你做了什么。没有移动任何内容。"
      },
      "no-agent": {
        head: "{{name}} 已不在那里",
        line: "它在此窗口打开期间被删除了，所以没有可移动的内容。"
      },
      "no-office": {
        head: "你的{{office}}已不在那里",
        line: "它在此窗口打开期间被删除了，所以无法向那里移动任何内容。"
      },
      orchestrator: {
        head: "{{name}} 是这个办公室的协调者，永远不会被移动。每个办公室都有自己的协调者。"
      },
      assistant: {
        head: "{{name}} 是助手，永远不会被移动。"
      },
      moving: {
        head: "{{name}} 已经在移动中",
        line: "{{name}} 的一次移动正在进行。请等它结束，然后重新检查。"
      },
      "no-folder": {
        head: "{{folder}} 不在那里",
        line: "在这台电脑上找不到 {{name}} 的项目文件夹，所以没有可发送的内容。请把文件夹放回原处，然后重新检查。"
      },
      "folder-unreadable": {
        head: "{{folder}} 中有一个文件夹无法读取",
        line: "{{folder}} 中有一个文件夹无法读取，所以应用不知道会发送哪些内容。没有发送任何内容。请给自己读取它的权限，或把它移出 {{folder}}，然后重新检查。"
      },
      "remote-not-https": {
        head: "项目暂时无法在那里克隆",
        line: "{{folder}} 的 git 远程仓库是 SSH 地址 {{remote}}。你的{{office}}只通过 https 克隆。请把远程仓库改为该仓库的 https 地址，然后重新检查。"
      },
      "no-branch": {
        head: "{{folder}} 不在任何分支上",
        line: "项目停在一个提交上，而不是分支上。请把 {{folder}} 切换到一个分支，然后重新检查。"
      },
      "branch-not-pushed": {
        head: "分支 {{branch}} 不在远程仓库上",
        line: "它从未被推送，所以你的{{office}}无法克隆它。请提交尚未提交的内容，推送该分支，然后重新检查。",
        notCommitted: "未提交："
      },
      "office-asleep": {
        head: "你的{{office}}正在休眠，所以无法检查任何内容。",
        line: "唤醒它。它醒来后会重新检查这次移动。"
      },
      "office-not-reached": {
        head: "无法连接你的{{office}}，所以无法检查任何内容。"
      },
      "office-refused": {
        head: "你的{{office}}有回应，但无法说明它存放了什么，所以无法检查任何内容。",
        line: "重新检查。"
      },
      "office-too-old": {
        head: "你的{{office}}比这个应用旧",
        line: "你的{{office}}运行的版本比这个应用旧，所以暂时不会把 {{name}} 移到那里。{{name}} 继续在你的{{mainOffice}}中工作。",
        lineBack: "你的{{office}}运行的版本比这个应用旧，所以暂时不会带回任何内容。没有更改任何内容。"
      },
      "id-taken": {
        head: "你的{{office}}中已有一个使用这个 ID 的智能体",
        line: "你的{{office}}中有一个使用 {{name}} 的 ID（{{id}}）的智能体，它不是从你的{{mainOffice}}移过去的。应用不会用 {{name}} 替换它。{{name}} 继续在你的{{mainOffice}}中工作。"
      },
      removing: {
        head: "那里的副本仍在删除中",
        line: "你的{{office}}中 {{name}} 副本的删除已开始，但还没有结束。请重新检查。"
      },
      "running-there": {
        head: "{{name}} 现在正在那里运行",
        line: "你的{{office}}中有一个使用 {{name}} 的 ID 的智能体正在运行。请在那里停止它，然后重新检查。"
      },
      "other-project": {
        head: "那里的副本存放着另一个项目",
        line: "你的{{office}}中 {{name}} 副本的文件夹不是 {{folder}} 中的项目，所以这次移动不会使用它，也不会覆盖它。请在你的{{office}}中删除那个副本，然后重新检查。"
      },
      "no-room": {
        head: "那里没有空间",
        memory: "你的{{office}}内存不足。请停止或移除那里的一个智能体，然后重新检查。",
        cpu: "你的{{office}}的 CPU 几乎已用满。请停止或移除那里的一个智能体，然后重新检查，或稍后再检查。",
        disk: "你的{{office}}的磁盘快满了。请删除那里的文件，然后重新检查。"
      },
      engine: {
        head: "{{engine}} 在那里尚未登录",
        line: "请在你的{{office}}中登录一次。它不使用这台电脑上的登录。",
        signIn: "登录 {{engine}}"
      },
      "engine-unknown": {
        head: "你的{{office}}中没有 {{engine}}",
        line: "{{name}} 运行在 {{engine}} 上，而你的{{office}}中没有它。{{name}} 继续在你的{{mainOffice}}中工作。"
      },
      "copy-needs-stop": {
        head: "为此必须先在这里停止 {{name}}",
        line: "{{folder}} 没有 git 远程仓库，所以会上传这个文件夹。如果在 {{name}} 正在提交时发送仓库，送达的仓库可能会损坏。请勾选“在你的{{mainOffice}}中停止 {{name}}”，或先在这里停止 {{name}}。然后重新检查。"
      },
      "upload-too-large": {
        head: "{{folder}} 太大，无法上传"
      },
      "upload-too-many": {
        head: "{{folder}} 的文件太多，无法上传"
      },
      upload: {
        line: "它有 {{count}} 个文件，共 {{size}}。上限是 1 GB 和 50,000 个文件。没有发送任何内容。",
        lineNoCount: "上限是 1 GB 和 50,000 个文件。没有发送任何内容。",
        heaviest: "其中最大的文件夹：",
        heavy: "{{name}}，{{size}}",
        after: "请把其中一个移出 {{folder}}，或把它变成带有 https 远程仓库的 git 仓库。然后重新检查。"
      },
      branchNew: {
        head: "分支 {{branch}} 尚未在远程仓库上",
        line: "你的{{office}}会克隆 {{remoteBranch}}，并在那里基于它创建 {{branch}}。{{branch}} 没有自己的提交，所以不会落下任何提交。"
      },
      copyThere: {
        head: "{{name}} 在你的{{office}}中已有一个副本。",
        line: "这次移动会使用那个副本，并更新它的记忆。不会重新克隆：那里的项目文件夹保持原样，{{name}} 在那里拉取即可得到更新的工作。",
        lineFolder: "这次移动会使用那个副本，并更新它的记忆。不会重新上传：那里的项目文件夹保持上传时的样子。{{name}} 在那里做的更改不会回到这个文件夹，这里更新的工作也不会到那里。"
      },
      "setting-up": {
        head: "{{name}} 仍在设置中",
        line: "{{name}} 的一项安装或登录正在这台电脑上等待。请在这里完成它，然后重新检查。"
      },
      "no-copy-there": {
        head: "你的{{office}}中没有可带回的 {{name}} 副本",
        line: "副本已在那里被删除，或从未送达。这里没有更改任何内容。"
      }
    },
    checking: {
      head: "移动前正在检查",
      out: "正在读取这台电脑上的 {{folder}}，并询问你的{{office}}里已经有什么，以及 {{engine}} 是否已在那里登录。最多可能需要一分钟。",
      back: "正在询问你的{{office}}中 {{name}} 的副本，并读取这台电脑上的 {{folder}}。最多可能需要一分钟。"
    },
    upload: {
      what: {
        head: "{{folder}} 不是 git 仓库",
        line: "这个文件夹会改为上传到你的{{office}}中。{{name}} 在那里做的更改不会回到这个文件夹。工作只能通过 git 带回来。"
      },
      noRemote: {
        head: "{{folder}} 没有 git 远程仓库",
        line: "这个文件夹会连同它的 git 历史改为上传到你的{{office}}中。{{name}} 在那里做的更改不会回到这个文件夹。要让工作带回来，请在移动前添加一个 https 地址的远程仓库并推送。"
      },
      label: "要上传的文件夹",
      hiveCopy: "云端会得到这个文件夹中办公室笔记和记忆的一份副本。移动之后它不会再更新。",
      size: "{{count}} 个文件，共 {{size}}。",
      down: "整个上传期间 {{name}} 会停止，这段时间不工作。大文件夹需要几分钟。上传期间可以取消：{{name}} 会在这里重新启动。",
      warn: {
        title: "文件夹中的所有内容都会被发送，包括 .env 这样的隐藏文件。",
        body: "这些文件中的密钥会出现在你的{{office}}中。"
      },
      leftOut: {
        head1: "有 1 个文件未包含",
        headN: "有 {{n}} 个文件未包含",
        overCap: "超过 50 MB",
        closedName: "这个名称的文件永远不会被发送",
        after: "空文件夹和链接不会被发送。可作为程序运行的文件送达时没有该权限。",
        link: "链接",
        notAFile: "不是普通文件",
        badName: "名称无法发送",
        tooLong: "名称或路径太长",
        badCharacter: "名称中有无法发送的字符",
        linkedWorktree: "另一个项目的 git 工作树，不是这个文件夹自己的工作",
        palaceCopy: "这台电脑记忆库的旧副本或锁文件",
        icloudOnly: "只在 iCloud 中，不在这台 Mac 上"
      }
    },
    limits: {
      lfs: {
        head: "用 Git LFS 保存的大文件",
        line: "它们送达时是很小的指针文件，而不是文件本身。"
      },
      gitSettings: {
        head: "这台电脑上的 Git 设置",
        line: "只在这里的 git 设置中配置的代理或证书，不会在你的{{office}}中使用。"
      }
    },
    cancelled: {
      line: "移动已取消。{{name}} 从未停止，仍在你的{{mainOffice}}中工作。",
      head: "移动已取消。",
      startedAgain: "{{name}} 已在你的{{mainOffice}}中重新启动，对话也保留着。",
      startedAgainNew: "{{name}} 已在你的{{mainOffice}}中重新启动。它会在这里带着记忆开始新的对话。",
      notStarted: "{{name}} 曾被停止，且无法在你的{{mainOffice}}中重新启动。请在那里它所在的行按“启动”。",
      office: {
        cleared: "你的{{office}}中没有留下这次移动的任何内容。",
        owed: "无法连接你的{{office}}，所以已发送的内容暂时仍在那里。它无法启动，下次连接到你的{{office}}时会被删除。",
        copyStays: "已在你的{{office}}中的 {{name}} 副本保持原样留在那里，它的记忆已更新。"
      }
    },
    menu: {
      runIn: "在其他办公室运行",
      setUp: "设置",
      head: "在以下办公室运行 {{name}}",
      bringBack: "带回来"
    },
    cancelling: "正在取消。等待你的{{office}}中的克隆结束。",
    cutOff: {
      head: "Munder Difflin 关闭时，{{name}} 的一次移动被中断了。",
      nothing: "你的{{office}}中没有留下它的任何内容。",
      copy: "你的{{office}}中留下了一个 {{name}} 副本。",
      notReached: "尚未连接到你的{{office}}，所以不知道这次移动在那里还留下了什么。",
      ok: "好"
    },
    back: {
      here: {
        runs: "{{name}} 正在你的{{mainOffice}}中运行。它会在复制记忆时在这里停止，然后重新启动，对话也保留着。",
        runsCustom: "{{name}} 正在你的{{mainOffice}}中运行。它会在复制记忆时在这里停止，然后重新启动，并开始新的对话。",
        stopped: "复制记忆后 {{name}} 会在你的{{mainOffice}}中启动，并开始新的对话。"
      },
      there: {
        ticked: "副本留在你的{{office}}中，保持停止。那个办公室的计划任务不会启动它。",
        notTicked: "复制记忆后副本会继续在你的{{office}}中运行。这样会有两个 {{name}} 在运行，一个在这里，一个在那里，两者不共享对话。",
        notTickedStopped: "你的{{office}}中的副本已停止，这次移动不会启动它。那个办公室的计划任务以后仍可能启动它。"
      },
      project: {
        folderHead: "项目文件夹留在你的{{office}}中。",
        folderLine: "它是上传过去的，所以 {{name}} 在那里做的更改不会回到 {{folder}}。"
      }
    },
    skills: {
      head1: "有 1 个技能带回来了",
      headN: "有 {{n}} 个技能带回来了",
      line: "在你勾选之前，{{name}} 不会在这里使用它们。你没有勾选的已更改技能，会保持 {{name}} 在这里原来的样子。",
      rowNew: "{{skill}} · 新增",
      rowChanged: "{{skill}} · 已更改",
      take: "使用已勾选的技能",
      taken: "{{name}} 现在在这里使用这些技能：",
      left1: "还有 1 个技能在等待。{{name}} 不会在这里使用它。",
      leftN: "还有 {{n}} 个技能在等待。{{name}} 不会在这里使用它们。",
      refused: {
        head1: "有 1 个技能没有被采用，仍在等待",
        headN: "有 {{n}} 个技能没有被采用，仍在等待",
        line: "{{name}} 在这里自己的技能保持原样。",
        "changed-here": "{{skill}}：带回来之后在这台电脑上被修改过，所以不会被覆盖",
        link: "{{skill}}：它在这里的位置要通过链接才能到达，而应用不会通过链接写入",
        "too-large": "{{skill}}：超过了应用单个文件可写入的大小",
        "write-failed": "{{skill}}：无法写入。请重试。"
      },
      noneTaken: "没有采用任何技能，全部仍在等待。请重试。",
      lineNew1: "在你勾选之前，{{name}} 不会在这里使用它。",
      lineChanged1: "在你勾选之前，{{name}} 不会在这里使用它。在此之前，它保持 {{name}} 在这里原来的样子。",
      title: "等待 {{name}} 采用的技能",
      waits1: "还有 1 个技能在等待",
      waitsN: "还有 {{n}} 个技能在等待"
    },
    remove: {
      menu: "删除这个副本",
      title: "删除 {{name}} 的这个副本？",
      button: "删除副本",
      buttonAgain: "再次删除",
      what: {
        both: "副本在你的{{office}}中的记忆和项目文件夹会被删除。",
        memoryOnly: "副本在你的{{office}}中的记忆会被删除。不会删除任何项目文件夹。",
        elsewhere: "这个副本工作所在的文件夹保持原样，也没有被查看。",
        neverArrived: "这个副本从未送达。只会删除它的移动带到你的{{office}}的内容。",
        halfRemoved: "这个副本的一次删除已开始但没有结束。它在你的{{office}}中剩下的内容会被删除。",
        notTouched: "你的{{mainOffice}}中的 {{name}} 不受影响。"
      },
      lost: {
        head: "未推送的工作会被删除。",
        headNoCheck: "无法检查是否有未推送的工作。",
        headAlso: "会随这个副本一起删除",
        onlyHere: "它只存在于这个副本中。",
        notRepo: "副本的项目文件夹不是带有远程仓库的 git 仓库，所以无法列出在那里更改过的内容。它会被全部删除。",
        notChecked: "无法检查副本的项目文件夹。其中从未推送过的工作会随它一起删除。",
        memory: "这个副本自上次移回以来学到的内容会随它一起删除。",
        mail1: "副本收件箱中有 1 条未读消息。",
        mailN: "副本收件箱中有 {{n}} 条未读消息。",
        mailUnknown: "副本收件箱中的未读消息（如果有的话）。无法统计数量。",
        files1: "副本文件夹中有 1 个不会随任何移动带走的文件，比如笔记或计划。",
        filesN: "副本文件夹中有 {{n}} 个不会随任何移动带走的文件，比如笔记和计划。",
        filesUnknown: "副本文件夹中不会随任何移动带走的文件（如果有的话），比如笔记和计划。无法统计数量。"
      },
      skills1: "从你的{{office}}带回来的 1 个技能仍在等待你勾选。它会被丢弃。",
      skillsN: "从你的{{office}}带回来的 {{n}} 个技能仍在等待你勾选。它们会被丢弃。",
      changed: "重新检查后发现情况有变。没有删除任何内容。请阅读后再删除副本。",
      wait: {
        asking: "正在检查会删除哪些内容",
        removing: "正在删除副本"
      },
      running: {
        head: "这个副本正在运行",
        line: "请先停止它，然后再删除。"
      },
      moving: {
        head: "这个副本正在移动中",
        line: "请在移动结束后删除它。"
      },
      notReached: {
        head: "无法连接你的{{office}}",
        line: "在连接上之前无法删除这个副本。没有删除任何内容。"
      },
      gone: {
        head: "这个副本已经不在了",
        line: "你的{{office}}中已没有 {{name}} 的副本。没有可删除的内容。"
      },
      faultAsk: {
        head: "无法检查"
      },
      faultPress: {
        head: "无法删除副本"
      },
      fault: {
        line: "问题不在于你做了什么。没有删除任何内容。",
        lineNotKnown: "问题不在于你做了什么。不知道它的内容是否有被删除的。"
      },
      busy: "这个副本现在正忙，所以没有被删除。没有删除任何内容。请稍后重试。",
      agentMoving: "{{name}} 正在移动，所以没有删除它的副本。移动会继续。移动结束后请重试。",
      notRemoved: {
        head: "副本没有被完全删除",
        list: "未删除：",
        after: "它无法启动。再次删除即可彻底删除它。"
      },
      left: {
        project: "它的项目文件夹",
        memory: "它的记忆",
        row: "它在你的{{office}}中的行",
        base: "你的{{office}}保存的它的记忆记录"
      },
      projectLeft: "副本已删除。你的{{office}}中仍有一个项目文件夹；它没有被删除。",
      noAnswer: {
        head: "你的{{office}}没有回应",
        line: "不知道副本是否已被删除。"
      }
    }
  },
  office: {
    main: "主办公室",
    sandbox: "沙盒办公室",
    editor: {
      ownerSwitched: {
        head: "这个编辑器显示的是你的{{office}}的文件。",
        body: "打开它的窗口现在显示另一个办公室。"
      },
      closeUnsaved: {
        head: "Not closed.",
        body: "这个窗口中的文件有未保存的更改。请先保存，再关闭它。",
        button: "不保存并关闭"
      }
    },
    screen: {
      mainOnly: {
        head: "这个页面属于你的{{mainOffice}}。",
        body: "它不在你的{{office}}的窗口中显示。你的{{office}}的智能体，包括它的协调者，都在这个窗口的智能体列表中。"
      }
    },
    classic: {
      greyed: "经典模式只在你的{{mainOffice}}中可用。请先切换到你的{{mainOffice}}。"
    },
    notYet: {
      hint: "办公室中暂不可用",
      sentence: "办公室中还不能使用。",
      add: {
        head: "暂时还不能在办公室中添加智能体。",
        body: "要把智能体带到这里，请切换到你的{{mainOffice}}，在那里的智能体上使用“在其他办公室运行”。",
        button: "切换到{{mainOffice}}"
      }
    },
    agentMenu: {
      tools: "Tools (MCP)",
      role: "更改角色",
      engine: "更改引擎或模型",
      connections: "Connections",
      remove: "Remove"
    },
    action: {
      notRunning: {
        head: "你的{{office}}没有运行。",
        body: "没有任何改变。请启动办公室，然后重试。"
      },
      asleep: {
        head: "你的{{office}}正在休眠。",
        body: "没有任何改变。请唤醒办公室，然后重试。"
      },
      notReached: {
        head: "无法连接到你的{{office}}。",
        body: "没有任何改变。请稍后重试。",
        ended: "没有任何改变。"
      },
      refused: {
        head: "Not done.",
        body: "你的{{office}}没有执行此操作，也没有更改任何内容。请重试。"
      },
      failed: {
        head: "你的{{office}}无法完成这项操作。"
      },
      noAnswer: {
        head: "你的{{office}}没有回应。",
        body: "不知道这项操作是否已完成。请再次打开 {{name}} 的菜单查看。",
        rename: "不知道名称是否已更改。智能体那一行显示它现在的名称。"
      }
    }
  },
  licence: {
    paymentFailed: {
      title: "你的 Pro 许可有一笔付款未成功。"
    },
    awaitingCard: {
      title: "你的 Pro 许可正在等待付款卡。"
    },
    unchecked: {
      title: "Munder Difflin 已有 14 天无法核验你的 Pro 许可。",
      note: "只要这台电脑在线，它每 15 分钟会再核验一次。",
      checkAgain: "再次核验"
    },
    confirmed: {
      title: "你的 Pro 许可已确认。",
      body: "你可以切换回 PRO。"
    },
    gone: {
      title: "这台电脑上已没有你的 Pro 许可密钥。",
      note: "该密钥已被替换，或已移到另一台电脑，或已从这台电脑上释放。"
    },
    ended: {
      title: "你的 Pro 许可已结束。",
      body: "Munder Difflin 现在处于 Classic 模式。",
      cloudExport: "在此之前，你可以在设置中下载它的最后一份导出。",
      openSettings: "打开设置",
      cloudStopped: "你的云端办公室已于 {{stopped}} 停止。其中的所有内容会保留到 {{deleted}}，之后删除，除非在此之前续订 Pro。",
      cloudOfficeStopped: "已于 {{stopped}} 停止。如果不重新添加 Cloud Office，将于 {{deleted}} 删除。",
      cloudDeleted: "你的云端办公室及其中的所有内容已于 {{deleted}} 删除。"
    }
  },
  cloud: {
    held: {
      chip: "{{count}} 条等待中",
      text: "等待中：{{name}} 的输入框里有文字。输入框清空后会输入这条消息。",
      textHead: "等待中：{{name}} 的输入框里有“{{head}}”。输入框清空后会输入这条消息。",
      unread: "等待中：办公室看不到 {{name}} 的输入框是否为空。会在那里发出下一条消息后输入这条消息。",
      unknown: "等待中：办公室还不知道 {{name}} 在做什么。会在它的下一步之后输入这条消息。",
      paused: "等待中：发给 {{name}} 的投递已关闭。",
      question: "等待中：{{name}} 的屏幕上有一个未回答的问题。回答后会输入这条消息。",
      menu: "等待中：{{name}} 的屏幕上打开了一个菜单。菜单关闭后会输入这条消息。",
      codexScreen: "等待中：{{name}} 的屏幕显示的是 Codex 面板，而不是输入框。输入框恢复后会输入这条消息。",
      moment: "稍等片刻：这条消息很快会输入给 {{name}}。",
      working: "等待中：{{name}} 正在工作。这一轮结束后会输入这条消息。",
      unconfirmed: "尚未确认：办公室还没有告知正在为 {{name}} 保留这条消息。它会一直留在这里，直到被输入。",
      notTaken: "未确认：这条消息已输入给 {{name}}，但没有迹象表明它已接收。不会自动重新输入，点“仍然发送”会再输入一次。",
      now: {
        title: "现在就把这条消息输入给 {{name}}，不管它在等什么。输入框里别人留下的文字会先放进你的消息框。",
        done: "这条消息现在输入给 {{name}}。",
        doneKept: "已清空 {{name}} 的输入框，其中的文字在你的消息框里。这条消息现在输入给 {{name}}。",
        waitsKept: "已清空 {{name}} 的输入框，其中的文字在你的消息框里，但这条消息仍在等待。下面一行说明原因。",
        typed: "这条消息已输入给 {{name}}。",
        gone: "{{name}} 没有在运行，这条消息会等它下次启动。",
        busy: "你的云端办公室正在给 {{name}} 输入内容。请稍后再试。",
        unread: "你的云端办公室看不到 {{name}} 的输入框，因此没有输入任何内容。这条消息仍在等待。",
        not: "这条消息没有输入，仍在等待 {{name}}。",
        old: "你的云端办公室运行的是旧版本，暂时无法立即发送单条消息。这条消息仍在等待 {{name}}。",
        oldTitle: "你的云端办公室运行的是旧版本，暂时无法这样做。"
      },
      edit: {
        title: "把这条消息取回到你的消息框里修改，然后重新发送。重新发送之前 {{name}} 不会收到。",
        done: "已取回。文字在你的消息框里，修改后重新发送。重新发送之前 {{name}} 不会收到。",
        old: "你的云端办公室运行的是旧版本，暂时无法取回消息。这条消息仍在等待 {{name}}。",
        oldTitle: "你的云端办公室运行的是旧版本，暂时无法取回消息。"
      },
      cancel: {
        title: "取消这条消息。{{name}} 不会收到它。",
        done: "已取消。{{name}} 不会收到这条消息。",
        gone: "这条消息已不再等待 {{name}}。",
        typed: "这条消息已输入给 {{name}}，因此无法取消。",
        busy: "这条消息正在输入给 {{name}}，因此没有取消。",
        not: "你的云端办公室没有取消这条消息，它仍在等待 {{name}}。",
        old: "你的云端办公室运行的是旧版本，暂时无法取消消息。这条消息仍在等待 {{name}}。",
        oldTitle: "你的云端办公室运行的是旧版本，暂时无法取消消息。",
        local: "已从此列表移除。它在你的云端办公室回应之前已发出，因此仍可能送达 {{name}}。"
      },
      anyway: {
        button: "仍然发送",
        workingTitle: "现在就把这条消息输入给 {{name}}，不等它完成工作",
        againTitle: "再向 {{name}} 输入一次这条消息。请先查看它的终端：可能已经送达。",
        againDone: "这条消息现在再次输入给 {{name}}。",
        workingDone: "这条消息现在输入给 {{name}}，它仍在工作。",
        workingWaits: "这条消息仍在等待 {{name}}。下面一行说明原因。",
        busy: "正在清空输入框…",
        title: "清空 {{name}} 的输入框，把其中的文字放进你的消息框，然后发送这条消息",
        done: "已清空 {{name}} 的输入框。其中的文字在你的消息框里，接下来会输入这条消息。",
        doneWaits: "已清空 {{name}} 的输入框，但之后又有人在里面输入，这条消息继续等待。其中的文字在你的消息框里。",
        doneEmpty: "{{name}} 的输入框现在是空的，接下来会输入这条消息。",
        still: "{{name}} 的输入框里仍有文字，这条消息继续等待。",
        stillKept: "{{name}} 的输入框里仍有文字，这条消息继续等待。其中的文字在你的消息框里。",
        gone: "{{name}} 的终端没有在运行，没有清空任何内容。",
        goneKept: "清空输入框时 {{name}} 的终端停止了。其中的文字在你的消息框里。",
        not: "{{name}} 的输入框没有清空，这条消息继续等待。",
        notKept: "{{name}} 的输入框没有清空，这条消息继续等待。其中的文字在你的消息框里。"
      }
    },
    agent: {
      read: {
        inbox: "正在从你的{{office}}读取 {{name}} 的收件箱",
        tasks: "正在从你的{{office}}读取 {{name}} 的任务",
        temps: "正在从你的 {{office}} 读取临时工",
        history: "正在从你的{{office}}读取 {{name}} 的历史",
        details: "正在从你的{{office}}读取 {{name}} 的详情"
      },
      stale: {
        word: "之前读取的。",
        inbox: "刚才无法读取 {{name}} 的收件箱。这个列表来自 {{time}}。",
        tasks: "刚才无法读取 {{name}} 的任务。这个列表来自 {{time}}。",
        temps: "暂时无法读取临时工。此列表来自 {{time}}。",
        history: "刚才无法读取 {{name}} 的历史。这是 {{time}} 的内容。",
        details: "刚才无法读取 {{name}} 的详情。这些来自 {{time}}。在你的{{office}}回应之前，这里的内容都不能更改。"
      },
      none: {
        inbox: "无法从你的{{office}}读取 {{name}} 的收件箱。",
        tasks: "无法从你的{{office}}读取 {{name}} 的任务。",
        temps: "无法从你的 {{office}} 读取临时工。",
        history: "无法从你的{{office}}读取 {{name}} 的历史。",
        details: "无法从你的{{office}}读取 {{name}} 的详情。"
      },
      readAgain: "重新读取",
      readOnly: "在你的{{office}}回应之前只读。",
      ideOff: "你的{{office}}中的文件不能在 IDE 中打开。",
      box: {
        paused: "连接恢复前暂停输入",
        offline: "这台电脑已离线",
        hint: "会送到它在你的{{office}}中的收件箱",
        delivering: "正在送达",
        delivered: "已送达你的{{office}}中 {{name}} 的收件箱。",
        notDelivered: {
          word: "未送达。",
          unreachable: "无法联系你的{{office}}。你的消息还在输入框里。",
          refused: "你的{{office}}没有接收这条消息。你的消息还在输入框里。"
        },
        unconfirmed: {
          word: "未确认送达。",
          text: "你的{{office}}没有及时回应。消息可能已经送达，请不要再次发送：在被输入之前，它会一直显示在上方的列表中。"
        },
        notSteered: {
          word: "未引导。",
          text: "你的{{office}}没有接收。你的消息还在输入框里。"
        },
        why: {
          starting: "你的{{office}}正在启动。启动后再发送。",
          link: "未连接到你的{{office}}。智能体列表中它的标题会说明原因。",
          signIn: "请先在你的{{office}}中登录 {{engine}}。",
          agentStopped: "{{name}} 已停止。请在智能体列表中启动它。",
          agentStarting: "{{name}} 正在启动。启动后再发送。"
        }
      },
      tooOld: "你的 {{office}} 需要更新才能使用此功能。",
      notRunning: "{{name}} 未在运行。",
      compactHeld: "{{name}} 正忙，未进行压缩。请在它空闲时重试。",
      compactFailed: "无法压缩 {{name}}。请重试。"
    },
    teamInactive: "你的团队当前未激活，因此无法使用团队的 Cloud Office。请联系团队管理员。",
    none: {
      line: "你还没有云端办公室。"
    },
    open: {
      button: "打开云端办公室",
      short: "打开",
      line: "你的云端办公室正在运行。打开它即可查看你的智能体。",
      failed: {
        noDevice: "你的账户目前不接受来自这台电脑的请求。请先确认这台电脑，然后重试。",
        noAccess: "此账户目前没有云端办公室。",
        other: "无法打开你的云端办公室。请稍后重试。"
      }
    },
    "export": {
      head: "{{day}} 的导出",
      what: "约 {{size}}。你办公室的智能体和它们的记忆以及项目，在一个 .tar 文件中。",
      left: "其中不含登录信息和已保存的密钥。办公室和这份导出将于 {{deleted}} 删除。",
      download: "下载",
      fileName: "云端办公室 {{day}}.tar",
      progress: "{{done}}，共约 {{size}}",
      saved: "已保存到 {{folder}}，文件名为 {{file}}。",
      savedChip: "已保存",
      failed: {
        word: "无法下载这份导出。",
        noAnswer: "我们的服务器没有回应。没有保存任何内容。",
        stopped: "下载在结束前停止了。已保存的部分已被删除。"
      },
      altered: {
        word: "这份导出没有通过检查。",
        text: "收到的内容与 {{day}} 保存的不一致，所以没有保留这个文件。",
        ifSame: "如果仍然一样，请写信到 support@harnessmd.com 联系我们。"
      },
      space: {
        word: "空间不足。",
        darwin: "这台 Mac 需要约 {{size}} 可用空间来保存它。",
        other: "这台电脑需要约 {{size}} 可用空间来保存它。"
      },
      none: {
        head: "没有可下载的导出。",
        text: "你的云端办公室在停止前没有完成任何导出。"
      },
      writeToUs: "请写信到 support@harnessmd.com 联系我们。"
    },
    settings: {
      licenceStopped: "已于 {{stopped}} 停止。除非续订 Pro，将于 {{deleted}} 删除。",
      officeStopped: "已于 {{stopped}} 停止。如果不重新添加 Cloud Office，将于 {{deleted}} 删除。",
      licenceDeleted: "已于 {{deleted}} 删除。",
      chip: {
        stopped: "已停止",
        deleted: "已删除"
      }
    },
    size: {
      title: "大小",
      intro: "你的云端办公室所用机器的大小。它永久运行。",
      cpu: "CPU",
      memory: "内存",
      disk: "磁盘",
      cpuValue_one: "1 个 vCPU",
      cpuValue_other: "{{count}} 个 vCPU",
      gb: "{{count}} GB",
      diskNote: "磁盘只能扩大，不能缩小。",
      smaller: "比现在小",
      cost: "按 Fly 的价格，每月约 {{cost}}",
      costWhy: "根据 Fly 公布的价格估算，读取于 {{date}}。",
      fits: "智能体数量没有固定上限：规格越大，能运行的越多。",
      now: "当前：{{cpu}}，{{memory}} 内存，{{disk}} 磁盘。",
      button: "调整大小",
      confirm: {
        title: "调整你的云端办公室大小？",
        fromTo: "从 {{from}} 调整为 {{to}}。",
        restartTitle: "它会重启。",
        restart: "更改 CPU 或内存时，你的云端办公室会重启。这需要几秒钟；它启动后，其中的智能体会回来。",
        growRestartTitle: "可能会重启。",
        growRestart: "Fly 有时会重启你的云端办公室来扩大磁盘。这需要几秒钟；它启动后，智能体会回来。",
        growTitle: "磁盘只能扩大。",
        grow: "此后，磁盘不能再缩小到 {{disk}} 以下。"
      },
      busy: "你的云端办公室正在重启，几秒钟后恢复。",
      busyDisk: "你的云端办公室的磁盘正在扩大。它可能会重启几秒钟。",
      chip: "正在调整大小",
      doneTitle: "已调整大小。",
      done: "你的云端办公室现在有 {{cpu}}、{{memory}} 内存和 {{disk}} 磁盘。",
      refused: {
        title: "未调整大小。",
        busy: "你的云端办公室正忙于另一项更改，保持原样。请一分钟后重试。",
        tooSmall: "磁盘不能缩小到比现在的 {{disk}} 更小。保持原样。",
        off: "调整大小功能已关闭。你的云端办公室保持原样。",
        fly: "Fly 拒绝了这项更改。你的云端办公室保持原样。请重试。",
        failedTitle: "调整大小未完成。",
        failed: "调整大小没有完成，或者应用无法得知它的结果。你的云端办公室可能保持原样，也可能只有磁盘变大了。请查看“当前”旁边的大小，然后重试。"
      },
      costList: "每月 {{cost}}",
      nowUnread: "暂时无法读取大小。",
      notOffered: "无法在这里更改你的云端办公室的大小。",
      notRead: "暂时无法读取可选的大小。你的云端办公室保持原样。"
    },
    enable: {
      title: "云端办公室",
      menu: "查看云端办公室",
      fact: {
        what: "你自己在云端的电脑，有它自己的协调者。这台笔记本合上时，那里的智能体仍会继续工作。",
        limit: "机器能容纳多少智能体就运行多少，包括它的协调者。当 CPU、内存或磁盘快满时，新的智能体要等到有空间才能启动：停止或移除一个智能体，或删除那里的文件。",
        sleep: "它始终运行，昼夜不停。",
        samePrice: "无论它工作多少，价格都不变。",
        plan: "智能体使用你自己的 Claude 或 ChatGPT 套餐。你只需在云端办公室上登录一次。",
        data: "你在那里的代码和笔记属于你。",
        dataCopy: "每天都会保存一份副本，你可以随时下载。"
      },
      price: "为期 {{days}} 天，在 Pro 之外加购",
      once: "一次性付款，不会自动续费。",
      free: "云端办公室包含在 Max 套餐中，Max 含 Pro。",
      notOpen: "云端办公室尚未向所有 Pro 账户开放。我们逐个账户开通。",
      addOnNeeded: "云端办公室包含在 Max 套餐中，Max 含 Pro。在我们的网站上购买 Max，然后在这里完成设置。",
      button: {
        addOn: "获取 Max",
        notNow: "暂不",
        seePro: "查看 Pro",
        tryAgain: "重试",
        close: "关闭",
        create: "创建我的云端办公室",
        hide: "隐藏",
        later: "稍后",
        signIn: "下一步：登录",
        tryNow: "立即重试",
        settingUp: "设置中",
        connect: "连接这台电脑"
      },
      paid: {
        word: "谢谢。",
        text: "正在设置你的云端办公室。先做一个选择。"
      },
      starting: {
        word: "设置中。",
        text: "正在设置你的云端办公室。大约需要一分钟。你可以关闭此窗口。"
      },
      slow: {
        word: "比平时用时更长。",
        text: "通常大约需要一分钟。我们仍在尝试。你可以继续等待、关闭此窗口或重试。"
      },
      retrying: {
        word: "这次没有成功。",
        text: "设置请求失败。我们每 30 秒重试一次。你可以继续等待、关闭此窗口或立即重试。"
      },
      stillStarting: {
        word: "仍在启动。",
        reserve: "预留你的电脑比平时用时更长。我们每 30 秒自动重试一次，就绪后会在这里告诉你。",
        start: "你的电脑已预留，但启动比平时用时更长。我们每 30 秒自动重试一次，就绪后会在这里告诉你。"
      },
      engine: {
        label: "选择它的协调者在什么上运行",
        hint: "协调者负责运行云端办公室，使用你在那里登录的套餐。",
        once: "此项只设置一次。在创建云端办公室之前，你都可以更改。",
        choose: "选择",
        chosen: "已选择",
        footNone: "请先选择一个引擎。"
      },
      step: {
        reserve: "预留你的电脑",
        start: "启动它",
        michael: "启动它的协调者"
      },
      create: {
        foot: "大约一分钟。你可以关闭此窗口。"
      },
      ready: {
        word: "你的云端办公室已就绪。",
        text: "它的协调者已在那里。下一步，在上面登录 {{engine}}，你的智能体才能开始工作。"
      },
      notCreated: {
        word: "尚未创建。",
        text: "我们暂时无法为你预留电脑。我们会继续尝试，就绪后会在这里告诉你。",
        textTerm: "我们暂时无法为你预留电脑。我们会继续尝试，就绪后会在这里告诉你。你的 {{days}} 天从就绪时开始计算。",
        textStart: "你的电脑已预留，但没有按时启动。点击“立即重试”，就绪后我们会在这里告诉你。",
        textStartTerm: "你的电脑已预留，但没有按时启动。点击“立即重试”，就绪后我们会在这里告诉你。 你的 {{days}} 天从就绪时开始计算。"
      },
      offline: {
        word: "离线。",
        text: "这台电脑已离线。恢复联网后再添加云端办公室。"
      },
      chip: {
        settingUp: "设置中"
      },
      settingUpLine: "正在首次启动你的云端办公室，大约一分钟。",
      problem: {
        failed: {
          word: "尚未创建。",
          text: "我们这边出了问题，需要我们的人来修复。请稍后再回来查看。"
        },
        noDevice: {
          word: "请先连接这台电脑。",
          text: "你的账户目前不接受来自这台电脑的请求，因此无法从这台电脑设置云端办公室。请在“设置”的“连接”中连接它。"
        },
        removed: {
          word: "已移除。",
          text: "这个云端办公室已被移除，不再运行。"
        },
        stopped: {
          word: "已停止。"
        },
        rate_limited: {
          word: "尝试次数过多。",
          text: "请稍等片刻，然后重试。"
        },
        server_error: {
          word: "尚未创建。",
          text: "我们的服务器出了问题。请稍后重试。"
        },
        invalid_body: {
          word: "未创建。",
          text: "我们的服务器没有接受这次设置，重试也会得到相同的结果。很可能它还不支持你选择的引擎。请选择其他引擎，或等待更新。"
        },
        upstream_unavailable: {
          word: "尚未开启。",
          text: "云端办公室目前尚未开启。请稍后再试。"
        },
        not_available: {
          word: "此版本不可用。",
          text: "此版本的 Munder Difflin 无法连接云端办公室。"
        }
      }
    },
    title: "云端办公室",
    sandbox: {
      fold: "收起沙盒办公室",
      show: "显示沙盒办公室",
      elsewhere: "你的沙盒办公室已在这台 Mac 上的另一个 Munder Difflin 中打开。它一次只能在一个地方打开。",
      down: {
        tooOld: "你的沙盒办公室是用另一个版本的 Munder Difflin 设置的，这个版本无法连接它。你在那里的工作会保留。",
        signedOut: "你的沙盒办公室不接受这个应用的密钥，所以应用无法连接它。你在那里的工作会保留。"
      },
      line: {
        connecting: "正在连接你的沙盒办公室。",
        down: "无法连接到你的沙盒办公室。"
      },
      signin: {
        where: "在你的沙盒办公室中",
        claude: {
          footer: "代码会直接发送到你的沙盒办公室中的 Claude Code。我们不会保存它。",
          done: "Claude Code 已在你的沙盒办公室中登录。智能体现在可以在这里启动了。",
          notSent: "代码没有送达你的沙盒办公室。按“继续”再发送一次。"
        },
        codex: {
          done: "Codex 已在你的沙盒办公室中登录。智能体现在可以在这里启动了。",
          footer: "代码会直接发送到你的沙盒办公室中的 Codex。我们不会保存它。",
          notSent: "代码未送达你的沙盒办公室。按“继续”重新发送。"
        },
        antigravity: {
          footer: "代码会直接发送到你的沙盒办公室中的 Antigravity。我们不会保存它。",
          done: "Antigravity 已在你的沙盒办公室中登录。智能体现在可以在这里启动了。",
          notSent: "代码未送达你的沙盒办公室。按“继续”重新发送。"
        },
        grok: {
          footer: "代码会直接发送到你的沙盒办公室中的 Grok。我们不会保存它。",
          done: "Grok 已在你的沙盒办公室中登录。智能体现在可以在这里启动了。",
          notSent: "代码未送达你的沙盒办公室。按“继续”重新发送。"
        },
        opencode: {
          footer: "代码会直接发送到你的沙盒办公室中的 OpenCode。我们不会保存它。",
          done: "OpenCode 已在你的沙盒办公室中登录。智能体现在可以在这里启动了。",
          notSent: "代码未送达你的沙盒办公室。按“继续”重新发送。"
        },
        dropped: {
          text: "与你的沙盒办公室的连接已断开。请重新开始。"
        }
      }
    },
    fold: "收起云端办公室",
    show: "展开云端办公室",
    state: {
      awake: "已连接",
      asleep: "休眠",
      waking: "唤醒中",
      connecting: "连接中",
      reconnecting: "重新连接中",
      offline: "离线",
      down: "未连接",
      recovering: "恢复中",
      elsewhere: "已在别处打开",
      off: "已停用"
    },
    usageNoLimit: "{{running}} running",
    elsewhere: "你的云端办公室已在另一台电脑的 Munder Difflin 中打开。同一时间只能在一处打开。",
    useHere: "在这里使用",
    down: {
      tooOld: "此应用版本过旧，无法连接你的云端办公室。请更新 Munder Difflin。",
      signedOut: "你的云端办公室不接受这台电脑的密钥。"
    },
    line: {
      behind: "版本较旧：部分功能暂时无法使用。",
      behindTitle: "你的云端办公室运行的版本比这个应用旧，因此在我们更新它之前，这个应用的部分功能在那里无法使用。你无需做任何事。",
      connecting: "正在连接你的云端办公室。",
      asleep: "自 {{time}} 起休眠。在这里打开智能体时会唤醒。",
      asleepNoTime: "休眠中。在这里打开智能体时会唤醒。",
      waking: "唤醒中，需要几秒钟。你的智能体会从停下的地方继续。",
      reconnecting: "连接已断开。{{n}} 秒后重试。恢复之前暂停输入。",
      reconnectingNoTime: "连接已断开，正在重试。恢复之前暂停输入。",
      offline: "这台电脑已离线。你的{{office}}在自己的机器上运行，不需要这个应用也能继续。显示的是 {{time}} 时的状态。",
      offlineNoTime: "这台电脑已离线。你的{{office}}在自己的机器上运行，不需要这个应用也能继续。",
      down: "无法连接到你的云端办公室。它在自己的机器上运行，不需要这个应用也能继续。",
      recovering: "正在把你的云端办公室移到一台新机器上。大约 {{n}} 分钟。",
      recoveringNoTime: "正在把你的云端办公室移到一台新机器上。",
      off: "你的云端办公室已对此账户关闭。",
      stopped: "我们停止了你的云端办公室。在我们重新启动它之前，它会一直停止。"
    },
    empty: {
      title: "这里还没有智能体。",
      body: "添加一个，即可开始在这个办公室工作。"
    },
    strip: {
      lead: "登录 {{engines}} 中的任意一个。登录一个就够了。",
      signInWord: "Sign in",
      optional: "Optional",
      signin: "需要登录"
    },
    cap: {
      title: "{{name}} 的令牌上限",
      where: "在你的 {{office}} 里",
      lead: "{{name}} 用掉这么多令牌后会被停止，它的那一行会说明。你可以调高上限，再启动它。",
      field: "令牌上限",
      unit: "令牌",
      placeholder: "无上限",
      none: "无上限。{{name}} 不会因令牌而被停止。",
      set: "{{name}} 用掉 {{cap}} 令牌后会被停止。",
      used: "目前已用：{{used}} 令牌。",
      clear: "清空此栏即可取消上限。",
      save: "保存",
      invalid: "请输入 1 到 100 亿之间的整数令牌数，或清空此栏表示无上限。",
      notSaved: "上限未保存：你的 {{office}} 未连接。没有任何更改。",
      under: {
        word: "{{name}} 已经用得比这更多。",
        body: "保存会停止 {{name}}。要让它继续工作，请把上限设在 {{used}} 以上。",
        save: "保存并停止 {{name}}"
      }
    },
    row: {
      neverStarted: "从未在这里启动",
      modelRefused: {
        line: "{{model}} 不在云端办公室登录的套餐中。改用它的默认模型 {{default}}？",
        use: "改用"
      },
      retired: "已在笔记本上退役",
      retiredCloud: "已在云端办公室退役",
      remove: "移除",
      stopped: "已停止",
      starting: "启动中",
      asleep: "休眠",
      failed: "无法启动",
      memoryTip: "你的{{office}}内存不足，所以 {{name}} 现在无法启动。请停止或移除那里的一个智能体后再试，或稍后再试。",
      memoryWait: "你的{{office}}内存不足，所以 {{name}} 还没有启动。有空间时它会自动启动。想现在腾出空间，请停止或移除那里的一个智能体。",
      cpuTip: "你的{{office}}的 CPU 几乎已用满，所以 {{name}} 现在无法启动。请停止或移除那里的一个智能体后再试，或稍后再试。",
      cpuWait: "你的{{office}}的 CPU 几乎已用满，所以 {{name}} 还没有启动。有空间时它会自动启动。想现在腾出空间，请停止或移除那里的一个智能体。",
      diskTip: "你的{{office}}的磁盘快满了，所以 {{name}} 现在无法启动。请删除那里的文件后再试。",
      diskWait: "你的{{office}}的磁盘快满了，所以 {{name}} 还没有启动。有空间时它会自动启动。想现在腾出空间，请删除那里的文件。",
      fullTip: "你的{{office}}现在没有空间再运行一个智能体，所以 {{name}} 无法启动。请停止或移除那里的一个智能体后再试，或稍后再试。",
      signInFirst: "请先登录 {{engine}}",
      needsYou: "{{name}} 正在等待你的回答。打开它，在它的终端里回复。",
      needsYouOpen: "{{name}} 正在终端里等待你的回答。",
      heldBySchedule: "你停止了 {{name}}，所以计划任务不会启动它。它们的邮件会保留在它的收件箱中，直到你启动它。",
      menu: {
        more: "{{name}} 的更多操作",
        open: "打开",
        stop: "停止",
        cap: "令牌上限",
        noCap: "无上限"
      },
      cap: {
        agent: "{{name}} 已用 {{used}}，达到它的 {{cap}} 令牌上限，已被停止。把上限调到这个数以上，再启动它。",
        agentRefused: "未启动。{{name}} 仍超过它的令牌上限：已用 {{used}}，上限 {{cap}}。先把上限调到这个数以上。",
        strip: "已达令牌上限",
        button: "更改上限",
        line: "已用 {{used}} / {{cap}} 令牌"
      },
      stop: {
        title: "停止 {{office}} 里的 {{name}}？",
        body: "只有 {{office}} 里的 {{name}} 会停止。它正在进行的步骤会被中断。它的记忆、文件和对话都会保留，等你再次启动它。",
        confirm: "停止 {{name}}",
        failed: "无法停止 {{name}}。请在它的菜单中重试。"
      }
    },
    button: {
      start: "启动",
      wake: "唤醒",
      tryAgain: "重试",
      writeToUs: "复制邮箱"
    },
    signin: {
      title: {
        antigravity: "登录 Antigravity",
        grok: "登录 Grok",
        opencode: "登录 OpenCode",
        claude: "Claude Code 登录",
        codex: "Codex 登录"
      },
      where: {
        cloud: "在你的云端办公室"
      },
      starting: "正在开始登录。",
      looking: "正在检查 {{engine}} 是否已登录。",
      claude: {
        introShort: "使用你自己的 Claude 套餐登录。",
        intro: "使用你自己的 Claude 套餐登录。这会在你的浏览器中打开 Claude 的登录页面。",
        step1: "打开登录页面并批准。",
        step2: "复制页面显示的代码并粘贴到这里。",
        step1Address: "在浏览器中打开这个地址并批准。",
        step2Paste: "复制页面显示的代码并粘贴到这里。",
        step2Device: "在那个页面上输入这个代码。",
        waitingPage: "等待你在页面上完成。",
        codeLabel: "代码",
        footer: "代码会直接发送到你的云端办公室中的 Claude Code。我们不会保存它。",
        notSent: "代码未送达你的云端办公室。按“继续”重新发送。",
        done: "Claude Code 已在你的云端办公室中登录。智能体现在可以在这里启动了。",
        failed: "这个代码无效或已超时。重新开始以获取新代码。",
        expired: "代码已超时。重新开始以获取新代码。"
      },
      codex: {
        introShort: "使用你自己的 ChatGPT 套餐登录。",
        intro: "使用你自己的 ChatGPT 套餐登录。",
        step1: "打开登录页面。",
        step2: "在那里输入此代码：",
        waiting: "正在等待你在登录页面完成操作。",
        step1Address: "在浏览器中打开这个地址并登录。",
        step2Paste: "复制页面显示的代码并粘贴到这里。",
        step2Device: "在那个页面上输入这个代码。",
        waitingPage: "等待你在页面上完成。",
        codeLabel: "代码",
        footer: "代码会直接发送到你的云端办公室中的 Codex。我们不会保存它。",
        notSent: "代码未送达你的云端办公室。按“继续”重新发送。",
        done: "Codex 已在你的云端办公室中登录。智能体现在可以在这里启动了。",
        failed: "这个代码无效或已超时。重新开始以获取新代码。",
        expired: "代码已超时。重新开始以获取新代码。"
      },
      antigravity: {
        introShort: "使用你自己的 Google 账户登录。",
        intro: "使用你自己的 Google 账户登录。",
        step1Address: "在浏览器中打开这个地址并批准。",
        step2Paste: "复制页面显示的代码并粘贴到这里。",
        step2Device: "在那个页面上输入这个代码。",
        waitingPage: "等待你在页面上完成。",
        codeLabel: "代码",
        footer: "代码会直接发送到你的云端办公室中的 Antigravity。我们不会保存它。",
        notSent: "代码未送达你的云端办公室。按“继续”重新发送。",
        done: "Antigravity 已在你的云端办公室中登录。智能体现在可以在这里启动了。",
        failed: "这个代码无效或已超时。重新开始以获取新代码。",
        expired: "代码已超时。重新开始以获取新代码。",
        method: {
          google: "Google 账户",
          cloud: "Google Cloud 项目",
          text: "Antigravity 会问你如何登录。选择你的 Google 账户，或你工作中使用的 Google Cloud 项目。终端里是 Antigravity 自己的菜单。"
        },
        terms: {
          intro: "Antigravity 在开始前请你阅读它的条款。下面的文字来自 Antigravity 本身。",
          textLabel: "Antigravity 条款",
          link: {
            terms: "服务条款",
            privacy: "隐私权政策",
            cloudTerms: "Google Cloud 条款"
          },
          boxNote: "可选。不勾选即表示不同意。",
          footer: "你的选择会直接发送给 Antigravity。我们绝不会替你勾选。",
          notSent: "你的选择没有送达 Antigravity。按“继续”重新发送。",
          finishing: "Antigravity 正在完成设置"
        }
      },
      grok: {
        introShort: "使用你自己的 Grok 套餐登录。",
        intro: "使用你自己的 Grok 套餐登录。",
        step1Address: "在浏览器中打开这个地址并登录。",
        step2Paste: "复制页面显示的代码并粘贴到这里。",
        step2Device: "在那个页面上输入这个代码。",
        waitingPage: "等待你在页面上完成。",
        codeLabel: "代码",
        footer: "代码会直接发送到你的云端办公室中的 Grok。我们不会保存它。",
        notSent: "代码未送达你的云端办公室。按“继续”重新发送。",
        done: "Grok 已在你的云端办公室中登录。智能体现在可以在这里启动了。",
        failed: "这个代码无效或已超时。重新开始以获取新代码。",
        expired: "代码已超时。重新开始以获取新代码。"
      },
      opencode: {
        introShort: "登录你在 OpenCode 中使用的服务商。",
        intro: "登录你在 OpenCode 中使用的服务商。",
        step1Address: "在浏览器中打开这个地址并登录。",
        step2Paste: "复制页面显示的代码并粘贴到这里。",
        step2Device: "在那个页面上输入这个代码。",
        waitingPage: "等待你在页面上完成。",
        codeLabel: "代码",
        footer: "代码会直接发送到你的云端办公室中的 OpenCode。我们不会保存它。",
        notSent: "代码未送达你的云端办公室。按“继续”重新发送。",
        done: "OpenCode 已在你的云端办公室中登录。智能体现在可以在这里启动了。",
        failed: "这个代码无效或已超时。重新开始以获取新代码。",
        expired: "代码已超时。重新开始以获取新代码。"
      },
      code: {
        placeholder: "粘贴代码",
        waiting: "正在等待代码。",
        noHash: "请复制完整的代码。代码中间有一个 #。",
        checking: "正在检查代码。"
      },
      done: {
        word: "已登录"
      },
      failed: {
        word: "未登录"
      },
      fallback: {
        textAddress: "Munder Difflin 无法读取登录地址。如果下方终端显示了一个地址，它以 https 开头：完整复制并在浏览器中打开。如果没有显示，请按“重新开始”。",
        textSetup: "Antigravity 在设置过程中还要问一件事。请在下方它的终端中回答。",
        textSetAside: "Munder Difflin 不显示这次登录给出的地址，因为它无法核实这个地址。只有在你知道这个地址指向哪里时，才在下方终端中完成。",
        word: "在终端中完成",
        text: "我们无法读取登录页面的地址。请在下方的终端中完成。",
        notOpened: "Munder Difflin 没有为你打开这个登录页面。请在下方终端中完成。"
      },
      terminal: {
        footer: "这是 {{engine}} 自己的登录流程。你输入的内容会直接发送给它。",
        label: "终端"
      },
      dropped: {
        word: "连接已断开",
        text: "与你的云端办公室的连接已断开。请重新开始。"
      },
      offline: {
        word: "离线",
        text: "这台电脑已离线。恢复联网后再登录。"
      },
      asleep: {
        word: "休眠中",
        text: "你的云端办公室正在休眠。登录会唤醒它。"
      },
      secret: {
        show: "显示",
        hide: "隐藏"
      },
      again: {
        signOut: "要退出登录，请前往“设置”中的“云端办公室”。",
        button: "重新登录"
      },
      engines: {
        forNowList: "你的{{office}}目前支持 {{engines}}，更多正在路上。",
        forNow: "你的{{office}}目前支持 Claude Code 和 Codex，更多引擎即将推出。"
      },
      address: {
        label: "登录地址",
        open: "在浏览器中打开"
      },
      open: {
        refused: {
          word: "Not opened",
          text: "Munder Difflin 没有打开这个页面。请复制地址并在浏览器中打开。"
        }
      },
      unknownSite: {
        word: "请检查这个地址",
        text: "Munder Difflin 不认识这个地址指向的网站 {{host}}，所以不会为你打开它。如果你认识这个网站，请复制地址并在浏览器中打开。",
        step1: "复制这个地址，在浏览器中打开。"
      },
      button: {
        signIn: "登录",
        open: "打开登录页面",
        openAgain: "再次打开",
        "continue": "继续",
        checking: "检查中",
        done: "完成",
        startAgain: "重新开始",
        terminal: "打开终端",
        back: "返回面板",
        wake: "唤醒并登录",
        notNow: "暂不",
        close: "关闭",
        copy: "复制",
        copied: "已复制"
      }
    }
  },
  sandbox: {
    guide: {
      title: "你的沙盒办公室已设置好",
      sub: {
        one: "还剩一件事要做",
        none: "没有要做的事了",
        noCount: "还要做的事"
      },
      engines: {
        notKnown: "你的{{office}}还没有告知这些是否已登录。这会自动填上。",
        notKnownOne: "你的{{office}}还没有告知{{engine}}是否已登录。这会自动填上。"
      },
      step: {
        signIn: "登录 Claude Code 或 Codex"
      },
      oneIsEnough: "登录一个就够了。想要使用另一个的智能体时，再登录另一个。",
      first: {
        title: "{{name}}会自动启动",
        waits: "{{name}}是这个办公室的第一个智能体，运行在{{engine}}上。{{engine}}登录后，它会自动启动。",
        starting: "{{engine}}已登录。{{name}}正在启动。",
        signedIn: "{{engine}}已登录。如果{{name}}没有自动启动，请在智能体列表中启动它。",
        running: "{{name}}正在运行。在智能体列表中打开它。",
        notRunning: {
          title: "{{name}}没有在运行",
          text: "它在智能体列表中的那一行会说明原因。"
        },
        autoAnyEngine: "{{name}}是这个办公室的第一个智能体，它的引擎登录后会自动启动。",
        otherEngine: "{{name}}运行在{{engine}}上，而这里还没有登录它。登录{{engine}}后，{{name}}就会启动。运行在{{other}}上的智能体现在就可以启动。"
      },
      chip: {
        done: "已完成",
        needsYou: "需要你",
        optional: "可选",
        signedIn: "已登录",
        notSignedIn: "未登录",
        waitsFor: "等待{{engine}}",
        starting: "正在启动",
        running: "正在运行"
      },
      close: "关闭"
    },
    menu: {
      setup: "设置沙盒办公室"
    },
    rail: {
      chip: {
        awake: "运行中",
        stopped: "Stopped",
        starting: "Starting",
        notStarted: "Not started",
        setup: "设置未完成",
        notConnected: "Not connected"
      },
      stopped: "未运行。它的文件、记忆和密钥都会保留。正在工作的智能体已被停止。",
      ended: "沙盒办公室自行停止了。它的智能体已停止。它的文件、记忆和密钥都会保留。",
      start: "Start",
      stop: "停止办公室",
      starting: "正在启动你的沙盒办公室。",
      failed: {
        word: "无法启动。",
        button: "Try again",
        line: "你的沙盒办公室中没有任何改变。"
      },
      setup: {
        word: "Not finished.",
        button: "完成设置",
        line: "设置在完成前停止了。"
      }
    },
    stop: {
      ask: {
        title: "停止办公室？",
        one: "有 1 个智能体正在工作，它会被停止。",
        many: "有 {{n}} 个智能体正在工作，它们会被停止。",
        more: "它们不会自行重新启动。文件、记忆和密钥都会保留。",
        cancel: "Cancel",
        confirm: "停止办公室",
        notConnected: "停止它会结束它的智能体正在做的事。这个版本的 Munder Difflin 不会再启动它。"
      }
    },
    setup: {
      title: "设置你的沙盒办公室",
      steps: {
        setup: "设置",
        signin: "登录",
        move: "迁移 {{name}}"
      },
      what: "沙盒办公室是这台电脑上的第二个办公室，运行在一台属于它自己的小型 Linux 电脑中。它有自己的协调者、自己的智能体、任务和密钥。它看不到你的文件。",
      fact: {
        mac: {
          password: "会询问一次你的 Mac 密码，用于安装 Apple 的容器工具。",
          memory: "沙箱中有智能体运行时，最多使用 {{memory}} GB 内存。你可以在设置中更改。"
        },
        win: {
          wsl: "会开启适用于 Linux 的 Windows 子系统。这需要管理员权限并重启一次。",
          memory: "沙箱中有智能体运行时，大约使用 {{memory}} GB 内存。设置限制之前会先询问你。"
        },
        download: "下载约 {{download}} MB。占用约 {{disk}} GB 磁盘空间。你需要 {{free}} GB 可用空间。",
        downloadPlain: "下载沙盒。你需要 {{free}} GB 可用空间。",
        time: "在家用网络下需要几分钟。",
        image: "使用你拿到的办公室镜像文件。不会下载任何内容。",
        memory: "运行时最多使用 {{n}} GB 内存。你可以在“设置”中更改。",
        keys: "它的密钥在它内部输入。不会从这台电脑复制任何内容。",
        clone: "那里的智能体在自己的项目副本上工作，副本从 git 克隆。它推送、你拉取之后，它的更改才会到达你的文件夹。",
        disk: "整个办公室都在这台电脑上的一块磁盘中：它的智能体的记忆、它的任务、它的密钥以及它的项目副本。删除沙盒办公室会删除这一切。已推送的工作会留在你的 git 远程仓库中。",
        autoMode: "这个办公室中的智能体行动前不会先问你：它们可以使用你在那里输入的密钥，并推送到你的 git 远程仓库，目前你还不能在应用中关闭这一点。"
      },
      engine: {
        title: "选择它的协调者使用的引擎",
        text: "你的{{mainOffice}}使用 {{otherEngine}}。{{office}}目前支持 Claude Code 和 Codex，更多引擎即将推出。请为它的协调者，也就是这个办公室的第一个智能体，选择其中之一。",
        textCustom: "你的{{mainOffice}}使用自定义命令。{{office}}目前支持 Claude Code 和 Codex，更多引擎即将推出。请为它的协调者，也就是这个办公室的第一个智能体，选择其中之一。",
        choose: "Choose",
        chosen: "Chosen",
        once: "这只设置一次。在你按“设置”之前，可以更改你的选择。",
        onceNoSpace: "这只设置一次。在设置开始之前，可以更改你的选择。",
        footNone: "请先选择 Claude Code 或 Codex。"
      },
      foot: {
        intro: "在你按下“设置”之前不会安装任何东西。",
        download: "你可以关闭此窗口。下载会继续。",
        paused: "你可以关闭此窗口。不会丢失任何内容。",
        finishing: "即将完成。"
      },
      checkAgainNoAnswer: "你的{{office}}没有回应这次检查。这里仍会自动更新。",
      button: {
        setUp: "设置",
        notNow: "暂不",
        cancel: "取消",
        hide: "隐藏",
        tryNow: "立即重试",
        tryAgain: "重试",
        close: "关闭",
        details: "详情",
        ok: "好",
        checkAgain: "重新检查",
        next: "下一步：登录",
        restartNow: "立即重启",
        later: "稍后",
        addLines: "添加这两行",
        leave: "保持不变",
        help: "如何开启",
        cloud: "查看云端办公室",
        signIn: "Sign in"
      },
      wait: {
        mac: "正在等待你在 macOS 窗口中输入密码。",
        win: "正在等待你在 Windows 窗口中批准。"
      },
      item: {
        mac: {
          tool: "安装 Apple 的容器工具"
        },
        win: {
          wsl: "开启适用于 Linux 的 Windows 子系统"
        },
        download: "下载沙箱",
        check: "检查下载内容",
        disk: "创建办公室的磁盘",
        image: "加载办公室镜像",
        start: "启动办公室"
      },
      chip: {
        failed: "失败",
        paused: "已暂停",
        restart: "需要重启"
      },
      download: {
        progress: "{{done}} MB，共 {{total}} MB",
        left: "大约还剩 {{n}} 分钟",
        leftOne: "大约还剩 1 分钟"
      },
      hidden: "沙箱设置 · {{percent}}%",
      hiddenTip: "显示沙箱设置",
      paused: {
        word: "已暂停。",
        text: "恢复联网后会继续。"
      },
      done: {
        word: "你的沙盒办公室已就绪。",
        text: "它在侧边栏中。下一步，在它内部登录 Claude Code 或 Codex，让它的智能体可以工作。"
      },
      error: {
        stays: "{{name}} 留在笔记本上。你可以在这里重试，或稍后在“设置”的“沙箱”中重试。",
        cancelled: "安装已取消。",
        disk: {
          title: "可用空间不足。",
          body: "你需要 {{free}} GB 可用空间。这台 Mac 有 {{has}} GB。请腾出一些空间，然后重新检查。",
          bodyWin: "你需要 {{free}} GB 可用空间。这台电脑有 {{has}} GB。请腾出一些空间，然后重新检查。",
          bodyPlain: "你需要 {{free}} GB 可用空间。请腾出一些空间，然后重新检查。",
          foot: "没有安装任何东西。"
        },
        checksum: "下载的内容已损坏。重试以重新下载。",
        notStarted: "Apple 的容器工具已安装，但没有启动。",
        virtualization: {
          word: "这台电脑的固件中关闭了虚拟化。",
          text: "开启它，然后重试。{{name}} 留在笔记本上。你可以在这里重试，或稍后在“设置”的“沙箱”中重试。"
        },
        admin: "设置需要这台电脑上的管理员账户。",
        other: "设置没有完成。",
        busy: "另一个办公室正在设置它。请稍后重试。"
      },
      win: {
        restart: {
          word: "重启 Windows 以完成设置。",
          text: "下次打开 Munder Difflin 时，设置会自动继续。"
        },
        memory: {
          title: "要把沙箱的内存限制为 {{memory}} GB 吗？",
          body: "Windows 把这个限制保存在 .wslconfig 这一个文件里，你运行的其他 Linux 也共用它。这个限制同样对它们生效。我们会添加这两行：",
          leave: "如果保持不变，由 Windows 决定沙箱可以使用多少内存。"
        }
      },
      unsupported: {
        title: "这台 Mac 不支持",
        body: "沙盒办公室需要配备 Apple 芯片、运行 macOS 26 或更高版本的 Mac。没有任何改变。",
        update: "更新 macOS 后即可使用。",
        cloud: "你可以改为在云端办公室中运行智能体。"
      },
      folder: {
        label: "项目文件夹",
        change: "更改",
        choose: "选择",
        none: "尚未选择文件夹",
        sees: "沙箱可以看到这个文件夹，以及每个沙箱内智能体自己的文件夹。这台电脑上的其他内容都看不到。",
        chip: "不允许",
        foot: {
          none: "选择一个项目文件夹以继续。",
          bad: "选择另一个文件夹以继续。"
        },
        bad: {
          home: "主文件夹里有你的所有内容。请选择其中的一个文件夹。",
          outside: "这个文件夹在你的主文件夹之外。请选择主文件夹里的一个文件夹。",
          hidden: "隐藏文件夹和 Library 不能使用。请选择另一个文件夹。",
          office: "这个文件夹里有你办公室自己的文件。请选择一个只放项目的文件夹。",
          other: "这个文件夹不能使用。请选择另一个文件夹。"
        }
      },
      image: {
        waiting: {
          word: "这台电脑上还没有办公室镜像。",
          text: "选择你拿到的文件。"
        },
        choose: "选择文件",
        chooseAnother: "选择其他文件",
        loading: "正在加载办公室镜像。这可能需要一段时间。",
        missing: "那个文件中没有办公室镜像。",
        diskFull: "这台 Mac 的磁盘已满，所以无法加载办公室镜像。",
        diskFullText: "请腾出一些空间，然后重试。",
        refused: "无法使用那个文件。",
        refusedText: "没有任何改变。请选择你拿到的文件。",
        progress: {
          check: "正在检查文件：{{done}}/{{total}} GB",
          load: "正在加载镜像：{{done}}/{{total}} GB",
          finishing: "正在完成加载",
          left: "大约还剩 {{minutes}} 分钟",
          leftUnderMinute: "还剩不到一分钟",
          quiet: "已有 {{minutes}} 分钟没有进展。如果 {{limit}} 分钟没有进展，加载会停止。"
        },
        stalled: "办公室镜像停止加载了。",
        stalledText: "它有好几分钟没有进展，所以加载被结束了。这不表示文件有问题。请用同一个文件重试，如果再次停止，请关闭这台 Mac 上的其他工作。"
      },
      failedRest: "沙盒办公室之外没有任何改变。你可以在这里重试，或稍后在侧边栏中重试。",
      imageRefused: {
        word: {
          notUsed: "Not used.",
          notChecked: "Not checked.",
          notStarted: "Not started."
        },
        setup: {
          file: "这个文件不是这个版本的 Munder Difflin 的办公室镜像，所以没有使用。请选择你拿到的这个版本的文件。",
          loaded: "已加载的办公室镜像不是这个版本的 Munder Difflin 的镜像，所以没有使用。请选择你拿到的这个版本的文件。",
          notChecked: "无法检查办公室镜像，所以设置在这一步停止了。请重试，或选择你拿到的这个版本的文件。",
          cannotCheck: "无法检查办公室镜像，所以设置在这一步停止了。请选择你拿到的这个版本的文件。",
          otherVersion: "这个办公室镜像属于另一个版本的 Munder Difflin，所以没有使用。请选择你拿到的这个版本的文件。",
          twoImages: "Apple 的容器工具在同一个名称下保存了两个办公室镜像，而且两者不一致，所以设置在这一步停止了。",
          unknown: "Munder Difflin 不接受这个办公室镜像，所以设置在这一步停止了。请选择你拿到的这个版本的文件。",
          officeNewer: "更新版本的 Munder Difflin 已将你的沙盒办公室移到它的办公室镜像上，所以没有使用这个文件。打开那个更新版本即可使用你的沙盒办公室。"
        },
        start: {
          notThisVersion: "这台 Mac 上的办公室镜像与这个版本的 Munder Difflin 的镜像不符，所以你的沙盒办公室没有启动。请选择你拿到的这个版本的文件。",
          tool: "无法向 Apple 的容器工具查询办公室镜像，所以你的沙盒办公室没有启动。",
          cannotCheck: "无法检查这台 Mac 上的办公室镜像，所以你的沙盒办公室没有启动。请选择你拿到的这个版本的文件。",
          unknown: "这个版本的 Munder Difflin 不认识这台 Mac 上的办公室镜像，所以你的沙盒办公室没有启动。请选择你拿到的这个版本的文件。",
          otherVersion: "你的沙盒办公室是用另一个版本的 Munder Difflin 设置的，这个版本无法连接它。请选择你拿到的这个版本的文件。",
          twoImages: "Apple 的容器工具在同一个名称下保存了两个办公室镜像，而且两者不一致，所以你的沙盒办公室没有启动。",
          officeNewer: "更新版本的 Munder Difflin 已将你的沙盒办公室移到它的办公室镜像上，所以这个版本没有启动它。打开那个更新版本即可启动你的沙盒办公室。",
          moved: "在这次启动等待期间，你的沙盒办公室被换到了另一个办公室镜像，所以没有启动。请再次启动它。"
        },
        join: {
          running: "你的沙盒办公室正在运行，Munder Difflin 没有连接到它",
          notAccepted: "{{running}}：它运行所用的办公室镜像不被这个版本的 Munder Difflin 接受。停止它会结束它的智能体正在做的事。请停止办公室以继续。",
          tool: "{{running}}：无法向 Apple 的容器工具查询它的办公室镜像。停止它会结束它的智能体正在做的事。请重试，或停止办公室。",
          gone: "{{running}}：Apple 的容器工具已不再列出它的办公室镜像。停止它会结束它的智能体正在做的事。请停止办公室，然后选择你拿到的这个版本的文件。",
          officeNewer: "你的沙盒办公室正在运行，但这个版本的 Munder Difflin 没有连接到它：更新版本已将办公室移到它的办公室镜像上。打开那个更新版本即可使用你的沙盒办公室。"
        }
      },
      startFailed: {
        word: "你的沙盒办公室已设置好，但无法启动。"
      },
      start: {
        reason: {
          lowMemory: "这台 Mac 的可用内存太少，无法启动它。请关闭一些应用后重试。",
          disk: "磁盘已满。请腾出一些空间后重试。",
          image: "这台电脑上没有办公室镜像。请完成设置以重新加载它。",
          tool: "无法启动 Apple 的容器工具。",
          port: "这台电脑上有其他程序正在使用办公室需要的端口。",
          busy: "有其他东西正在使用沙盒办公室：另一个 Munder Difflin，或一个仍在进行的步骤。如果一直这样，请停止沙盒办公室再重新启动。",
          connectRefused: "办公室已启动，但没有让应用连接进来。",
          stopFailed: "无法停止办公室。它仍在运行。",
          unknown: "你的沙盒办公室没有启动。"
        },
        keysUnreadable: "你的沙盒办公室保存在这台 Mac 上的密钥现在无法读取。没有替换任何内容。请稍后重试。"
      },
      strip: {
        label: "正在设置你的沙盒办公室",
        step: "第 {{n}} 步，共 4 步",
        tip: "显示设置"
      }
    },
    move: {
      "in": {
        title: "将 {{name}} 迁移到笔记本沙箱",
        body: "{{name}} 会在沙箱中重新启动，并保留它的对话。如果 {{name}} 正在工作，它会先完成这一轮。",
        changes: "{{name}} 只能看到它的项目文件夹和它自己的智能体文件夹，看不到这台电脑上的其他内容。",
        folder: "{{name}} 可以使用的文件夹",
        change: "更改",
        skills: {
          title: "{{name}} 有 {{count}} 个技能使用这台电脑上的工具。",
          titleOne: "{{name}} 有 1 个技能使用这台电脑上的工具。",
          body: "沙箱看不到这些工具。",
          item: "{{skill}} 使用 {{tool}}",
          end: "在沙箱中安装这些工具之前，它们会失败。"
        },
        chrome: {
          title: "没有 Claude in Chrome。",
          body: "沙箱中的智能体不能使用 Claude in Chrome。它们用内置浏览器浏览公开网页。",
          accounts: "智能体不能以你的身份登录网站。请改为连接一个账户。",
          button: "连接",
          quiet: "沙箱中的智能体不能使用 Claude in Chrome。"
        }
      },
      back: {
        title: "将 {{name}} 迁回笔记本",
        body: "{{name}} 会在笔记本上重新启动，并保留它的对话。如果 {{name}} 正在工作，它会先完成这一轮。",
        changes: "{{name}} 又可以像以前一样看到这台电脑。"
      },
      button: {
        move: "迁移",
        cancel: "取消"
      },
      restart: {
        title: "需要重启沙箱才能添加这个文件夹。",
        body: "它在你的项目文件夹 {{folder}} 之外。",
        others: "{{names}} 现在在沙箱中。它们会先完成这一轮，随沙箱一起重启，并保留各自的对话。",
        othersOne: "{{name}} 现在在沙箱中。它会先完成这一轮，随沙箱一起重启，并保留它的对话。",
        go: "重启并迁移"
      }
    },
    folders: {
      section: "沙箱可以看到的文件夹",
      projects: "项目文件夹。项目在其中的智能体迁入时无需重启。",
      agent: "{{name}} 自己的智能体文件夹。{{name}} 在沙箱中时保持共享。",
      always: "始终",
      usedBy: "使用者：{{names}}",
      unused: "没有智能体使用",
      inUse: "{{names}} 正在使用。请先把它们迁回笔记本。",
      outside: "在项目文件夹之外。使用者：{{names}}。",
      never: "你的主文件夹永远不会被整个共享。",
      refused: "未共享。",
      missing: "在这台电脑上找不到。{{names}} 无法在沙箱中启动。",
      missingUnused: "在这台电脑上找不到。",
      missingChip: "缺失",
      change: "更改",
      removed: "沙箱不再能看到 {{path}}。",
      button: {
        allow: "允许一个文件夹",
        remove: "移除访问权限",
        chooseAgain: "重新选择",
        cancel: "取消"
      },
      remove: {
        title: "要移除对 {{path}} 的访问权限吗？",
        body: "沙箱将不再能看到这个文件夹。文件夹本身不会被改动。"
      },
      restart: {
        title: "要重启沙箱以使用 {{folder}} 吗？",
        body: "{{names}} 会先完成这一轮，随沙箱一起重启，并保留各自的对话。",
        bodyOne: "{{name}} 会先完成这一轮，随沙箱一起重启，并保留它的对话。",
        left: "{{name}} 的项目不在 {{folder}} 中，所以它的文件夹会单独列出。",
        go: "重启沙箱"
      }
    }
  },
  room: {
    tabsLabel: "智能体视图",
    tabs: {
      inbox: "收件箱",
      tasks: "任务",
      terminal: "终端",
      history: "历史"
    },
    stop: "停止",
    stopTitle: "停止 {{name}}？",
    stopBody: "会话立即结束，智能体从网格中移除。它的笔记和分支保留在磁盘上。有未提交更改的工作文件夹会被保留。",
    stopped: "{{name}} 已停止。",
    ide: "IDE",
    noSession: "{{name}} 没有运行中的会话。请在引擎编辑器中启动一个。",
    theOrchestrator: "协调者",
    pauseTools: "暂停工具",
    resumeTools: "恢复工具",
    pauseTitle: "智能体完成当前调用后等待，直到你恢复。",
    pausedToast: "工具已暂停。{{name}} 完成当前调用后等待。",
    resumedToast: "已为 {{name}} 恢复工具。",
    stopAfter: "完成此步后停止",
    stopAfterTitle: "完成当前步骤，然后停止。",
    stopAfterToast: "{{name}} 将在此步后停止。",
    oneOnOne: "1:1",
    oneOnOneTitle: "{{name}} 现在只属于你。{{god}} 会暂停投递，直到你释放。",
    heldToast: "已进入 1:1。你保持时，{{god}} 不会向 {{name}} 投递任何内容。",
    releasedToast: "已释放 1:1。",
    holdFailed: "无法更改保持状态。",
    queued: "已排队",
    queuedChip: "已排队 · 空闲时发送",
    queueNote: "{{name}} 空闲时逐条发送",
    queueNoteQuestion: "你回答 {{name}} 的问题后发送",
    queueNoteAsleep: "你的云端办公室唤醒后发送",
    sendNow: "立即发送",
    sendNowTitle: "移到队首并解除暂停。{{name}} 空闲时立即输入。引导可在进行中的回合送达。",
    sendNowIdle: "正在发送给 {{name}}。",
    sendNowBusy: "{{name}} 正在处理中。本回合结束后第一条发送。引导可在进行中的回合送达。",
    sendNowNext: "下一条，空闲时发送",
    sendNowCli: "已发送到 {{name}} 的终端。当前回合一结束就会运行。",
    sendNowCliTitle: "立即把这条消息输入 {{name}} 的终端，排在队列其余消息之前。如果有回合正在运行，终端会保留它并在之后运行。",
    sendNowSending: "正在发送",
    remove: "从队列移除",
    delivered: "已送达",
    placeholder: "给 {{name}} 发消息。Enter 发送，Shift Enter 换行。",
    steerPlaceholder: "引导 {{name}}。在下一轮生效。",
    modeLabel: "消息如何到达智能体",
    send: "发送",
    steer: "引导",
    steered: "已引导 {{name}}。",
    steerFailed: "无法引导。会话在运行吗？",
    hintIdle: "空闲时送达",
    hintQueued: "{{n}} 条排队",
    hintSteer: "下一轮生效",
    emptyInbox: "还没有内容。与 {{name}} 往来的消息、它的问题和进展会显示在这里。",
    noTranscript: "此引擎没有应用可读取的记录,因此 {{name}} 写下的回答不会显示在这里。请在“终端”标签页查看。",
    sys: {
      tool: "工具",
      idle: "等待工作",
      notice: "请求你的回应",
      compactStart: "正在压缩上下文",
      compactDone: "上下文已压缩",
      session: "会话已开始",
      message: "已发送：{{subject}}",
      messageNoSubject: "发送了一条消息",
      toolOnce: "使用了 {{tool}}",
      toolRun: "{{tool}} 使用了 {{count}} 次"
    },
    act: {
      request: "请求",
      inform: "告知",
      propose: "提议",
      query: "提问",
      agree: "同意",
      refuse: "拒绝",
      done: "完成",
      note: "备注"
    },
    spendOfCap: "{{spend}}，上限 {{cap}}",
    sessionLine: "运行中 · 重启 {{n}} 次",
    sessionRunning: "运行中",
    sessionEnded: "已结束",
    sessionLineOnce: "运行中 · 重启 1 次",
    copySession: "复制会话 id 用于错误报告",
    copied: "已复制",
    compact: "压缩上下文",
    compactToast: "正在压缩 {{name}}。任务列表和最近的决定会保留。",
    autosave: "离开字段时自动保存。",
    engineNote: "在 {{name}} 下次启动时生效。",
    fullEditor: "打开完整编辑器",
    folder: "文件夹",
    branch: "分支",
    changes: "更改",
    openTerminal: "在此打开终端",
    terminalFailed: "无法在那里打开终端。",
    openIde: "在 IDE 中打开",
    archive: "归档此智能体",
    archiveTitle: "归档 {{name}}？",
    archiveBody: "会话立即结束，智能体从网格中移除。它的笔记和分支保留在磁盘上。工作文件夹若有未提交的更改，则予以保留。",
    archiveConfirm: "归档",
    archived: "{{name}} 已归档。",
    waitingToSend: "{{count}} 条等待发给 {{name}}，它一空闲就会送出",
    sendStatus: {
      queued: "排队中",
      sent: "已发送",
      failed: "未送达",
      dropped: "你已撤回"
    },
    showMore: "显示另外 {{count}} 行",
    showLess: "收起",
    stopAfterArmed: "将在此步后停止",
    stopAfterArmedTitle: "已设置。再点一次取消，代理继续运行。",
    stopAfterCancelToast: "{{name}} 继续运行。",
    restartNeeded: "更换提供商需要重启。",
    restartNow: "立即重启",
    restartedToast: "{{name}} 已重启。",
    restartedFresh: "{{name}} 已重启，但开启了新会话。未能找到它的上一个会话。",
    restartFailed: "无法重启会话。",
    editAgentConfig: "编辑代理配置",
    edit: "编辑",
    editSave: "保存",
    editCancel: "取消",
    editAria: "编辑这条排队消息",
    dropNone: "这次拖放没有携带可用的文件。macOS 截图气泡无法传递文件：截图会保存到桌面，请从桌面拖入，或用回形针按钮添加。",
    showMoreOne: "显示另外 1 行"
  },
  god: {
    office: {
      notReached: "Cloud Office 没有响应。这些是它最后已知的设置；更改会等到它再次响应。"
    },
    back: "智能体",
    orchestrator: "协调者",
    runs: "转发每条消息，维护看板，掌管预算与熔断器。",
    tabsLabel: "{{name}}的界面",
    tab: {
      terminal: "终端",
      messages: "消息",
      routing: "路由",
      budget: "预算与熔断",
      board: "看板",
      config: "配置"
    },
    ide: "IDE",
    ideTitle: "在 IDE 中打开工作区",
    deliveriesOn: "投递开启",
    deliveriesPaused: "投递已暂停",
    deliveriesOnTitle: "排队的消息会在智能体空闲时自动输入。点击可暂停所有队列。",
    deliveriesPausedTitle: "所有队列已暂停。点击恢复投递。",
    voice: {
      off: "通话",
      connecting: "连接中",
      listening: "聆听中",
      responding: "说话中",
      working: "工作中",
      noKey: "通话需要你的 OpenAI API 密钥（用于实时语音接口）。点击即可添加。",
      keyTitle: "设置通话",
      keyLead: "与 {{name}} 通话使用 OpenAI 的实时语音接口。它需要一个 OpenAI API 密钥，密钥只保存在这台电脑上，OpenAI 按语音分钟计费。这与“代理与模型”中列出的是同一个密钥。",
      keyCreate: "在此创建密钥：",
      keySaved: "密钥已保存。通话已就绪。"
    },
    voiceTitle: {
      off: "与{{name}}通话：开始语音会话",
      connecting: "正在连接{{name}}",
      listening: "{{name}}正在听你说话。点击停止。",
      responding: "{{name}}正在说话。点击停止。",
      working: "{{name}}正在运行工具，麦克风已静音。点击停止。"
    },
    session: "会话",
    noSession: "没有运行中的会话。{{name}}随应用一起启动。",
    terminalElsewhere: "{{name}}的终端正在专注视图中打开。",
    bringBack: "收回",
    copySession: "复制会话 ID",
    copied: "已复制",
    copyFailed: "无法复制",
    textSmaller: "缩小文字",
    textLarger: "放大文字",
    textReset: "重置文字大小",
    loading: "加载中",
    saved: "已保存",
    saveFailed: "无法保存",
    act: {
      request: "请求",
      inform: "告知",
      propose: "提议",
      query: "询问",
      agree: "同意",
      refuse: "拒绝",
      done: "完成",
      note: "备注"
    },
    messages: {
      empty: "智能体之间还没有消息。"
    },
    routing: {
      title: "路由日志",
      today: "今天 {{count}} 条",
      empty: "还没有路由记录。"
    },
    budget: {
      title: "预算",
      spent: "已花费",
      spentHint: "自应用启动以来所有智能体的总额，也是熔断器用来对照上限的数字。",
      of: "上限 {{cap}}",
      noCap: "未设上限",
      none: "无",
      capUsd: "花费上限（美元）",
      capUsdHint: "涵盖所有智能体和临时工。留空表示不设上限。",
      maxTemps: "同时运行的临时工上限",
      maxTempsHint: "协调者为单项工作启动的短期代理。",
      tempsPerAgent: "每个智能体的临时工上限",
      tempsPerAgentHint: "一个智能体可同时运行的临时工数量，0 到 4。设为 0 时，智能体不能启动临时工。",
      autoMode: "自动模式",
      autoOn: "智能体自行行动，只在受阻时询问。",
      autoOff: "智能体在每次调用工具前询问。",
      autoHint: "在智能体下次启动时生效。"
    },
    breaker: {
      title: "熔断器",
      level: {
        healthy: "正常",
        steering: "引导中",
        constrained: "受限",
        stopped: "已停止"
      },
      disabled: "关闭",
      off: "熔断器已关闭。失控的智能体不会被拦下。",
      lineHealthy: "所有智能体都在限额之内。",
      lineTripped: "在{{name}}上触发，当前{{level}}",
      enabled: "熔断器",
      enabledHint: "监视每个智能体的循环、错误风暴和失控花费。",
      velocity: "token 速率",
      velocityNow: "每分钟 {{now}}，上限 {{limit}}",
      velocityLimit: "token 速率上限",
      velocityLimitHint: "整个团队每分钟的输出 token 数，超过后进行引导。",
      repeated: "重复工具上限",
      repeatedHint: "连续相同调用的次数，超过后进行引导",
      errors: "错误风暴上限",
      errorsHint: "连续错误的次数，超过后加以限制",
      hardStop: "硬停止",
      hardStopHint: "允许熔断器直接停止智能体。关闭时只会引导和限制。",
      lastAction: "最近动作",
      none: "尚无",
      ladder: "正常、引导中、受限、已停止。引导让智能体总结并改变思路。受限会削减它的预算。停止会中止它。"
    },
    board: {
      title: "看板",
      scribe: "只有{{name}}可以书写",
      empty: "看板还是空的。{{name}}会在工作开始时写入。",
      copyPath: "复制看板路径",
      propose: "提议修改",
      proposeHint: "作为提议发给{{name}}。只有{{name}}能编辑看板。",
      proposePlaceholder: "看板上应该改什么，为什么",
      send: "发送提议",
      sent: "提议已发给{{name}}"
    },
    config: {
      title: "协调者",
      chordTitle: "打开和关闭此标签",
      name: "名称",
      role: "职责",
      roleHint: "离开输入框时保存。下次会话读取。",
      provider: "提供方",
      model: "模型",
      apply: "应用",
      engineHint: "在{{name}}下次启动时生效。",
      mayStart: "可以自行启动临时工",
      mayStartHint: "临时工只做一项工作，完成后即被移除。关闭时只有你能启动它们。",
      mayAddLasting: "可以自行添加常驻智能体",
      mayAddLastingHint: "默认开启，除非你关闭它。关闭期间，它的请求会等待。它添加的每个智能体都会列在你的收件箱中。",
      workspace: "工作区",
      folder: "文件夹",
      home: "工作区主目录",
      noHome: "未设置",
      copyPath: "复制路径",
      runningNow: "当前运行",
      cliDefault: "CLI 默认",
      noSessionYet: "尚无",
      reach: "触达",
      exportTitle: "以文件分享",
      exportHint: "把 {{name}} 保存为智能体文件：角色、引擎、服务器、技能以及你选择的其他内容。任何人都可以用它创建智能体。",
      "export": "导出智能体",
      slack: "Slack",
      slackOn: "已连接，{{channel}}，{{way}}",
      slackOff: "关闭",
      webhooks: "Webhook",
      webhooksCount: "{{count}} 个，{{on}} 个开启",
      automations: "自动化",
      team: "团队",
      connections: "集成",
      restartCommand: "重启命令",
      restartCommandHint: "点击“重启”以及应用启动时将运行的命令。你可以编辑它来添加自己的参数。选择提供商或模型会重新生成它。提供商不变时，会在此基础上接续上一次对话。",
      copyCommand: "复制命令",
      restart: "重启 {{name}}",
      restarting: "正在重启…",
      restartHint: "结束当前会话，并在同一终端中运行此命令。",
      restartApplies: "先应用上方的提供商和模型，然后重启。",
      slackOnAny: "已连接，任意频道，{{way}}"
    }
  },
  onboarding: {
    theme: {
      kicker: "智能体生活的地方",
      title: "选择一个模拟。",
      titleMark: "模拟",
      lead: "这是智能体生活的模拟。模拟是确定性的。之后你可以为智能体设计自定义模拟。",
      fine: "随时可在设置中更改。",
      picked: "已选",
      orchestratorLabel: "协调者",
      selected: "已选择{{name}}",
      office: "Munder Difflin",
      description: {
        office: "在熟悉的地方完成工作。",
        "wizard-school": "为下一个好点子添一点魔法。",
        "open-seas": "与伙伴一起确定航向。",
        playroom: "大创意，小玩具。",
        "neon-district": "入夜后，创造些新东西。",
        "executive-wing": "让下一个计划运转起来。",
        "hacker-house": "自在安家，发布新作。"
      },
      minimal: {
        name: "极简",
        line: "更喜欢极简？这个适合你。",
        detail: "没有办公室，只把智能体的工作、令牌、提问和任务放在一个面板上。"
      }
    },
    step: "第 {{n}} 步，共 {{total}} 步",
    back: "返回",
    "continue": "继续",
    join: {
      title: "登录并加入你的团队",
      codeLabel: "邀请码",
      codePlaceholder: "XXXX-XXXX",
      noCode: "没有邀请码？管理员可以在控制台的成员页面生成一个。",
      secondMachine: "我已经有席位了，这是一台新电脑",
      teamPageOpened: "你的团队页面已在浏览器中打开。在那里为这台电脑获取一个代码，然后在上方输入。你的席位会转到这台电脑，原来那台电脑将离开团队。",
      checking: "正在检查",
      retry: "重试",
      error: {
        invalid: "这个邀请码无效。请向邀请你的人核对。",
        used: "这个邀请码已经被使用过了。",
        expired: "这个邀请码已过期。请向管理员要一个新的。",
        certificate: "Munder Difflin 无法验证与我们服务器的安全连接。请检查这台电脑的日期和时间。如果日期和时间正确，请让管理你的网络或安全软件的人允许访问 {{host}}，然后重试。",
        offline: "没有网络连接。请检查网络后重试。",
        refused: "你团队的服务器拒绝了这个邀请码。请联系邀请你的人。",
        signin: "登录没有完成。请用浏览器重新登录。"
      },
      signin: {
        accountNote: "加入团队会用你团队的登录服务为你创建一个账户。你的私钥始终不会离开这台电脑。"
      },
      identity: {
        lead: "正在创建这台电脑的身份，并向你的团队注册。这需要一点时间。",
        yourTeam: "你的团队",
        keys: "正在这台电脑上创建你的密钥",
        registering: "正在向 {{org}} 注册",
        checking: "正在查看团队成员",
        privateKeyNote: "你的私钥始终不会离开这台电脑。连我们也无法读取你的消息。",
        keyringUnavailable: "系统钥匙串不可用，我们不会创建一个无法保护的密钥。团队消息功能会暂停，直到钥匙串恢复。这台电脑上的内容不会丢失；如果钥匙串无法恢复，你可以作为一台新电脑重新加入。",
        keyringNotEncrypting: "这台电脑上唯一的钥匙串使用共享密钥保存机密，这并不是加密，所以我们不会把你的私钥放在那里。团队消息功能会暂停，直到有可用的真正钥匙串。如果无法做到，你可以作为一台新电脑重新加入。"
      },
      joined: {
        title: "你已加入。",
        sub: "你现在是 {{org}} 的成员。"
      },
      isLicenseKey: "这是许可证密钥，不是邀请码。",
      useLicenseKey: "改为单独使用",
      codeTitle: "输入邀请码",
      codeLead: "你已登录。请输入管理员发给你的邀请码。"
    },
    signin: {
      lead: "用浏览器登录。登录完成后，这个界面会自动继续。",
      leadTeam: "请先用浏览器登录，之后再输入邀请码。",
      open: "打开浏览器登录",
      linkLabel: "或在任意浏览器中打开这个链接",
      linkWait: "正在生成链接",
      copy: "复制",
      copied: "已复制",
      codeLabel: "浏览器显示的代码",
      codePlaceholder: "粘贴代码或整个链接",
      use: "使用这个代码",
      waiting: "正在等你登录。这个界面会自动继续。",
      finishing: "正在完成登录",
      expired: "这个链接已超时。按上面的按钮获取新链接。",
      inTitle: "你已登录",
      inAs: "你已用 {{email}} 登录。",
      inNoName: "这台电脑已登录你的账户。",
      inTeam: "浏览器登录已完成。接下来输入邀请码。",
      another: "使用其他账户",
      anotherConfirm: "再按一次，在这台电脑上退出 {{org}}",
      again: "重新登录",
      againLead: "一次登录只能用一次，而且有时限。请再登录一次以继续。",
      keyAddedTitle: "你的 PRO 密钥已添加",
      keyAddedLead: "这个账户拥有一个 PRO 密钥，现已在这台电脑上生效。",
      keyLabel: "你的密钥",
      keyFailedTitle: "你的 PRO 密钥未能添加",
      keyFailedLead: "你已登录。设置会在没有密钥的情况下继续。",
      keyUsedLead: "你的 PRO 密钥已在另一个安装中激活。请打开许可证设置将其移到这里，然后重新登录。",
      keyRefusedLead: "你已登录，但无法在这里激活此账号的 PRO 密钥。请打开许可证设置检查，或继续使用免费访问权限。",
      keyOtherAccountLead: "此电脑已关联另一个 Munder Difflin 账户。请在网站上登录该账户并移走其许可证，然后在此处重新登录。",
      licenceSettings: "打开许可证设置",
      continueFree: "继续免费使用",
      signInAgain: "重新登录"
    },
    workspace: {
      title: "为工作区命名",
      lead: "你的智能体所做的一切都保存在这台电脑上的一个文件夹里：它们的工作、记忆、任务和历史。",
      forOrg: "正在为 {{org}} 设置",
      name: "工作区名称",
      folder: "文件夹",
      browse: "浏览",
      hint: "一个合理的默认值。两者以后都可以在设置中更改。",
      readAs: "你是技术人员还是非技术人员？",
      plain: "非技术人员",
      plainDesc: "角色、任务和需要你处理的事，用通俗的话说明。标识和路径需要点击才显示。",
      technical: "技术人员",
      technicalDesc: "模型标识、会话标识和原始路径直接显示。",
      engine: "{{godName}}的引擎",
      engineHint: "运行 {{godName}} 的 AI 引擎。其他智能体以后可以使用不同的引擎。",
      model: "模型",
      avail: {
        installed: "已安装",
        installs: "首次启动时安装",
        missing: "未安装"
      },
      engineMissing: "这台电脑上没有安装 {{label}}，应用也没有它的安装程序。请先安装再重新检查，或者选择 Claude Code，它会在首次启动时自行安装。",
      checkAgain: "重新检查",
      installDocs: "安装说明",
      errFolder: "请先为工作区命名。",
      errCreate: "无法创建工作区文件夹。",
      later: "工作区打开后，代码仓库、通知和保持唤醒都在设置中。",
      readAsHint: "这只改变用词，不改变你能做什么。两种选择显示同样的信息和同样的控件。",
      errSpace: "文件夹名称不能包含空格。",
      useSuggestion: "使用 {{suggestion}}"
    },
    team: {
      title: "认识你的协调者",
      lead: "{{godName}} 是唯一与你一同启动的智能体，负责管理整个办公室。之后可随时在工作区雇用更多。",
      orchestrator: "协调者",
      orchestratorLine: "转发每条消息，维护看板，掌管预算和熔断器。",
      firstAgentLine: "你的第一个智能体。现在就给它一个角色，或者让 {{godName}} 根据你的第一个任务来安排它。",
      change: "更改",
      open: "打开工作区",
      opening: "正在打开"
    },
    orchestrator: {
      title: "认识你的协调者",
      lead: "有一个智能体负责管理其他智能体。团队做的每件事都会经过它，所以值得你亲手配置。",
      factRoute: "在你和智能体之间、以及智能体彼此之间转发每一条消息。",
      factBoard: "维护任务看板，分派工作，并跟进停滞的事项。",
      factBudget: "掌管预算和熔断器，避免开销失控。",
      nameLabel: "你想给它取什么名字？",
      nameHint: "从现在起这就是它的名字，取代 {{current}}。你的队友会在它发出的每条消息上看到这个名字，所以在你的组织里必须是唯一的。",
      command: "命令",
      commandHint: "启动引擎的命令。它会在这台机器上按你输入的原样运行。",
      noInbox: "{{label}} 无法接收其他智能体发来的消息，因此使用它的协调者只能派发工作，却收不到回复。除非你确定要这样，否则请另选一个引擎。"
    },
    entry: {
      title: "你打算怎样使用 Munder Difflin？",
      lead: "为自己搭建，或与团队一起使用。之后随时可以改变主意。",
      teamTitle: "和我的团队一起",
      teamDesc: "你的助理可以把工作交给同事的助理，跨机器的每一次传递都由你批准。",
      teamNeed: "需要管理员发给你的邀请码。",
      soloTitle: "我自己使用",
      soloDesc: "全部在这台机器上运行。没有同事，也没有共享大脑。",
      soloNeed: "你需要一个邮箱地址来登录。",
      backToClassic: "返回经典版",
      wallTitle: "设置一个账户，继续工作",
      wallLead: "这次更新需要一个账户。免费账户就够了。你的代理、它们的记忆和你的文件都留在这台机器上。不会上传任何内容，也不会删除任何内容，进来之后一切都还在。",
      wallSame: "已经有 PRO 密钥或团队邀请？用上面同样的两个选项。",
      wallCertificate: "Munder Difflin 无法验证与我们服务器的安全连接。请检查这台电脑的日期和时间。如果日期和时间正确，请让管理你的网络或安全软件的人允许访问 {{host}}，然后重试。你的工作安全地保存在这台机器上。",
      wallOffline: "登录需要联网。你的工作安全地保存在这台机器上。联网后再试一次。"
    },
    license: {
      title: "输入你的许可证密钥",
      lead: "密钥随个人方案一起提供，用来激活这台机器。",
      label: "许可证密钥",
      whereIsIt: "密钥在你的控制台里，也印在方案收据上。",
      openConsole: "打开我的控制台",
      activate: "激活",
      checking: "正在校验",
      retry: "重试",
      active: {
        title: "你的方案已生效",
        sub: "这台机器已获授权。接下来设置助理们工作的工作区。"
      },
      problem: {
        empty: "请输入控制台里的许可证密钥。",
        "looks-like-invite": "这是团队邀请码。请返回并选择加入团队。",
        "wrong-prefix": "许可证密钥以 MDS 开头。请确认你复制了全部内容。",
        "wrong-length": "MDS 之后应有十五个字符。请确认你复制了全部内容。",
        "bad-character": "这个密钥含有许可证密钥不会使用的字符。请与控制台核对。",
        "bad-checksum": "这个密钥里有拼写错误。请与控制台核对。"
      },
      error: {
        invalid: "服务器不认识这个密钥。",
        used: "这个密钥已在另一台机器上生效。请先在控制台释放，然后重试。",
        expired: "该方案已结束。请在控制台购买一个月或一年，这个密钥即可再次使用。",
        certificate: "Munder Difflin 无法验证与我们服务器的安全连接。请检查这台电脑的日期和时间。如果日期和时间正确，请让管理你的网络或安全软件的人允许访问 {{host}}，然后重试。",
        offline: "无法连接服务器。请检查网络后重试。",
        refused: "服务器拒绝了这个密钥。",
        server: "服务器添加 PRO 密钥时出现问题。请一分钟后重新登录。",
        unauthorized: "无法验证此安装。请重新登录。",
        inactive: "你的 PRO 许可证尚未激活。请在账户 > 许可证中检查付款。",
        forbidden: "此安装无法激活该 PRO 许可证。请检查账户 > 许可证或联系支持。",
        other_account: "此电脑已绑定另一个账户的许可证。",
        unavailable: "当前版本还不能激活密钥。请在版本与更新中升级应用，然后重试。"
      }
    }
  },
  workspace: {
    title: "工作区",
    close: "关闭",
    lead: "你的智能体所做的一切都保存在这台电脑上的一个文件夹里。切换到另一个工作区，从磁盘打开一个，或者新建一个。切换会重新加载应用。",
    current: "当前",
    recent: "最近",
    "switch": "切换",
    opening: "正在打开 {{name}}。应用将重新加载。",
    openAnother: "打开其他",
    createNew: "新建",
    note: "两者都会选择一个文件夹：空文件夹会开始一个新工作区，已有工作区的文件夹会直接打开它。",
    errOpen: "无法打开这个文件夹。"
  },
  bundles: {
    title: "授予角色套件",
    sub: "一键为智能体授予其角色所需的一切。之后可在“能力”中裁剪。",
    pickAgent: "智能体",
    pickBundle: "套件",
    noAgents: "请先添加智能体。",
    grant: "授予",
    grantTo: "授予 {{name}}",
    willGrant: "将授予 {{count}} 个 MCP 服务器，{{already}} 个已启用。",
    nothingToGrant: "无可授予：MCP 服务器仅支持 Claude Code。",
    granted: "已授予 {{name}}：{{list}}。",
    nothingNew: "{{name}} 已拥有此套件中的全部 MCP 服务器。",
    failed: "无法将套件授予 {{name}}。",
    openAgent: "打开",
    alreadyHas: "此智能体已启用",
    skillsNote: "技能随应用附带，每个智能体在下次启动后都会拥有；无需授予。",
    toolsNote: "工具是关于本机的事实。请在“设置”的“前置条件”中检查。",
    designer: {
      label: "设计师",
      blurb: "端到端的设计工作：参考资料、文档、工作区文件。"
    },
    "software-engineer": {
      label: "软件工程师",
      blurb: "完整的技术工具集：代码、git、GitHub、文档、数据库、审计技能。"
    },
    "product-manager": {
      label: "产品经理",
      blurb: "问题跟踪、邮件与日历、网页搜索，以及用于评审的日期窗口。"
    },
    "frontend-developer": {
      label: "前端开发",
      blurb: "UI 与 UX 工作，配有框架文档、代码库与 GitHub 以了解开源动态。"
    },
    "founders-office": {
      label: "助理 · 创始人办公室",
      blurb: "连接器与本机：邮件、日历、搜索、文件，以及应用的集成。"
    },
    "community-manager": {
      label: "社区经理",
      blurb: "阅读网页、邮件与 GitHub，并随手掌握今天、昨天和本周。"
    },
    "growth-hacker": {
      label: "增长黑客",
      blurb: "搜索、网页与数据库，配有衡量增长所用的滚动时间窗口。"
    },
    "demand-generation": {
      label: "需求生成",
      blurb: "销售：搜索、网页、邮件与日历、数据库，以及月度和季度窗口。"
    },
    "cold-outreach": {
      label: "陌生外联",
      blurb: "寻找联系人并向其写信：搜索、网页、邮件与日历。"
    },
    cfo: {
      label: "首席财务官",
      blurb: "财务：数据库、邮件与日历，以及所有月度、季度和年度窗口。"
    },
    legal: {
      label: "法务",
      blurb: "阅读与推理：网页、搜索、工作区文件，以及年度窗口。"
    },
    includes: "{{role}} 包含的内容",
    counts: "{{mcp}} 个服务器，{{skills}} 个技能，{{tools}} 个工具",
    thisGrant: "本次授予",
    toAdd: "待添加的服务器",
    alreadyOn: "已开启",
    mcpNote: "本按钮只写入这一部分。每个服务器仅为该智能体开启，之后可在能力页面中调整。"
  },
  prereq: {
    title: "前置条件",
    confirm: "在本机运行本地版本和路径检查，不会有任何内容离开本机。",
    check: "立即检查",
    checking: "检查中",
    recheck: "再次检查",
    office: {
      confirm: "检查你的 {{office}} 有哪些工具。不会改动任何内容。",
      summary: "在你的 {{office}} 中找到 {{found}} / {{total}} 个",
      foot: "你的 {{office}} 缺少的工具由我们负责修复：请写信到 support@harnessmd.com。",
      noAnswer: "你的 {{office}} 没有回应这次检查。请稍后再试；如果一直这样，请写信到 support@harnessmd.com。"
    },
    summary: "已找到 {{found}} / {{total}}",
    found: "已找到",
    missing: "未找到",
    copied: "已复制",
    docs: "文档",
    kind: {
      prerequisite: "前置条件",
      memory: "记忆层",
      engine: "智能体引擎"
    }
  },
  skills: {
    modeLabel: "已安装或浏览",
    installed: "已安装",
    browse: "浏览",
    search: "搜索技能",
    category: "分类",
    publisher: "发布者",
    allCategories: "全部分类",
    allPublishers: "全部发布者",
    refresh: "刷新",
    scanning: "正在扫描本机",
    none: "尚未安装技能。",
    noMatch: "没有匹配项。",
    loadingCatalog: "正在加载目录",
    cachedCopy: "显示缓存副本：{{error}}",
    count: "{{count}} 个技能。",
    countShown: "{{count}} 个技能，显示前 {{shown}} 个。",
    installNote: "安装会将技能放入本机的 Claude Code 技能文件夹；本机上的每个智能体在下次启动后都可使用。",
    install: "安装",
    installing: "安装中",
    installedToast: "已安装 {{name}}。",
    installFailed: "无法安装该技能。",
    learnMore: "了解更多",
    openFolder: "打开文件夹",
    shipsWithApp: "随应用附带。",
    remove: "移除",
    removeTitle: "移除 {{name}}？",
    removeBody: "从本机删除该技能文件夹。智能体在下次启动后将失去它。",
    removedToast: "已移除 {{name}}。",
    removeFailed: "无法移除该技能。"
  },
  conn: {
    sub: "智能体通过应用访问的 REST 端点。密钥保存在应用中。",
    add: "添加连接",
    addKind: "添加 {{kind}}",
    loading: "加载中",
    empty: "连接是智能体通过应用访问的 REST 接口。密钥保存在加密存储中，不会交给智能体。",
    countLine: "{{count}} 个连接，{{usable}} 个可供智能体使用。",
    label: "名称",
    id: "标识",
    baseUrl: "基础 URL",
    baseUrlFixed: "由 {{kind}} 预设决定。",
    auth: "身份验证",
    authFixed: "由预设决定。",
    authKind: {
      none: "无（公开 API）",
      bearer: "Bearer 令牌",
      header: "自定义标头",
      github: "GitHub 令牌",
      prefix: "带前缀的标头",
      query: "查询参数",
      basic: "HTTP 基本验证"
    },
    header: "标头名称",
    secret: "密钥",
    secretNote: "仅写入：保存到加密存储，不会再显示。",
    secretKeep: "已保存密钥。留空以保留，或粘贴新密钥以替换。",
    enabled: "已启用",
    enabledHint: "密钥保存后，每个智能体都可以访问已启用的连接。",
    test: "测试",
    ok: "已连接",
    okStatus: "已连接（{{status}}）",
    fail: "失败：{{error}}",
    testFailed: "测试未能运行。",
    edit: "编辑",
    remove: "移除",
    removeTitle: "移除 {{label}}？",
    removeBody: "智能体将立即失去此连接。已保存的密钥也随之删除。",
    removed: "已移除 {{label}}。",
    removeFailed: "无法移除该连接。",
    added: "已添加 {{label}}。",
    updated: "已更新 {{label}}。",
    saveFailed: "无法保存该连接。",
    errLabel: "请为连接命名。",
    errUrl: "基础 URL 必须以 https://（或 http://localhost）开头。",
    errHeader: "标头名称只能包含字母、数字和连字符。",
    pickTitle: "选择服务",
    pickSub: "每个预设都会填好基础 URL 和验证方式。其余的接口请用自定义 REST API。",
    pickFoot: "下一步可以修改每一项。",
    youChooseUrl: "由你填写基础 URL",
    kind: {
      github: "GitHub 接口",
      "custom-rest": "自定义 REST API",
      git: "Git repositories"
    },
    pick: {
      git: "让这个办公室可以克隆私有仓库，并让它的智能体可以拉取和推送。要调用 GitHub 的 API，请选择 GitHub API。"
    },
    authWhy: {
      none: "不向请求添加任何内容。适用于无需密钥的接口。",
      bearer: "发送 Authorization: Bearer 和你的密钥。最常见的方式，Stripe、Notion 和 Sentry 都用它。",
      header: "把密钥单独放在你指定的标头里。当文档只给出标头名，密钥前没有任何单词时选它。 如果文档给的是 ID 加密钥，请改选 HTTP basic。",
      prefix: "在你指定的标头里先写一个单词，再写密钥。当文档在密钥前显示 Token、ApiKey 或 SSWS 时选它。",
      query: "把密钥作为查询参数附在每个 URL 上。天气、新闻和地图类接口常用这种方式。",
      basic: "以 HTTP 基本验证发送用户名和密钥。Atlassian、Twilio 和 Mailgun 接受邮箱加令牌的组合。",
      github: "发送 Authorization: Bearer 和你的令牌，并附上 GitHub REST 接口需要的两个标头。"
    },
    headerHint: "供应商文档里的标头名。只能包含字母、数字和连字符。",
    prefix: "前缀单词",
    prefixHint: "一个单词。密钥前的空格会自动补上。",
    param: "查询参数",
    paramHint: "供应商文档里的参数名。",
    user: "用户",
    userHint: "组合的左半部分，通常是邮箱。密钥是右半部分，保存在加密存储中。",
    probe: "测试路径",
    probeHint: "可选。测试时调用的基础 URL 下的只读路径，例如 plans?count=1。留空则测试基础 URL 本身。",
    keyRejected: "密钥被拒绝（{{status}}）。请检查密钥；若为 HTTP basic，也请检查用户。",
    pathNotFound: "已连到服务，但找不到测试路径（404）。请设置测试路径以检查密钥。",
    sends: "实际发送的内容",
    sendsNothing: "不向请求添加任何内容。",
    sendsMasked: "星号所在的位置就是密钥的位置。密钥本身不会再次显示。",
    docs: "{{kind}} 文档",
    errPrefix: "前缀必须是一个由字母、数字或连字符组成的单词。",
    errParam: "参数名只能包含字母、数字、点、下划线和连字符。",
    errUser: "请填写组合中的用户名，且不能包含冒号。",
    errDuplicate: "已有连接使用该标识。请修改名称。",
    emptyTitle: "尚无连接",
    step1: "点击添加连接。",
    step2: "选择你的服务，其余的接口请选自定义 REST API。",
    step3: "粘贴密钥并保存，然后点击测试，看接口是否响应。"
  },
  limits: {
    title: "用量限额",
    md: {
      plan: "免费",
      month: "本月",
      usedOf: "已用 {{used}} / {{tokens}} token",
      resets: "{{date}} 重置",
      tip: "本月 Munder Difflin 免费 token：已用 {{pct}}%",
      topup: "加量包：{{price}} 得 {{tokens}} token",
      topupTip: "一次付款，无需订阅：本月用量归零，上限变为 {{tokens}} token。免费额度在下次月度重置时恢复。将打开我们的网站。"
    },
    chipNone: "限额",
    checking: "正在检查",
    checkNow: "立即检查",
    checkNowTip: "立即检查。每个引擎最多每 5 分钟询问一次。",
    upToAge: "数据最早来自 {{time}}前",
    ageTag: "{{time}}前",
    asOf: "{{time}}前更新",
    minutes: "{{m}} 分钟",
    hours: "{{h}} 小时 {{m}} 分钟",
    tabLocal: "本地办公室",
    tabCloud: "云端办公室",
    h5: "5 小时",
    weekly: "每周",
    weeklyLimit: "每周限额",
    h5Limit: "5 小时限额",
    weeklyCredits: "每周额度",
    used: "已用 {{pct}}%",
    left: "剩余 {{pct}}%",
    noReading: "暂无读数",
    notInstalled: "未安装",
    chipUnit: "有可用的限额数据时，顶栏会显示已用百分比。",
    resetShortOn: "{{day}} {{time}}",
    resetsInMin: "{{m}} 分钟后重置",
    resetsIn: "{{h}} 小时 {{m}} 分钟后重置",
    resetsOn: "{{day}} {{time}} 重置",
    resetPassed: "已于 {{time}} 重置。之后还没有新数据。",
    near: "接近限额",
    reached: "已达限额",
    notUpdated: "未更新",
    notAvailable: "不可用",
    inTerminal: "在终端中",
    whyAntigravityTerminal: "在 Antigravity 终端运行 /usage 查看限额和重置时间。",
    whyOpencode: "OpenCode 不向应用提供可读取的限额。如果你使用 OpenCode Go，请在其控制台查看。",
    notInstalledOffice: "你的{{office}}中没有安装 {{engine}}。",
    notInstalledHere: "这台电脑上没有安装 {{engine}}。",
    apiKeyNoLimits: "{{engine}} 使用 API 密钥登录，API 密钥没有套餐限额。",
    planApiKey: "API 密钥",
    grokNone: "应用启动后 Grok Build 还没有运行。下次运行后会显示数据。",
    grokNotRead: "应用无法从这个版本的 Grok Build 读取限额。",
    upToAgeMost: "大部分数据最早来自 {{time}}前",
    planNoteHere: "套餐来自这台电脑的登录。以其他方式登录的智能体可能不同。",
    planNoteOffice: "套餐来自这个办公室的登录。以其他方式登录的智能体可能不同。",
    lastSeenRunning: "最后读取于 {{engine}} 运行时",
    creditNote: "每周额度用量",
    loading: "正在读取用量限额，可能需要一点时间。",
    readFailed: "刚才无法读取用量限额。",
    noLimits: "{{engine}} 没有报告任何限额。",
    claudeNone: "应用启动后还没有 Claude Code 智能体回复。下一次回复后，用量条会显示数据。",
    failedOld: "刚才无法读取 {{engine}}。这些数据是 {{time}}前的。",
    failedNone: "刚才无法读取 {{engine}}。",
    failedRetry: "点击“立即检查”可重试，最多每 5 分钟一次。",
    notReadYet: "还没有 {{engine}} 的数据。",
    officeNotRead: "刚才无法连接你的{{office}}。",
    officeNotReadWhy: "它可能无法连接，或版本较旧。它响应后会显示数据。",
    foot: "Claude Code 和 Codex 的数据在其智能体工作时传来，Grok Build 的数据在其运行时传来。打开此面板时读取 Antigravity，最多每 5 分钟一次。",
    fromAgent: "来自 {{agent}} 的上一次回复",
    askedEngine: "由应用询问 {{engine}}",
    chipAria: "用量限额。最接近限额：{{engine}}，{{window}} 已用 {{pct}}%。{{reset}}",
    cellTip: "{{engine}},{{window}}:已用 {{pct}}%。{{reset}}",
    showInBar: "在顶栏显示",
    show: "显示",
    engines: "引擎",
    office: "办公室",
    lookAll: "全部引擎",
    lookClosest: "仅最接近的",
    lookIcon: "仅图标",
    officeLocal: "本地",
    officeCloud: "云端",
    officeBoth: "两者"
  },
  chrome: {
    depth: "此人所见",
    depthTip: "此人所见的内容。跟随引导时对技术或非技术的回答。",
    simple: "简洁",
    technical: "技术",
    connected: "已连接",
    reconnecting: "重新连接中",
    connectionTip: "你与团队的连接。打开团队页面。",
    windowMenu: "菜单",
    themeLight: "浅色主题",
    themeDark: "深色主题",
    settings: "设置",
    version: "版本 {{version}}。点击检查更新",
    update: {
      downloading: "下载中 {{pct}}%",
      restart: "v{{version}}，重启",
      update: "v{{version}}，更新",
      download: "v{{version}}，下载",
      checking: "检查中",
      failed: "更新检查失败",
      latest: "最新"
    },
    latestToast: "你已是最新版本 v{{version}}。刚刚检查过。",
    startedTitle: "v{{version}} 正在浏览器中下载",
    startedBody: "下载完成后，退出本应用，用新版本覆盖安装当前版本。打开新版本并选择同一个项目。你的代理、记忆和设置都保持原样。",
    startedOn: "在 {{os}} 上",
    gotIt: "知道了"
  },
  notice: {
    updateDownloaded: "更新 v{{version}} 已下载",
    restartToUpdate: "重启以更新",
    updateAvailable: "v{{version}} 已可用",
    download: "下载",
    openReleases: "打开发布页",
    completed: "{{name}} 已完成：{{summary}}",
    needsFix: "{{name}} 需要处理：{{message}}",
    request: "来自 {{machine}} 的 {{name}} 想向你发送工作：",
    message: "来自 {{machine}} 的 {{name}} 给你发来一条消息：",
    allowOnce: "允许一次",
    updateDownloadedBody: "想重启时再重启，不会自动重启。",
    updateAvailableBody: "此安装无法自行更新。请从发布页获取新版本。",
    whatsNew: "新变化",
    readMore: "阅读更多",
    later: "稍后"
  },
  quit: {
    title: "现在退出？",
    runningOne: "还有 1 个代理在运行",
    runningMany: "还有 {{count}} 个代理在运行",
    body: "退出会结束所有正在运行的会话，并丢弃它们在内存中未保存的进度。会话退出时，其中的对话也会丢失。",
    tip: "下班时间是安全的退出方式：协调者让每个代理提交工作并保存记忆，所有人确认后应用自行关闭。不会丢失任何内容。",
    keep: "让它们继续运行",
    closingTime: "下班时间",
    kill: "终止并退出",
    killing: "正在退出",
    errorStart: "下班时间无法启动。",
    ctWorking: "正在收尾",
    ctSlow: "仍在收尾",
    ctDone: "已保存。明天见",
    ctBody: "协调者已宣布下班时间。每个代理停下手头的工作，保存记忆并回报。只有在协调者确认不会丢失任何内容后，应用才会关闭。",
    ctDoneBody: "每个代理都已保存记忆，协调者已确认关闭。应用马上自行关闭。",
    ctProgress: "{{acked}} / {{total}} 个代理已确认",
    ctWaitingGod: "等待协调者",
    ctNone: "没有运行中的代理。等待协调者",
    ctSlowHint: "这需要一些时间。某个代理可能正在压缩上下文或深陷工具调用。可以继续等待，或强制退出并接受数据丢失。",
    ctCancel: "取消，回去工作",
    ctForce: "立即强制退出",
    killAll: "全部终止并退出",
    killBody: "全部终止并退出会立刻结束所有正在运行的代理会话。代理在内存中尚未保存的内容会丢失。",
    killKeeps: "已保存的一切都会保留：任务、记忆、文件，以及磁盘上已有的对话记录。随后应用关闭。"
  },
  boss: {
    label: "协调者昵称",
    hint: "你的协调者发出的每条消息都会显示这个名字，队友的智能体也可以用它来发送消息。它在你的组织内必须唯一。",
    placeholder: "一个团队认得出的名字",
    save: "保存",
    saved: "已保存",
    needed: "你的协调者需要一个团队里还没有人用过的名字。",
    taken: "已被占用，请另选一个。",
    checking: "检查中",
    offline: "已保存在本机。重新连接后队友即可看到。",
    unsupported: "已保存在本机。我们下次服务器更新后，队友就能看到。",
    yours: "你的协调者",
    err: {
      empty: "请输入名字。",
      short: "至少两个字符。",
      long: "最多二十四个字符。",
      chars: "只能使用字母、数字、空格、句点和撇号。"
    }
  },
  name: {
    label: "你的名字",
    hint: "队友会在你的消息旁边和团队名单上看到这个名字。",
    placeholder: "团队认识你的那个名字",
    save: "保存",
    saved: "已保存",
    cleared: "已清除。队友会改为看到这台机器的名字。",
    needed: "队友还看不到你的名字，目前显示的是这台机器的名字。",
    certificate: "Munder Difflin 无法验证与我们服务器的安全连接。请检查这台电脑的日期和时间。如果日期和时间正确，请让管理你的网络或安全软件的人允许访问 {{host}}，然后重试。",
    offline: "无法连接你的团队，未保存任何内容。等这台机器恢复联网后再试一次。",
    unsupported: "我们下次服务器更新后，团队就能看到它。",
    err: {
      length: "最多八十个字符。"
    }
  },
  updates: {
    state: {
      current: "已是最新",
      available: "有可用更新",
      downloading: "正在下载",
      ready: "可安装",
      checking: "正在检查",
      failed: "检查失败"
    },
    whatsNew: "更新内容",
    byHand: "手动安装"
  },
  market: {
    tabsLabel: "能力视图",
    tab: {
      market: "市场",
      installed: "已安装",
      agents: "谁有什么"
    },
    search: "搜索市场",
    filterLabel: "类型",
    filter: {
      all: "全部",
      skill: "技能",
      mcp: "MCP",
      tool: "引擎",
      plugin: "插件"
    },
    group: {
      workspace: "工作区本身",
      engineering: "代码与工程",
      documents: "文档与写作",
      design: "设计与媒体",
      research: "查阅与调研",
      cloud: "云与部署",
      security: "安全",
      engines: "可运行智能体的引擎"
    },
    kind: {
      skill: "技能",
      mcp: "MCP 服务器",
      tool: "引擎",
      plugin: "插件"
    },
    install: "安装",
    installing: "安装中",
    turnOn: "开启",
    turningOn: "开启中",
    installed: "已安装",
    on: "已开启",
    chooseAgents: "选择智能体",
    openFolder: "打开文件夹",
    copyCommand: "复制命令",
    learnMore: "了解更多",
    noMatch: "目录中没有匹配项。",
    installedToast: "已安装 {{name}}。",
    installFailed: "无法安装 {{name}}。",
    onToast: "{{name}} 已默认对所有智能体开启。",
    onFailed: "无法开启 {{name}}。",
    copiedToast: "已复制。粘贴到某个智能体的终端里。",
    skillNote: "安装会把技能放进本机的 Claude Code 技能文件夹。该引擎上的每个智能体在下次启动时都会取到它。",
    mcpNote: "开启服务器会设置工作区默认值。用“选择智能体”只给某一个智能体。",
    engineNote: "应用不会替你安装引擎。复制命令，在你自己的终端里运行，然后到设置里检查本机。",
    pluginNote: "插件在 Claude Code 会话内安装。复制命令，然后粘贴到某个智能体的终端里。",
    installedSkills: "本机上的技能",
    installedMcp: "已开启的 MCP 服务器",
    manageSkills: "管理技能",
    scanning: "正在读取本机",
    empty: {
      title: "尚未安装任何东西",
      lead: "本机上没有找到技能，也没有开启任何 MCP 服务器。应用能替你安装的东西都在市场里。",
      s1: "打开“市场”标签页。",
      s2: "选一个技能并点击安装。它会落在本机的 Claude Code 技能文件夹里。",
      s3: "开启一个 MCP 服务器，让每个智能体都拿到同一个工具。",
      s4: "回到这里，看看你有什么、谁在用。",
      action: "打开市场"
    },
    hero: {
      title: "由我们维护的目录",
      chip: "精选",
      lead: "这里的每个技能、MCP 服务器、引擎和插件都针对当前版本核验并持续维护。安装走应用自带的通道，应用无法安装的会直接给出所需命令。打开连接可接入外部服务，用角色套件可一次为智能体授予整个角色的能力。"
    }
  },
  voice: {
    noKey: "听写需要一个免费的 Groq API 密钥。点击即可添加。",
    title: "在这里口述。点击，或按住 Option 键 ⌥。",
    stop: "停止并转写",
    transcribing: "转写中",
    busy: "另一段录音正在进行",
    hintLabel: "如何开启语音输入？",
    setupTitle: "设置语音输入",
    lead: "用说的代替打字。由 Groq 转写，其免费额度足以覆盖，无需绑卡，不产生费用。",
    s1: "在此免费创建密钥：",
    s2: "粘贴到下面并保存",
    s3: "点击麦克风然后说话",
    shortcut: "也可以单独按住 Option 键 ⌥ 片刻，然后松开。文字会落在这个输入框里，发送前可以先读一遍；Option 与其他键的组合仍会原样传给终端。",
    holdHint: "按住 {{key}}",
    openSettings: "打开语音设置",
    keySaved: "密钥已保存。麦克风已就绪。",
    keyFailed: "无法保存密钥。"
  },
  upgrade: {
    network: "网络",
    networkBody: "同事，以及你的助理交给他们助理的工作。跨机器的每一次传递都由你批准。",
    knowledge: "团队知识",
    knowledgeBody: "整个团队的助理共同读取并补充的一个大脑。"
  },
  plan: {
    pro: "PRO 方案",
    max: "Max 方案",
    daysLeft_one: "{{plan}}，剩余 {{count}} 天。{{date}} 结束。",
    daysLeft_other: "{{plan}}，剩余 {{count}} 天。{{date}} 结束。"
  },
  switchTeams: {
    lead: "此应用将转到你团队的方案。",
    proNote: "你的 PRO 方案会继续生效，直到你在账户页面取消。",
    generate: "生成邀请码",
    generateNote: "没有邀请码？这会在浏览器中打开 {{console}}。",
    cancel: "取消",
    done: "完成"
  },
  boot: {
    restoring: "正在恢复你的智能体…（还剩 {{count}} 个）",
    note: "正在从上次中断处重新连接每个会话。",
    skip: "不再等待，直接进入"
  },
  rail: {
    askedYou: "问了你",
    crashed: "已崩溃",
    crashedWith: "{{code}}，{{age}}前",
    finished: "已完成",
    newFrom: "来自 {{name}} 的 {{count}} 条新消息",
    nowHead: "{{name}} 正在",
    ticketAssignee: "分配给 {{name}}",
    ticketDepends: "等待的卡片：{{count}}",
    ticketCreated: "创建于 {{age}} 前",
    ticketAsks: "问你：{{q}}",
    noSession: "无会话",
    contextPct: "上下文 {{pct}}%",
    oneOnOne: "1:1",
    oneOnOneTitle: "你独占 1:1，协调者不会介入",
    noteAdd: "添加备注",
    noteEdit: "编辑备注",
    notePlaceholder: "私人备注，只有你能看到。",
    noteHint: "Enter 换行 · ⌘ Enter 保存 · Esc 取消",
    save: "保存",
    cancel: "取消",
    noteSaved: "备注已保存",
    noteRemoved: "备注已删除",
    renameFailed: "无法重命名",
    menu: {
      open: "打开",
      message: "发消息…",
      hold: "保持 1:1",
      release: "释放 1:1",
      rename: "重命名",
      archive: "归档",
      moveUp: "上移",
      moveDown: "下移",
      exportFile: "导出为文件…",
      updateFromFile: "从文件更新…"
    },
    dragToMove: "拖动以移动 {{name}}",
    drop: {
      out: "松开即可在{{office}}运行{{name}}",
      back: "松开即可将{{name}}带回{{office}}"
    },
    dragProject: "拖动以上下移动 {{name}} 项目",
    resize: "调整侧边栏宽度",
    resizeTitle: "拖动以更改侧边栏宽度。双击恢复默认。"
  },
  askMe: {
    sectionLabel: "{{name}} 正在等你回答的问题",
    answerThis: "在这里回答",
    answer: "回答",
    loading: "正在读取任务看板…",
    dismissAll: "全部忽略",
    dismissAllConfirm: "忽略全部 {{count}} 个待回答的问题？它们仍作为记录留在各自的卡片上。",
    dismissedAll: "已忽略 {{count}} 个问题。",
    dismissAllFailed: "{{total}} 个中有 {{count}} 个未能忽略，它们仍在等待回答。",
    dismissing: "正在忽略…",
    cancel: "取消",
    answerWith: "回答：{{choice}}",
    noneMine: "{{name}} 没有要问你的问题。",
    seeAll: "查看全部 {{count}} 个"
  },
  agentTasks: {
    search: "搜索此智能体的任务",
    statusLabel: "状态",
    windowLabel: "时间",
    window: {
      today: "今天",
      week: "本周",
      month: "本月",
      all: "全部时间"
    },
    when: {
      done: "{{when}}完成",
      started: "开始于 {{when}}",
      asked: "受阻，{{when}}向你提问",
      blocked: "受阻，{{when}}",
      added: "添加于 {{when}}"
    },
    empty: "{{name}} 还没有任务"
  },
  files: {
    note: "每个文件都以带密码的链接发送，只能下载一次，24 小时内有效，并且需要本应用保持打开。",
    remove: "移除 {{name}}",
    checking: "检查中",
    stillChecking: "请稍候，文件还在检查中。",
    sendBlocked: "有一个文件无法发送。请先移除它，再发送。",
    tooMany: "一条消息最多附加 {{max}} 个文件或文件夹。",
    error: {
      notAbsolute: "无法读取",
      notAFile: "不是文件或文件夹",
      unreadable: "无法读取",
      tooBig: "超过 100 MB",
      tooManyEntries: "超过 5000 项",
      tooMany: "打开的链接太多",
      noServer: "无法生成链接",
      noTunnel: "无法生成链接"
    },
    size: {
      bytes: "{{n}} 字节",
      kb: "{{n}} KB",
      mb: "{{n}} MB",
      gb: "{{n}} GB"
    },
    until: "有效至 {{when}}",
    state: {
      waiting: "等待下载",
      downloaded: "已下载",
      expired: "已过期",
      stopped: "已停止",
      locked: "已停止"
    },
    lockedTitle: "密码错误次数太多，已停止",
    stop: "停止",
    stopTitle: "立即停止这个链接。文件仍然留在你的电脑上。",
    stopped: "链接已停止",
    stoppedAll: "所有链接已停止",
    downloading: "正在下载",
    open: "打开",
    openTitle: {
      editor: "在编辑器中打开"
    },
    tryAgain: "重试",
    cleared: "已在 7 天后移除",
    showIn: {
      darwin: "在访达中显示",
      win32: "在资源管理器中显示",
      other: "在文件夹中显示"
    },
    dlError: {
      gone: "这个链接已失效。请让 {{name}} 重新发送文件。",
      password: "密码不对。请让 {{name}} 重新发送文件。",
      busy: "该文件正在别处下载。请一分钟后再试。",
      unreachable: "对方的电脑没有响应。请让 {{name}} 保持应用打开，然后重试。",
      tooBig: "文件太大，无法保存。",
      badLink: "这个链接看起来不对，所以没有打开。",
      failed: "下载没有完成。请重试。"
    },
    sharing: "共享中 {{n}}",
    sharingTitle: "这台电脑上开着的链接：文件和页面",
    popTitle: "开着的链接",
    to: "发给 {{name}}",
    stopAll: "全部停止",
    popNote: "文件链接只能下载一次。页面在时间用完之前一直开着。退出应用会停止所有链接。",
    toastDownloaded: "{{name}} 已被下载，它的链接已失效。",
    toastExpired: "{{name}} 没有按时被下载，它的链接已失效。",
    toastLocked: "{{name}} 的密码错误次数太多，它的链接已停止。",
    page: "页面",
    pageOnce: "页面，只能打开一次",
    "for": {
      people: "给人看",
      agents: "给智能体看",
      both: "给人和智能体看"
    },
    toastPageEnded: "页面 {{name}} 已结束，它的链接已失效。"
  },
  teammate: {
    tabs: "{{name}}：聊天和设置",
    tab: {
      chat: "聊天",
      settings: "设置"
    },
    openSettings: "设置",
    openSettingsTitle: "打开 {{name}} 的设置",
    chat: {
      yourAgent: "你的代理",
      theirAgent: "{{name}} 的代理",
      empty: "和 {{name}} 还没有消息。在下面写第一条。",
      loadFailed: "无法读取这个聊天。",
      retry: "重试",
      sendFailed: "消息没有发出。请重试。",
      typed: "{{n}} / {{max}} 个字符",
      copy: "复制这条消息",
      copyFailed: "无法复制这条消息。",
      share: "把这条消息分享给你的一个代理",
      refuseEmpty: "请先写一条消息。",
      refuseLong: "请把消息缩短到 {{max}} 个字符以内，其余内容用文件链接分享。"
    },
    share: {
      title: "分享给代理",
      agent: "代理",
      noAgents: "没有可以分享的代理。请先添加一个。",
      instruction: "代理要做什么",
      instructionPlaceholder: "说明要怎样处理这条消息",
      instructionHint: "可以留空。这样代理会被告知去处理这条消息。",
      send: "分享",
      shared: "已分享给 {{name}}"
    }
  },
  mateSettings: {
    saveFailed: "没有保存成功。请重试。",
    unread: "无法读取这项设置。",
    retry: "重试",
    between: {
      title: "你和 {{name}} 之间",
      they: {
        off: "{{name}} 的消息会在“请求”中等你允许",
        listen: "{{name}} 可以：给你指定的代理发消息，它们不回复",
        converse: "{{name}} 可以：与你指定的代理对话",
        open: "{{name}} 可以：与你指定的代理对话，并给它们派活",
        custom: "{{name}} 可以：自定义的权限组合"
      },
      you: {
        off: "你不能给对方的代理发消息",
        listen: "你可以：给对方指定的代理发消息，它们不回复",
        converse: "你可以：与对方指定的代理对话",
        open: "你可以：与对方指定的代理对话，并给它们派活",
        custom: "你可以：自定义的权限组合",
        held: "你的消息要等 {{name}} 允许后才会送达"
      },
      closing: "你的状态“{{status}}”正在关闭这一项。"
    },
    can: {
      title: "{{name}} 可以做什么",
      line: "只对 {{name}} 生效。你的状态仍然优先。",
      same: "和所有人一样（{{word}}）",
      sameLine: "你为所有人修改时，它也会跟着变。"
    },
    answer: {
      title: "谁来回复 {{name}}",
      line: "接收 {{name}} 每条消息的智能体。",
      follow: "和所有人一样",
      sameAs: "和所有人一样（{{who}}）",
      fromTemplate: "来自模板 {{name}} 的临时工",
      notRunningOption: "{{name}}（未运行）",
      fallback: "如果它没有运行，{{godName}} 会接收消息。",
      agentGone: "{{name}} 没有运行，在它恢复之前由 {{godName}} 接收这些消息。",
      templateGone: "这台机器上已经没有那个模板，所以由一名普通临时工接收这些消息。",
      templatesUnread: "无法读取已保存的模板，所以没有列出。"
    },
    instructions: {
      title: "{{name}} 消息的指示",
      hint: "在 {{name}} 的每条消息之前交给回复者。最多 {{max}} 个字符。",
      placeholder: "例如：可以回答问题，但绝不为这个人改代码。",
      cut: "只保留了前 {{max}} 个字符。"
    }
  },
  teamSettings: {
    title: "团队设置",
    invite: "邀请成员",
    saveFailed: "没有保存成功。请重试。",
    custom: "当前是自定义组合。选择一项来替换它。",
    customWord: "自定义组合",
    status: {
      title: "你的状态",
      line: "现在对所有人生效。它优先于这里的其他所有设置。",
      hours: "设置时段",
      open: {
        name: "有空",
        line: "由下面的设置决定。"
      },
      converse: {
        name: "只收发消息",
        line: "消息双向往来。队友发来的任何内容都不会在这里启动工作。"
      },
      listen: {
        name: "只听",
        line: "你会收到消息。你的智能体不会写给队友。"
      },
      off: {
        name: "请勿打扰",
        line: "什么都不发出。队友的消息或请求会在“请求”中等你处理。"
      }
    },
    can: {
      title: "队友可以做什么",
      line: "适用于所有没有单独设置的人。",
      off: {
        name: "什么都不能",
        line: "对方的消息和请求会在“请求”中等你允许。你的消息不会发给对方。"
      },
      listen: {
        name: "给我发消息",
        line: "他们的智能体可以写给你。你的不会回复。"
      },
      converse: {
        name: "和我对话",
        line: "消息双向往来。工作请求会在“请求”里等你批准。"
      },
      open: {
        name: "请求工作",
        line: "消息双向往来，他们的请求会直接在这里启动工作，不用问你。"
      },
      useTeam: "使用团队默认设置"
    },
    answer: {
      title: "谁来回复队友",
      line: "接收队友每条消息的智能体，除非那个人有单独的设置。",
      limit: "它只能做“{{setting}}”允许的事。",
      fallback: "如果它没有运行，{{godName}} 会接收消息。Slack 消息使用同一个选择。",
      unread: "无法读取这项设置。"
    },
    people: {
      title: "成员",
      line: "打开某个人，设置他能做什么以及谁来回复他。",
      canDefault: "{{line}}（你的默认设置）",
      open: "打开 {{name}} 的设置",
      emptyAdmin: "在控制台生成邀请码，交给要加入的人。对方加入后，其设备会显示在这里。"
    },
    manage: {
      title: "管理团队",
      line: "邀请、席位和移除都在浏览器中的控制台里完成。"
    }
  },
  saveBar: {
    unsaved: "有未保存的更改",
    notSaved: "未保存",
    save: "保存",
    saving: "正在保存…",
    discard: "放弃更改",
    saved: "设置已保存。",
    leaveTitle: "保存更改吗？",
    leaveBody: "此页面上有些设置尚未保存。请保存，或放弃更改后继续。"
  },
  agentFile: {
    section: "代理文件",
    "export": "导出",
    update: "从文件更新",
    hint: "一个文件装下这个代理。可以把它交给任何人，也可以打开一个文件来更改这个代理。",
    exportTitle: "导出 {{name}}",
    exportSub: "选择要放进去的内容。鼠标移到标签上看详情。密钥和凭据绝不放进去。",
    partsHeading: "放进文件的内容",
    parts: {
      configs: {
        title: "配置",
        travels: "职责、目标、外观、引擎、模型、标志、独立工作树、Token 上限，以及你的连接的名称。绝不包含密钥。绝不包含文件夹路径。"
      },
      mcpServers: {
        title: "MCP 服务器",
        travels: "目录中的服务器只带 ID。自定义服务器带它的命令，以及它读取的密钥的名称，绝不带密钥的值。"
      },
      skills: {
        title: "技能",
        travels: "目录中的技能只带 ID。手写技能带它的文本文件。"
      },
      memories: {
        title: "记忆",
        travels: "规则、笔记和交接文件，都以文本形式带上。会话历史留在这里。"
      },
      automations: {
        title: "自动化",
        travels: "指向这个代理的定时任务和 Webhook。它们到达时是关闭的，Webhook 会在对方那边得到一个新密钥。"
      },
      permissions: {
        title: "权限",
        travels: "启动命令行上的权限标志。打开文件的人必须先勾选，它们才会生效。"
      },
      cardNotes: {
        title: "卡片备注",
        travels: "这个代理卡片上的备注。"
      },
      catalog: {
        title: "目录推荐"
      }
    },
    memoriesWarning: "笔记里可能有私人内容。分享这个文件之前请先读一遍。",
    extraSkills: "更多手写技能",
    extraSkillsHint: "保存在这个代理自己的文件夹之外。不选就不会放进去。",
    extraPicked: "已选 {{n}} 个",
    extraAll: "全选",
    extraNone: "全部取消",
    tipPutIn: "点击放进文件。",
    tipLeaveOut: "已在文件中。点击移出。",
    scopeUser: "你的",
    scopeProject: "项目",
    aboutHeading: "关于这个文件",
    about: "用途",
    aboutPlaceholder: "给打开它的人写一句话",
    author: "来自",
    authorPlaceholder: "你的名字，如果想写进文件的话",
    fileHeading: "文件",
    fileName: "名称",
    reading: "正在读取代理…",
    size: "大小",
    sizeOf: "{{size}}，上限 {{max}}",
    tooBig: "这个文件超过了上限，之后无法再打开。请取消勾选一个部分。",
    holdsNothing: "这个部分没有可以放进文件的内容。",
    leftOut: "未放入",
    showFile: "显示整个文件",
    hideFile: "隐藏文件",
    yes: "是",
    no: "否",
    holds: {
      role: "职责",
      goal: "目标",
      look: "外观",
      engine: "引擎",
      model: "模型",
      flags: "标志",
      capabilities: "能力",
      isolate: "独立工作树",
      tokenLimit: "Token 限额",
      connections: "连接",
      catalogServers: "目录服务器",
      customServers: "自定义服务器",
      catalogSkills: "目录技能",
      customSkills: "手写技能",
      skillFiles: "技能文件",
      rules: "规则，字符数",
      notes: "笔记，字符数",
      handoff: "交接文件，字符数",
      schedules: "定时任务",
      webhooks: "Webhook",
      permissionFlags: "权限标志",
      permissionEngine: "适用引擎",
      note: "卡片备注，字符数"
    },
    saveFile: "保存文件",
    copy: "复制",
    saveTemplate: "保存为模板",
    saved: "文件已保存。",
    saveFailed: "无法保存文件。",
    copied: "已复制。可以粘贴到任何地方。",
    copyFailed: "无法复制文件。",
    exportFailed: "无法读取这个代理。",
    templateTitle: "把 {{name}} 保存为模板",
    templateSub: "模板就是你留存的一份代理文件。",
    templateName: "模板名称",
    templateAbout: "用途",
    templateTicks: "没有人在屏幕前时，也可以用这个模板创建代理。它只会得到你在这里勾选的内容，别的都没有。",
    templateNameMissing: "给模板起个名字。",
    templateSave: "保存模板",
    saving: "保存中…",
    templateSaved: "已保存到你的模板。",
    templateFailed: "无法保存模板。",
    back: "返回",
    review: {
      heading: "这个文件会更改什么",
      count: "已勾选 {{ticked}} / {{total}}",
      loading: "正在读取文件…",
      empty: "这个文件不会更改这里的任何内容。",
      planFailed: "无法确定这个文件会更改什么。",
      now: "现在",
      fromFile: "来自文件",
      nothingNow: "无",
      runsCode: "会运行代码",
      readFirst: "先阅读",
      nextStart: "下次启动",
      nextStartNote: "标有“下次启动”的行会在代理下次启动时生效。",
      inForm: "在上面的表单中",
      formNote: "这些内容在上面的表单里。请在那里修改。",
      lineNote: "添加代理时，你在这里勾选的标志会取代启动命令行上原有的标志。",
      runsCodeNote: "这一项会运行命令，或放宽代理可以做的事。在你勾选之前它保持关闭。请先把它全部读完。",
      missing: "这个办公室没有：{{names}}",
      accept: "接受：{{label}}",
      showDetail: "显示全部内容",
      hideDetail: "隐藏"
    },
    source: {
      fromFile: "从文件",
      fromTemplate: "从模板",
      opening: "正在打开…",
      hint: "文件会填好表单，并列出它还会添加的其他内容。在你点击“添加代理”之前，什么都不会启动。",
      openFailed: "无法打开那个文件。",
      loaded: "来自 {{source}}",
      oldFormat: "旧版 hire 文件",
      clear: "移除文件"
    },
    templates: {
      heading: "我的模板",
      loading: "正在读取你的模板…",
      loadFailed: "无法读取你的模板。",
      empty: "还没有模板。打开一个代理，点击“导出”，再点击“保存为模板”。",
      pick: "使用",
      builtIn: "内置",
      remove: "移除",
      removeConfirm: "再次点击以移除",
      removeFailed: "无法移除模板。"
    },
    add: {
      filled: "表单已按这个文件填好。你可以随意修改。",
      applyFailed: "无法应用这个文件，所以什么都没有启动。",
      stillReading: "文件还在读取中。请稍后再点击“添加代理”。",
      skipped: "已跳过文件中的部分内容。{{reasons}}",
      picksQueued: "已请 {{name}} 安装：{{names}}。"
    },
    card: {
      heading: "这个文件里的更多内容",
      hintAdd: "勾选这个代理应获得的内容。默认一项都不勾选。选择一个名称即可查看它的作用。",
      hintUpdate: "勾选要更改的内容。选择一个名称即可查看代理现在的设置和文件带来的内容。",
      nextStart: "其中一些会在代理下次启动时生效。选择一个名称即可查看是哪些。",
      needsKey: "需要密钥",
      here: "此处已设置",
      notHere: "此处未设置",
      readAbout: "查看 {{name}} 的详情",
      connectionWhat: "在制作这个文件的地方，代理用过这个连接。文件只写明它的名称，从不携带它的密钥。",
      connectionId: "它的 ID：{{id}}",
      connectionNeeds: "它需要：{{what}}",
      connectionWhere: "它在「集成」的「智能体使用的应用」中。",
      keyWhere: "密钥填在「集成」、密钥与凭据、添加密钥 中，名称与上面写的一致。",
      openSource: "打开来源",
      promptHint: "复制一条可发给任意代理的消息。它会一步步带你添加这里需要的内容。消息里只有名称，从不包含密钥。",
      copyPrompt: "复制提示词",
      copied: "已复制。粘贴给任意代理即可。",
      copyFailed: "无法访问剪贴板。",
      groupPlugins: "插件",
      groupTools: "工具",
      groupUnlisted: "不在本应用的目录中",
      picksHint: "新代理会收到一条消息，请它安装你勾选的内容。应用本身不运行任何东西。",
      pickUnreviewed: "已收录，未经我们审核",
      pickUnlisted: "不在本应用的目录中",
      pickUnlistedNote: "本应用的目录没有收录它，所以无法在这里请求安装。更新的目录可能会收录它。",
      pickBy: "制作方：{{maker}}",
      pickWhy: "为什么适合这个代理"
    },
    flagsOtherEngine: "文件里的权限标志是为另一个引擎写的。它们没有被采用。",
    flagsRefused: "这些标志无法加到启动命令行上：{{flags}}",
    updateTitle: "从文件更新 {{name}}",
    updateSub: "在你点击“应用”之前，什么都不会改变。",
    updateSubDone: "以下是已写入的内容。",
    chooseHint: "打开一个代理文件，或选择一个模板。写入任何内容之前，你都会先看到每一项更改。",
    apply: "应用已勾选的 {{n}} 项",
    nothingTicked: "请至少勾选一项更改。",
    confirmTitle: "把已勾选的内容应用到 {{name}}？已勾选：{{n}} 项。",
    confirmRunsCode: "已勾选的更改里，有 {{n}} 项会运行代码，或放宽这个代理可以做的事。",
    confirmYes: "是，应用",
    applying: "应用中…",
    applyFailed: "无法应用这个文件。",
    result: {
      nothing: "没有写入任何内容。这些内容这个代理都已经有了。",
      applied: "已应用",
      card: "卡片上",
      skipped: "已跳过",
      renameFailed: "名称没有更改。{{error}}",
      lineNow: "现在的启动命令行",
      isolateLeft: "工作树设置没有改动。它在添加代理时设定。",
      waits: "其中一部分会在 {{name}} 下次启动时生效。请在它的详情面板中重启它。"
    },
    wrote: {
      name: "名称",
      role: "职责",
      goal: "目标",
      look: "外观",
      engine: "引擎",
      model: "模型",
      line: "启动命令行",
      note: "卡片备注"
    }
  },
  browser: {
    heading: "浏览器",
    lead: "这台电脑上的每个智能体都可以使用一个共享的浏览器窗口 Munder Difflin Browser，你也可以用。它有自己的配置文件：从不使用你自己的 Chrome、其中的密码和登录。",
    guard: "遇到下载、付款或登录页面时，智能体会先停下来询问。",
    firstUse: "首次使用时安装，约 215 MB：Vercel Labs 的 agent-browser 和 Google 的 Chrome for Testing。每个下载在使用前都会校验。",
    notInOffice: "你的{{office}}中还没有浏览器。这台电脑上的智能体可以使用。",
    install: "立即安装",
    open: "打开浏览器",
    switchNote: "开关立即生效。智能体的指令在它下次启动时更新。",
    agentOn: "使用浏览器",
    agentOff: "已关闭",
    state: {
      notInstalled: "尚未安装",
      installing: "正在安装",
      installingMb: "正在安装，{{done}} / {{total}} MB",
      installed: "已安装",
      opening: "正在打开",
      ready: "已打开",
      failed: "需要重试",
      unsupported: "这台电脑暂不支持"
    }
  },
  catalog: {
    tab: {
      templates: "代理模板"
    },
    hero: {
      eyebrow: "代理模板",
      title: "从一个已经配置好的代理开始",
      lead: "模板是一个文件，装着代理的职责、技能、服务器和规则。下载它，用它创建一个代理，或用它更新你已有的代理。",
      count: "应用里的现成代理：{{count}} 个。",
      cta: "打开代理模板"
    },
    search: "搜索目录",
    shown: "{{shown}} / {{total}}",
    clear: "清除筛选",
    kindLabel: "类型",
    filter: {
      all: "全部",
      mcp: "MCP 服务器",
      skill: "技能",
      plugin: "插件",
      tool: "工具",
      other: "其他应用",
      featured: "精选"
    },
    builtIn: {
      title: "内置",
      chip: "内置",
      note: "内置：随应用提供，这台电脑和 Cloud Office 里的每个智能体都有。无需安装。"
    },
    featured: {
      title: "精选",
      seeAll: "查看全部 {{n}} 个"
    },
    purposeLabel: "用途",
    purposeAll: "全部用途",
    engineLabel: "引擎",
    engineAll: "全部引擎",
    risk: {
      low: "低风险",
      medium: "中风险",
      high: "高风险",
      unreviewed: "未审核"
    },
    reviewedOnly: "只看已审核",
    jumpLabel: "跳到字母",
    loading: "正在读取目录…",
    failedTitle: "无法读取目录",
    failedLead: "读不出来之前，什么都不会列出。再试一次。",
    emptyTitle: "目录是空的",
    emptyLead: "当前版本没有可显示的列表。再试一次，或更新应用。",
    retry: "重试",
    checkedOn: "列表检查日期：{{day}}。",
    dropped: "未通过检查、没有显示的行：{{count}}。",
    kind: {
      "mcp-server": "MCP 服务器",
      skill: "技能",
      "skill-pack": "技能包",
      plugin: "插件",
      "subagent-set": "子智能体组",
      "hook-pack": "钩子包",
      "status-line": "状态行",
      tool: "工具",
      agent: "智能体引擎",
      app: "应用"
    },
    tier: {
      "first-party": "第一方",
      vendor: "厂商",
      community: "社区"
    },
    engine: {
      any: "任意引擎",
      every: "这里列出的全部引擎"
    },
    signIn: {
      none: "无",
      key: "密钥",
      oauth: "在网页上登录"
    },
    ships: {
      instructions: "仅指令",
      scripts: "脚本",
      hooks: "钩子",
      "bundled-server": "在本机运行的服务器",
      "hosted-server": "托管服务器",
      binary: "程序",
      unknown: "未知"
    },
    detail: {
      maker: "制作者",
      kind: "类型",
      purposes: "用途",
      worksWith: "适用于",
      signIn: "登录",
      secrets: "密钥名称",
      ships: "它附带什么",
      licence: "许可证",
      health: "健康状况",
      lastRelease: "上次发布",
      lastPush: "上次推送",
      pinned: "已检查的版本",
      checkedAt: "检查日期",
      id: "标识",
      source: "来源"
    },
    archived: "已归档",
    notChecked: "未检查",
    openSource: "打开来源",
    notReviewed: "已收录，我们未审核",
    notReviewedLead: "我们这里没人打开过这个条目。安装前先读它的来源。应用不会为它运行任何东西。",
    whoHeading: "谁会拿到它",
    localLead: "安装会默认对所有智能体开启这个服务器。上面的开关只为某一个智能体设置。",
    localMissing: "当前版本自己的列表里没有这个服务器。手动按步骤操作，或更新应用。",
    manualHeading: "手动安装",
    manualNone: "步骤在来源里。",
    stepsLead: "安装会在本机按这个顺序运行这些步骤。先读一遍。",
    where: {
      title: "安装在哪里",
      hereBuiltIn: "内置。这台电脑上的每个智能体都有。",
      hereInstalled: "已安装。这台电脑上的智能体可以使用。",
      hereNot: "这台电脑上未安装。安装会在这里运行下面的步骤。",
      hereByHand: "这台电脑上未安装。请按下面的方法手动设置，或交给一个智能体。",
      cloudInstalled: "已安装在你的{{office}}中。它的所有智能体都能使用。",
      cloudNot: "你的{{office}}中未安装。安装会在那里为它的所有智能体运行这些步骤。",
      cloudByHand: "你的{{office}}中未安装。请让那里的一个智能体来设置。",
      cloudUnread: "尚未读取。你的{{office}}醒着时才会读取。",
      cloudDone: "{{name}}已安装在你的{{office}}中。",
      cloudFailed: "在你的{{office}}中的安装没有完成。"
    },
    stepsLeadOffice: "安装会在你的{{office}}中按这个顺序运行这些步骤，供它的所有智能体使用。先读一遍。",
    notInOffice: "无法在你的{{office}}中安装：它没有适用于该办公室所在机器的安装步骤。它的来源页面可能有其他设置方法。",
    inOfficeImage: "你的{{office}}自带这个工具。它的智能体现在就能使用，无需安装。",
    folderLead: "安装会把这个文件夹复制到本机的 Claude Code 技能文件夹。",
    busyElsewhere: "另一个安装正在运行。等它结束。",
    outputHeading: "它输出的内容",
    failed: "安装没有成功。",
    promptHeading: "把这段粘贴给任意智能体",
    promptNoDoor: "这个条目没有“安装”按钮。任何智能体都能按这段提示词安装它。",
    promptFailed: "任何智能体都能按这段提示词完成安装。",
    copyPrompt: "复制提示词",
    promptCopied: "已复制。粘贴给某个智能体。",
    copyFailed: "无法复制。",
    send: {
      agent: "智能体",
      button: "在这个智能体中安装",
      sent: "已放入 {{name}} 的消息队列。",
      already: "它已经在 {{name}} 的消息队列里了。",
      failed: "没能放入 {{name}} 的消息队列。请再试一次。",
      noAgents: "还没有可以发送的智能体。请先添加一个。"
    },
    uninstall: {
      heading: "卸载",
      button: "卸载",
      confirm: "再按一次即卸载",
      armed: "还没有删除任何东西。",
      busy: "正在卸载…",
      skillLead: "卸载会从本机删除这个文件夹，之后任何智能体都不会再获得这个技能。你的智能体和它们的其他工作都会保留。",
      localLead: "卸载会为工作区和每个智能体关闭这个服务器。本机上不会删除任何东西，你的智能体和它们的其他工作都会保留。点击“安装”可以重新开启。",
      bundled: "这个技能随应用一起提供，所以会保留。没有可以卸载的内容。",
      promptLead: "应用看不到本机上是否装有它，也没有安全的方法移除它。如果你装了它，任何智能体都能按提示词卸载它。",
      showPrompt: "显示卸载提示词",
      promptFailed: "任何智能体都能按这段提示词完成卸载。",
      send: "在这个智能体中卸载",
      done: "{{name}} 已卸载。",
      doneToast: "已卸载 {{name}}。",
      failed: "卸载没有成功。"
    },
    discretion: "是否使用{{thing}}由你自行判断。请确认它来自你信任的供应商。",
    thing: {
      "mcp-server": "这个 MCP 服务器",
      skill: "这个技能",
      "skill-pack": "这个技能包",
      plugin: "这个插件",
      "subagent-set": "这个子智能体组",
      "hook-pack": "这个钩子包",
      "status-line": "这个状态行",
      tool: "这个工具",
      agent: "这个智能体引擎",
      app: "这个应用"
    },
    installedEmpty: {
      title: "本机还没有安装任何东西",
      lead: "本机上你的代理能用的每个技能、MCP 服务器、插件和工具都列在这里，你从市场安装的也一样。",
      s1: "打开“市场”标签页。",
      s2: "在栏里选一个类型，再打开一项。",
      s3: "点击“安装”，再回到这里。"
    },
    local: {
      lead: "目录里没有这个技能。下面是这台电脑上关于它的信息。",
      noDescription: "这个技能没有说明它做什么。",
      engine: "引擎",
      where: "安装位置",
      folder: "文件夹",
      foundIn: "所在项目",
      agents: "智能体"
    },
    installedTab: {
      search: "搜索已安装的内容",
      refresh: "刷新",
      reading: "正在读取",
      heading: {
        all: "本机上的全部内容",
        skill: "本机上的技能",
        mcp: "本机上的 MCP 服务器",
        plugin: "本机上的插件",
        tool: "本机上的工具"
      },
      none: {
        all: "本机上什么也没找到。",
        skill: "本机上没有找到技能。",
        mcp: "本机上没有找到 MCP 服务器。",
        plugin: "本机上没有找到插件。",
        tool: "本机上没有找到工具。"
      },
      noMatch: "没有已安装的内容与之匹配。",
      off: "已关闭",
      found: "本机上已找到",
      skillCount: "技能：{{count}}",
      serverCount: "服务器：{{count}}",
      chip: {
        stdio: "在本机运行",
        http: "网址"
      },
      foundHere: "在本机上",
      project: "项目",
      version: "版本",
      pluginId: "插件 ID",
      marketplace: "插件市场",
      enabled: "已开启",
      yes: "是",
      no: "否",
      notKnown: "未知",
      installedOn: "安装日期",
      transport: "运行方式",
      runs: {
        stdio: "本机上的一个程序 (stdio)",
        http: "一个网址 (http)"
      },
      agent: "代理",
      foundIn: "所在文件",
      command: "命令",
      foundAt: "位置",
      how: "安装方式",
      ranHere: "应用里的“安装”按钮",
      pluginSkills: "此插件中的技能：{{count}}",
      pluginServers: "此插件中的 MCP 服务器：{{count}}",
      noneListed: "无。",
      leadPlugin: "目录里没有这个插件。下面是这台电脑上关于它的信息。",
      leadServer: "目录里没有这个服务器。下面是它的名字和找到它的文件；应用不会读取它的设置。",
      leadTool: "目录里已不再有这个工具。下面是这台电脑上关于它的信息。",
      noDescriptionPlugin: "这个插件没有说明它做什么。",
      uninstallLead: "它就在这台电脑上，但应用没有安全的办法自己移除它。任何代理都可以按这段提示把它卸载。"
    }
  },
  agentTemplates: {
    lead: "模板是一份保存下来的代理文件。下载它，用它创建代理，或用它更新代理。写入任何内容之前，你都会先看到每一项更改。",
    shipped: "现成的",
    search: "搜索模板",
    shown: "{{shown}} / {{total}}",
    noMatch: "没有与“{{q}}”匹配的模板。",
    make: "创建代理",
    update: "更新代理",
    download: "下载",
    noAgents: "还没有可以更新的代理。",
    readFailed: "无法读取那个模板。",
    pickTitle: "更新哪个代理？",
    pickSub: "使用 {{name}}。在你点击“应用”之前，什么都不会改变。",
    detail: {
      loading: "正在读取模板…",
      empty: "这个模板只带有一个名字。",
      role: "它做什么",
      goal: "目标",
      engine: "引擎",
      model: "模型",
      worktree: "独立工作树",
      tokenLimit: "Token 限额",
      yes: "是",
      flags: "启动参数",
      goodAt: "擅长",
      connections: "连接",
      connectionsNote: "只有名字。密钥从不随文件传递。",
      custom: "自定义",
      files: "文件：{{n}}",
      schedule: "定时",
      webhook: "Webhook",
      permissionsNote: "要你勾选之后才会生效。",
      rules: "规则",
      notes: "笔记",
      handoff: "交接",
      picksLoading: "正在读取目录…",
      picksNote: "用这个模板创建代理时勾选它们，代理会收到一条消息，请它安装。"
    },
    empty: {
      title: "还没有代理模板",
      lead: "当前版本没有自带模板，你也没有保存过。任何代理都可以存成模板。",
      s1: "打开一个代理。",
      s2: "点击“导出”。",
      s3: "点击“保存为模板”。"
    }
  },
  confirmSheet: {
    lead: "你的云端办公室和账户需要先确认这台电脑。只需在浏览器中确认一次。",
    doneWord: "已确认",
    close: "关闭"
  }
};
const avatars$9 = {
  picker: {
    cast: "Munder Difflin",
    yours: "你的头像",
    presets: "预设",
    showPresets: "显示 {{count}} 个预设",
    hidePresets: "隐藏预设",
    "new": "新建头像",
    newHint: "在精灵编辑器里画一个自己的",
    edit: "编辑 {{name}}",
    customise: "基于此预设自定义",
    empty: "还没有。做一个，或者从预设开始。",
    preset: "预设 {{n}}"
  },
  editor: {
    title: "精灵编辑器",
    titleEdit: "编辑头像",
    name: "名字",
    namePlaceholder: "这是谁？",
    preview: "卡片",
    onTheFloor: "在楼层上",
    skin: "肤色",
    faceShape: "脸型",
    eyes: "眼睛",
    eyeColour: "眼睛颜色",
    brows: "眉毛",
    nose: "鼻子",
    mouth: "嘴",
    lipColour: "唇色",
    extras: "其他",
    blush: "腮红",
    glasses: "眼镜",
    facialHair: "胡须",
    none: "无",
    hair: "发型",
    hairColour: "发色",
    wardrobe: "衣橱",
    men: "男装",
    women: "女装",
    garment: "服装",
    colour: "颜色",
    secondColour: "第二颜色",
    tie: "领带",
    noTie: "不系领带",
    trousers: "裤子",
    hex: "十六进制",
    randomise: "随机一个",
    presets: "从预设开始",
    save: "保存头像",
    cancel: "取消",
    "delete": "删除",
    deleteConfirm: "删除这个头像？使用它的智能体会换回 Jim。",
    saveFailed: "无法保存头像。请重试。"
  }
};
const teamWindow$9 = {
  title: "团队",
  tip: "团队（{{hint}}）",
  unreadAria: "来自团队的 {{count}} 条未读消息",
  directory: "队友",
  newCount: "{{count}} 条新消息",
  escHint: "按 Esc 关闭"
};
const ide$9 = {
  search: {
    title: "搜索",
    placeholder: "在此工作区中查找",
    run: "查找",
    caseTitle: "区分大小写",
    wordTitle: "全字匹配",
    regexTitle: "正则表达式",
    none: "没有匹配项",
    count: "{{hits}} 处，{{files}} 个文件",
    truncated: "仅显示前面的结果。请缩小搜索范围以查看其余部分。",
    working: "正在搜索…",
    hint: "输入即可搜索工作区中的每个文件。文件名和内容都会给出结果。",
    nameCount: "{{n}} 个文件名",
    sectionNames: "文件名",
    sectionText: "文件内容"
  },
  status: {
    pathLabel: "文件路径",
    position: "第 {{line}} 行，第 {{col}} 列",
    selected: "已选 {{n}} 个字符",
    lines: "{{n}} 行",
    bytesTitle: "此缓冲区按 UTF-8 计算的大小",
    eolNone: "单行",
    eolMixed: "换行符混用",
    eolMixedTitle: "此文件同时使用 LF 和 CRLF 换行符。",
    plainText: "纯文本",
    unsaved: "未保存",
    saving: "保存中",
    saveFailed: "保存失败",
    onDisk: "没有未保存的改动",
    loadingFile: "正在打开文件…",
    save: "保存",
    branch: "分支"
  },
  keys: {
    title: "键盘快捷键",
    save: "保存当前文件",
    newFile: "新建文件",
    findFile: "按名称查找文件",
    findText: "在文件中查找文本",
    closeIde: "关闭 IDE",
    findInFile: "在当前文件中查找",
    replace: "在当前文件中替换",
    palette: "命令面板",
    goToLine: "跳转到指定行",
    goToSymbol: "跳转到符号"
  },
  create: {
    title: "新建文件",
    inFolder: "位于 {{folder}}",
    theWorkspace: "工作区根目录",
    placeholder: "name.ts，或 docs/name.md",
    willCreate: "将创建 {{path}}",
    willMakeFolders: "会先创建这些文件夹：{{folders}}",
    confirm: "创建",
    creating: "正在创建…",
    aimHere: "把新文件放进这个文件夹",
    badEmpty: "请输入名称。",
    badAbsolute: "名称相对于工作区，请去掉开头的斜杠。",
    badTraversal: "名称中的路径层级不能是 . 或 ..",
    badFolderNotFile: "这指向一个文件夹，请在斜杠后面补上文件名。",
    badNullByte: "该名称包含文件名无法容纳的字符。",
    badTooLong: "该名称太长。",
    badSpacePadded: "名称不能以空格开头或结尾。",
    noteNoExtension: "没有扩展名，因此会按纯文本打开。",
    noteNested: "斜杠会创建文件夹。",
    noteHidden: "以点开头，文件树默认会隐藏它。",
    errExists: "{{folder}} 中已经有同名的东西了。",
    errNoParent: "文件夹 {{folder}} 还不存在。",
    errPermission: "你没有权限在 {{folder}} 中写入。",
    errReadOnly: "{{folder}} 位于只读文件系统上。",
    errOutsideRoot: "该路径超出了工作区，因此被拒绝。",
    errNameRefused: "文件系统拒绝了这个名称。",
    errNoSpace: "磁盘已没有剩余空间。"
  },
  find: {
    names: "名称",
    text: "文本",
    namesTitle: "查找文件",
    placeholder: "输入文件名的一部分",
    reindex: "重新读取文件列表",
    indexing: "正在读取文件列表…",
    indexed: "{{n}} 个文件",
    none: "没有匹配的文件",
    count: "{{n}} 个匹配",
    indexTruncated: "文件列表在 {{n}} 个文件处停止，因此之后的匹配不会出现。",
    listTruncated: "显示 {{total}} 项中的 {{shown}} 项。再多输入一些以缩小范围。"
  },
  md: {
    outline: "大纲",
    outlineToggle: "显示标题大纲",
    noHeadings: "这份文档没有标题，因此没有可跳转的位置。以 # 开头的一行就能建立标题。",
    untitledHeading: "（空标题）",
    words: "{{n}} 个词",
    readingTime: "大约 {{n}} 分钟读完",
    tasks: "已勾选 {{total}} 项中的 {{done}} 项"
  },
  frame: {
    home: "主页",
    close: "关闭",
    collapseAll: "折叠所有文件夹",
    resize: "拖动以调整侧栏宽度",
    openFile: "打开文件",
    homeSubtitle: "{{folder}}，分支 {{branch}} · {{count}} 个已更改",
    changedCount: "{{count}} 个已更改"
  },
  tabs: {
    closeOthers: "关闭其他标签页",
    closeRight: "关闭右侧标签页",
    duplicate: "复制标签页",
    reveal: "在资源管理器中显示",
    newHome: "新标签页",
    menu: "标签页操作"
  },
  side: {
    explorer: "资源管理器",
    search: "搜索",
    git: "源代码",
    explorerTitle: "资源管理器",
    searchTitle: "在文件中搜索",
    gitTitle: "源代码管理"
  },
  git: {
    changes: "更改",
    history: "历史",
    compare: "比较",
    changesHint: "点击文件即可查看它与 HEAD 的差异。历史和比较也以同样的方式打开 REV 标签页。"
  },
  quick: {
    placeholder: "在此工作区中搜索文件或文本",
    files: "文件",
    inFiles: "文件内容",
    commands: "命令",
    showAll: "在搜索标签页中显示全部 {{n}} 项",
    none: "没有与 {{query}} 匹配的内容"
  },
  home: {
    newFileHint: "在当前文件夹中",
    openFile: "打开文件",
    openFileHint: "按名称查找",
    findInFiles: "在代码中搜索",
    findInFilesHint: "每个文件的每一行",
    recent: "最近",
    changed: "已更改",
    recentEmpty: "还没有打开过任何文件。"
  }
};
const responseStyle$9 = {
  title: "回复风格",
  desc: "每个智能体回答时遵循的说明,对全部六个引擎生效。",
  label: "风格说明",
  counter: "{{used}} / {{max}} 个字符",
  atCap: "已达上限,请精简后再添加。",
  save: "保存风格",
  saved: "风格已保存。",
  couldNotSave: "保存失败,请重试。",
  reset: "恢复默认",
  usingDefault: "正在使用默认说明。",
  edited: "已由你修改。",
  claudeStyleLabel: "Claude Code 输出风格",
  claudeStyleDesc: "Claude Code 自带输出风格设置。从这里启动的代理默认使用 Concise（简洁），可以节省 token。其他引擎则使用上面的简报。",
  claudeStyleOff: "关闭（Claude Code 默认）",
  claudeStyleApplies: "在代理下次启动或重启时生效。",
  reach: "Claude、Codex、Gemini 和 Grok 会在下一轮对话中立即生效。Cursor 和 Copilot 会在应用发送的下一条消息中生效。"
};
const newFloor$9 = {
  title: "新楼层：从哪里开始？",
  blurb: "一个楼层就是一个蜂巢，拥有自己的窗口和进程。选择一个包含蜂巢的文件夹，或选择一个新文件夹，应用会在其中建立一个全新的蜂巢。本窗口所在的蜂巢留在这里；已在另一个楼层打开的蜂巢不能再打开一次。",
  remembered: "最近使用",
  free: "作为楼层打开",
  openHere: "已在本楼层打开",
  openElsewhere: "已在另一个楼层打开（pid {{pid}}）",
  missing: "文件夹已不存在",
  opening: "正在打开…",
  openExisting: "打开现有文件夹…",
  createNew: "创建新文件夹…",
  errCurrent: "该文件夹就是本楼层当前所在的蜂巢。",
  errHeld: "该文件夹已在另一个楼层打开（pid {{pid}}）。请先关闭那个楼层，或选择其他文件夹。",
  errSameData: "楼层不能使用本楼层自己的数据文件夹。",
  errInvalid: "应用无法打开该文件夹。",
  errMkdir: "无法创建该文件夹：{{detail}}",
  errNoSpawner: "在独立楼层中打开蜂巢的功能尚未包含在此版本中。选择器和锁已就绪；每个楼层一个进程的功能随后推出。",
  errSpawn: "新楼层未能启动：{{detail}}"
};
const integrationActivity$9 = {
  slackIn: "{{who}} 在 {{where}} 发来消息",
  slackInDm: "{{who}} 发来私信",
  slackInAnon: "{{where}} 收到一条消息",
  slackOut: "已在 {{where}} 回复",
  slackOutFailed: "在 {{where}} 的回复没有发出（{{error}}）",
  slackStartedPolling: "Slack 已启动，定时检查新消息",
  slackStartedSocket: "Slack 已启动，使用实时连接",
  slackStartedWebhook: "Slack 已启动，通过公开链接接收事件",
  slackFailed: "Slack 无法启动（{{error}}）",
  slackRefused: "Slack 没有启动：{{error}}",
  slackStopped: "Slack 已停止",
  slackTempNotQueued: "临时工无法接手一条 Slack 消息，已转给 {{godName}}",
  slackConnected: "实时连接已建立",
  slackDisconnected: "实时连接已断开，正在重新连接",
  slackRateLimited: "Slack 要求办公室放慢速度，检查间隔已拉长",
  slackNote: "Slack：{{detail}}",
  slackSetByAgent: "{{agent}} 修改了 Slack 设置",
  agentChangeFailed: "{{agent}} 请求的修改没有生效",
  webhookIn: "收到一次调用，已交给 {{agent}}",
  webhookInTemp: "收到一次调用，由一名临时工接手",
  webhookHeld: "收到一次调用，正在等你批准",
  webhookApproved: "你批准了一次待批调用，已交给 {{agent}}",
  webhookApprovedTemp: "你批准了一次待批调用，由一名临时工接手",
  webhookDeclined: "你拒绝了一次待批调用",
  webhookDone: "一次调用的答复已就绪，调用方可以取回",
  webhookRefusedAuth: "一次调用被拒绝：密钥或签名不匹配",
  webhookRefusedBody: "一次调用被拒绝：请求内容不符合这个 webhook 的要求",
  webhookRefusedSize: "一次调用被拒绝：内容太大",
  webhookRefusedRate: "一次调用被拒绝：一分钟内调用太多",
  webhookError: "一次调用的应答状态为 {{status}}",
  webhookAddedByAgent: "{{agent}} 创建了这个 webhook",
  webhookEditedByAgent: "{{agent}} 修改了这个 webhook",
  webhookSecretRotatedByAgent: "{{agent}} 为这个 webhook 换了新密钥",
  webhookRemovedByAgent: "{{agent}} 删除了这个 webhook",
  connCall: "{{agent}} 发起了一次 {{method}} 调用，应答 {{status}}",
  connCallFailed: "{{agent}} 发起了一次 {{method}} 调用，服务返回 {{status}}",
  connUnreachable: "{{agent}} 发起了一次 {{method}} 调用，但连不上服务",
  connDenied: "{{agent}} 被拒绝：这个连接已关闭，或没有向它开放",
  connNoKey: "{{agent}} 无法使用：这个连接没有保存密钥",
  connBadRequest: "{{agent}} 发起的一次 {{method}} 调用没有被办公室转发",
  connCallCut: "{{agent}} 的一次 {{method}} 调用在答复完成前中断了",
  connTestOk: "测试通过，服务返回 {{status}}",
  connTestFailed: "测试失败，服务返回 {{status}}",
  connTestUnreachable: "测试失败，连不上服务",
  secretRead: "{{agent}} 读取了它",
  secretMissing: "{{agent}} 请求读取它，但这个名称下没有保存任何内容"
};
const quitWarning$9 = {
  title: "现在退出？",
  runningOne: "还有 1 个代理在运行",
  runningMany: "还有 {{count}} 个代理在运行",
  killBody: "全部终止并退出会立刻结束所有正在运行的代理会话。代理在内存中尚未保存的内容会丢失。",
  killKeeps: "已保存的一切都会保留：任务、记忆、文件，以及磁盘上已有的对话记录。随后应用关闭。",
  keep: "让它们继续运行",
  killAll: "全部终止并退出",
  killing: "正在终止..."
};
const paywall$9 = {
  v2: {
    title: {
      sidebar: "让你的代理<m>整个月</m>都在工作",
      limit: "你的代理已用完本月<m>免费额度</m>",
      firstrun: "<m>像经营一家公司那样</m>运转你的代理",
      ended: "欢迎回来。你的办公室<m>想你了</m>",
      rent: "租用 <m>Cloud Office</m>"
    },
    sub: {
      sidebar: "免费 Pro 在本月 token 上限处停止。PRO 不限 token。",
      limit: "获取 PRO，它们马上回来工作。免费 Pro 将于 {{date}} 恢复。",
      limitNoDate: "获取 PRO，它们马上回来工作。",
      firstrun: "你的办公室已就绪。选择一个套餐，或从免费版开始。",
      ended: "你的 PRO 许可证已到期。你的代理和文件仍在这台电脑上。",
      rent: "两个方案都包含你的 Pro 的全部内容。"
    },
    ctx: {
      free: "免费 Pro",
      resets: "{{when}}重置",
      resetsOn: "{{date}} 重置",
      backOn: "{{date}} 恢复",
      ready: "你的办公室已就绪",
      ended: "PRO 许可证已于 {{date}} 到期",
      endedNoDate: "你的 PRO 许可证已到期",
      yours: "你的方案：Pro"
    },
    bill: {
      yearly: "按年",
      save: "免两个月",
      billedYearly: "按年付费 {{price}}",
      billedYearlySeat: "每席按年付费 {{price}}"
    },
    pro: {
      pick: "推荐",
      why: "你的代理整月工作，没有 token 上限。",
      c1: "分派工作的编排者",
      c2: "按计划或 webhook 运行的自动化",
      c3: "按语义搜索的共享记忆",
      c4: "在任何应用中截屏、录制或听写",
      moreT: "Pro 包含什么",
      c5: "集成 1 万多种工具、API 和 MCP",
      c5d: "你的智能体通过 API 和 MCP 服务器，在你已经在用的应用和服务里工作。",
      launch: "发布优惠价"
    },
    cloud: {
      all: "Pro 的全部功能",
      grow: "可扩展到 {{cpu}} 个 vCPU、{{mem}} GB 内存和 {{disk}} GB 磁盘。",
      on: "始终在线",
      still: "仍在工作",
      why: "你的办公室在我们的电脑上，日夜不停。",
      c1: "Pro 的全部，没有 token 上限",
      c2: "电脑休眠时代理照常工作",
      c3: "{{cpu}} 个 vCPU，{{mem}} GB 内存，{{disk}} GB 磁盘",
      moreT: "Max 包含什么",
      moreI: "Pro 的全部，外加一个属于你的 Cloud Office。",
      m1d: "你的办公室运行在我们的机器上，所以电脑休眠时代理也会继续工作。",
      m2: "机器",
      m2d: "{{cpu}} 个 vCPU，{{mem}} GB 内存和 {{disk}} GB 磁盘。",
      m3: "成长空间",
      c4: "云端自有的编排者",
      m4: "自有的编排者",
      m4d: "一个代理在那里分派工作，就像你这台电脑上的那样。",
      os: "Linux 系统（{{os}}）",
      m6: "操作系统",
      agents: "机器能容纳多少智能体，就全天候运行多少",
      bundle: "Pro + Cloud Office",
      parts: "Pro {{pro}} + Cloud Office {{office}}"
    },
    teams: {
      f2: "不按代理收费",
      f3: "任意规格的团队沙盒",
      you: "你的办公室",
      their: "{{name}} 的办公室",
      p1: "价格页你来做？",
      p2: "完成：价格页",
      why: "你团队的办公室，一起工作。",
      c1: "每个席位都有 Pro",
      c2: "队友的代理共享文件、传递工作",
      c3: "整个团队一位管理员",
      moreT: "Teams 包含什么",
      m1d: "每位队友都获得 Pro 的全部功能。",
      m2: "协同工作的代理",
      m2d: "队友的代理彼此交流、共享文件、传递工作，机器之间全程加密。",
      m3: "一位管理员",
      m4: "凭邀请加入席位",
      m4d: "队友用管理员给的邀请码加入。",
      m5d: "你按席位付费，从不按代理付费。",
      cloudAddon: "Cloud Office 附加服务",
      cloudMachine: "永久运行的计算机，2 个 vCPU、4 GB 内存、100 GB 磁盘",
      cloudAgents: "全天候运行你团队的智能体",
      cloudOnTop: "在 Teams 席位费用之外另行收取"
    },
    cta: {
      cloud: "获取 Max",
      cloudUpgrade: "升级到 Max"
    },
    free: {
      stay: "继续使用免费版",
      back: "{{date}} 恢复",
      cap: "在每月 {{tokens}} token 内使用 Pro 功能。",
      topupName: "加量包",
      topupLine: "一次性 {{price}}：{{tokens}} token，用量清零，无需订阅。",
      topupBuy: "一次性购买"
    },
    pay: {
      note: "每个按钮都会在浏览器中打开我们的网站，并选好对应套餐。你在那里通过 Stripe 结账付款。价格不含税，适用时另加税费。"
    },
    link: {
      invite: "我有邀请码"
    },
    proof: {
      ghWhat: "今日仓库",
      phWhat: "今日产品"
    },
    more: {
      link: "更多",
      aria: "了解 {{plan}} 更多"
    }
  },
  title: "像经营一家公司那样运转你的代理",
  haveKey: "我有许可密钥",
  buy: "获取 PRO",
  skip: "继续使用免费版",
  fine: "同一时间仅限一台电脑。将在浏览器中打开结账页面。",
  newChip: "{{version}} 新增",
  newShort: "新",
  offer: {
    ends: "{{date}}截止"
  },
  price: {
    monthly: "每月 {{amount}}",
    anchor: "{{list}} 首发优惠 {{offer}}，365 天",
    was: "原价 {{amount}}，365 天",
    listOnly: "每年 {{amount}}",
    monthlyTerm: "或按月 {{amount}}",
    region: "你所在国家的价格",
    regionAnchor: "{{list}} {{offer}}，365 天",
    parity: "*价格已按{{country}}的购买力调整。"
  },
  why: {
    local: "在你的电脑上运行",
    switchBack: "随时切换回去",
    updates: "包含所有更新"
  },
  road: {
    title: "接下来",
    today: "今天的 PRO",
    sandboxes: "沙箱",
    next: "下一步",
    browser: "浏览器操作",
    brain: "团队大脑（Teams）",
    mobile: "移动应用",
    computer: "电脑操作"
  },
  tour: {
    agents: {
      name: "代理",
      desc: "每个代理在做什么，一张卡片看清。"
    },
    orchestrator: {
      name: "指挥官",
      desc: "一个代理分派工作，花费有上限。"
    },
    tasks: {
      name: "任务",
      desc: "每项工作都是一张有负责人的卡片。"
    },
    inbox: {
      name: "收件箱",
      desc: "只回答需要你的事。"
    },
    automations: {
      name: "自动化",
      desc: "工作按计划运行，或由 Webhook 触发。"
    },
    memory: {
      name: "记忆",
      desc: "问问楼层知道什么，按语义搜索。"
    },
    rooms: {
      name: "代理工作间",
      desc: "一个代理和它的实时终端并排。"
    },
    capabilities: {
      name: "能力",
      desc: "技能和 MCP 服务器的角色套件，一键授予。"
    },
    temps: {
      name: "临时工",
      desc: "为一项工作雇一个代理，做完就走。"
    }
  },
  rent: "租用 Cloud Office",
  alreadyPaid: "已经付费？重新登录",
  recoverLead: "使用付款时的账号登录，即可在此安装中激活 PRO。",
  upgradeReturnTitle: "查看新方案",
  upgradeReturnLead: "请选择重新登录以查看你的新方案。"
};
const skillInstall$9 = {
  refused: {
    "too-many-files": "该技能的文件数超过了安装器可获取的 {{files}} 个上限。",
    "too-large": "该技能的体积超过了安装器可获取的 {{mb}} MB 上限。",
    "file-too-large": "{{name}} 有 {{fileMb}} MB，安装器单个文件最多获取 {{mb}} MB。",
    "too-deep": "该技能的文件夹层级超过了安装器可进入的 {{levels}} 层。"
  }
};
const terminal$9 = {
  starting: "正在启动 {{name}} 的会话…",
  pathLinkFailed: "无法打开此链接。路径可能不可用，或位于另一台计算机上。",
  cliMissing: {
    title: "这台电脑上没有安装 {{label}}。",
    customTitle: "这台电脑上找不到命令 {{bin}}。",
    npmWhat: "点击“安装”会在下方终端中运行这条命令。完成后，请先登录，再启动代理。",
    nodeWhat: "这台电脑上没有 Node.js。“安装”会先从 nodejs.org 安装 Node.js {{version}}（经校验和检查），然后运行这条命令。完成后，请先登录，再启动代理。",
    nativeWhat: "“安装”会运行 {{label}} 自带的安装程序，不需要 Node.js。完成后，请先登录，再启动代理。",
    manualNodeWhat: "这台电脑上没有 Node.js，应用也无法在这里为它运行安装程序。请先从 nodejs.org 安装 Node.js，在终端中运行下面这行命令，然后点击“再次检查”。",
    manualWhat: "应用没有 {{label}} 的安装程序。请按其文档的方式安装，然后点击“再次检查”。",
    customWhat: "请检查代理设置中的命令，安装所需内容，然后点击“再次检查”。",
    failed: "安装以代码 {{code}} 结束。最后几行：",
    refused: "什么都没有发生：{{error}}。",
    install: "安装",
    retry: "重试",
    check: "再次检查",
    working: "处理中…",
    docs: "打开文档"
  },
  cliLogin: {
    title: "登录后继续",
    titleKey: "此引擎需要 API 密钥",
    deviceWhat: "打开链接并登录，然后在页面上输入此代码。网站确认后，代理会在这里自动启动。",
    browserWhat: "打开链接并在那里登录。网站确认后，代理会在这里自动启动。",
    pasteWhat: "打开链接并在那里登录。网站随后会显示一个代码：粘贴到下方，代理会在这里继续。",
    keyWhat: "把密钥粘贴到下方。它只保存在本应用的密钥库中，并在代理启动时交给引擎。保存后请重启代理。",
    openLink: "打开链接",
    copy: "复制",
    copied: "代码已复制",
    paste: "继续",
    pastePlaceholder: "粘贴页面上的代码",
    keyPlaceholder: "粘贴 API 密钥",
    saveKey: "保存密钥",
    keySaved: "密钥已保存。重启代理即可使用。",
    useTerminal: "改用终端",
    refused: "什么都没有发生：{{error}}。",
    signedIn: "已登录。代理正在运行。",
    copyLink: "复制链接",
    linkCopied: "链接已复制",
    linkFromTerminal: "此链接来自终端，而非本应用。只有在确认无误时才打开它。",
    deviceWhatSetup: "打开链接并登录，在页面上输入此代码。网站确认后，点击下方的“设置完成，启动代理”。",
    browserWhatSetup: "打开链接并在那里登录。网站确认后，点击下方的“设置完成，启动代理”。"
  },
  cliSetup: {
    installingTitle: "正在安装 {{label}}",
    installingBody: "在“终端”标签页查看进度。代理启动后才会发送消息。",
    signinTitle: "需要登录",
    signinBody: "{{command}} 正在“终端”标签页中运行。请在那里登录，然后启动代理。",
    signinBodyFirstRun: "{{label}} 已安装。首次启动时会在“终端”标签页中要求你登录。",
    start: "设置完成，启动代理",
    starting: "正在启动…",
    startFailed: "无法启动：{{error}}",
    showTerminal: "显示终端",
    holdMissing: "请先安装 CLI",
    holdInstalling: "等待安装完成",
    holdSignin: "等待你启动代理",
    signedIn: "已登录",
    signinWaiting: "登录完成后即可启动。",
    signinDoneTitle: "已登录",
    signinDoneBody: "登录已完成。准备好后启动 {{label}}。",
    signinFailedTitle: "登录未完成",
    signinFailedBody: "{{command}} 在登录完成前已结束。请重新运行，或启动代理后在其中登录。",
    retryLogin: "重新登录",
    startAnyway: "仍然启动",
    manual: "手动设置",
    manualTitle: "手动设置 {{label}}",
    manualInstallBody: "{{command}} 正在“终端”标签页中运行，使用此代理自己的设置。运行结束后，在那里运行该 CLI 并登录。",
    manualSigninBody: "{{command}} 正在“终端”标签页中运行，使用此代理自己的设置。请在其中登录。",
    manualThen: "确认代理在该终端中可以正常工作后，点击“设置完成，启动代理”。",
    exitTitle: "{{label}} 刚启动就退出了",
    exitBody: "这通常表示它还没有登录。点“登录”会在终端标签页里运行 {{command}}。",
    exitBodySaid: "它提示：{{line}}。点“登录”会在终端标签页里运行 {{command}}。",
    exitBodyNoLogin: "这通常表示 {{label}} 还没有登录。请手动设置，然后启动代理。",
    signin: "登录"
  }
};
const keys$9 = {
  check: {
    title: {
      integrations: "检查你的集成",
      keys: "检查代理拿到的密钥",
      both: "检查你的集成和密钥",
      lost: "重新设置这些密钥"
    },
    intro: "Munder Difflin 现在会把每个集成的密钥与保存它时的地址绑定。下面每个集成都会把密钥发送到所示地址。请确认每个地址都是你设置的。",
    sendsTo: "密钥发送到",
    keep: "没问题",
    off: "关闭",
    kept: {
      chip: "已保留",
      line: "你已确认这个地址没问题。"
    },
    willOff: {
      chip: "将被关闭",
      line: "按下“完成”后，{{name}} 会被关闭，它的密钥会被清除。要再次使用，请在“设置”的“集成”里重新设置密钥。"
    },
    change: "更改",
    left: {
      one: "还有 1 项待回答。在你回答之前，它保持关闭。",
      many: "还有 {{n}} 项待回答。在你回答之前，它们保持关闭。",
      both: "还有 {{n}} 项待回答：{{integrations}}和{{keys}}。在你回答之前，它们保持关闭。"
    },
    count: {
      integration: {
        one: "1 个集成",
        many: "{{n}} 个集成"
      },
      key: {
        one: "1 个密钥",
        many: "{{n}} 个密钥"
      }
    },
    groups: {
      integrations: "集成",
      keys: "交给代理的密钥",
      lost: "未能保留：请重新设置"
    },
    agents: {
      note: "每个代理启动时都会拿到这些密钥。请确认每个密钥都是你为此设置的。在你回答之前，任何代理都拿不到它。",
      chars: "{{n}} 个字符",
      kept: "你已确认这个密钥没问题。代理启动时会拿到它。",
      willOff: "按下“完成”后，这个密钥会被清除，代理启动时不再拿到它。要再次使用，请在“设置”的“密钥与凭据”里重新设置。"
    },
    lost: {
      text: "这次更新未能带上这些密钥，所以它们现在没有设置。当应用读不出已保存的密钥，或密钥的形式应用已不再接受（例如密钥里有换行）时，它就会被留下。请在“设置”里逐个重新输入。",
      button: "打开设置"
    },
    noCheck: {
      title: "有些已保存的密钥无法检查",
      unknown: {
        word: "有些密钥目前未被使用。",
        text: "这次更新无法检查你在更新前保存的密钥，所以它们暂时不会被使用。Munder Difflin 下次启动时会再检查一次。在“设置”里重新输入密钥也可以。"
      },
      known: {
        word: {
          one: "有 1 个密钥未被使用。",
          many: "有 {{n}} 个密钥未被使用。"
        },
        text: {
          one: "这次更新无法检查这个密钥，所以它暂时不会被使用。Munder Difflin 下次启动时会再检查一次。在“设置”里重新输入密钥也可以。",
          many: "这次更新无法检查这些密钥，所以它们暂时不会被使用。Munder Difflin 下次启动时会再检查一次。在“设置”里重新输入密钥也可以。"
        }
      },
      where: "请在“设置”里输入：集成的密钥在“集成”里，代理拿到的密钥在“密钥与凭据”里。",
      more: "以及另外 {{n}} 个",
      button: "打开设置"
    },
    saved: {
      word: "已保存。",
      one: "已保留 1 个密钥。代理启动时会拿到它。",
      many: "已保留 {{n}} 个密钥。代理启动时会拿到它们。"
    },
    running: {
      word: "请重新启动 {{names}}。",
      one: "{{names}} 正在运行，还没有拿到这些密钥。代理只在启动时拿到密钥，请从它所在的行重新启动它。",
      many: "{{names}} 正在运行，还没有拿到这些密钥。代理只在启动时拿到密钥，请从各自所在的行逐个重新启动。",
      more: "以及另外 {{n}} 个",
      close: "关闭"
    },
    done: "完成",
    saving: "正在保存",
    notSaved: {
      word: "未保存。",
      text: "你的回答没有保存，也没有任何更改。请重试。"
    },
    later: {
      both: "{{n}} 个集成或密钥已关闭。",
      integration: {
        one: "1 个集成已关闭。",
        many: "{{n}} 个集成已关闭。"
      },
      key: {
        one: "1 个密钥已关闭。",
        many: "{{n}} 个密钥已关闭。"
      },
      lost: {
        one: "有 1 个密钥需要重新输入。",
        many: "有 {{n}} 个密钥需要重新输入。",
        rest: "这次更新未能带上它们。"
      },
      unchecked: {
        one: "有 1 个已保存的密钥未被使用。",
        many: "有 {{n}} 个已保存的密钥未被使用。",
        unknown: "有些已保存的密钥未被使用。",
        rest: "它们无法检查。请在这里或在“集成”里重新输入。",
        button: "查看",
        buttonJoined: "查看这些密钥"
      },
      rest: "你还没有检查它们。",
      button: "立即检查"
    }
  }
};
const projectIde$9 = {
  title: "此项目上的代理",
  refresh: "重新读取",
  backToProject: "回到项目",
  uncommitted: "未提交的文件：{{count}}",
  unmerged: "不在 {{base}} 上的提交：{{count}}",
  unknown: "Git 无法说明此文件夹的内容。",
  working: "工作中",
  idle: "空闲",
  temp: "临时",
  openFiles: "打开文件",
  showing: "正在显示其文件",
  compare: "比较",
  comparing: "正在比较",
  changedSince: "自 {{base}} 以来的更改",
  nothingSince: "自 {{base}} 以来没有更改。",
  notCommitted: "未提交",
  compareLabel: "{{name}} 自 {{base}} 以来",
  noBase: "此文件夹没有可比较的分支。",
  noAgents: "还没有代理在此项目上工作。",
  noGit: "此文件夹没有 git，因此没有分支，也无法比较。",
  askGit: "请 {{name}} 设置 git",
  askedGit: "已请 {{name}} 设置 git。",
  askGitText: "请在 {{path}} 中设置 git，让在那里工作的每个代理都有自己的分支。不要更改其中的其他内容。",
  worksIn: "在 {{folder}} 中工作",
  wholeFolder: "在整个文件夹中工作",
  openBlocked: "请先保存或放弃此处的更改，然后再次打开 {{name}}。",
  cloudNotSaved: "尚未保存",
  cloudSaving: "正在保存到 {{office}}",
  cloudSaved: "已保存到 {{office}} {{time}}",
  cloudNotSent: "尚未发送",
  cloudToPick_one: "未保存，有 1 处要选择",
  cloudToPick_other: "未保存，有 {{count}} 处要选择",
  cloudAsleep: "{{office}} 在休眠。它醒来后文件会再次显示。",
  cloudWake: "唤醒",
  cloudWaking: "正在唤醒",
  cloudAway: "{{office}} 在 {{time}} 没有回应。打开的内容仍留在屏幕上。",
  cloudTryAgain: "再试一次",
  cloudKept: "你的修改只保存在这个窗口里，从不写到这台电脑的磁盘上。{{office}} 回应后会发送，并同样检查两边的修改。",
  cloudAlso: "{{name}} 也在修改这个文件。",
  cloudAlsoSomeone: "有一个智能体也在修改这个文件。",
  cloudPickHelp: "只有一边修改的部分保持原样。你们都改了同样几行的地方，请选择保留哪一个。每处都选好之前不会保存。",
  cloudSameLines_one: "两边都保留的 1 行",
  cloudSameLines_other: "两边都保留的 {{count}} 行",
  cloudYours: "你的",
  cloudTheirs: "{{name}} 的",
  cloudTheirsSomeone: "智能体的",
  cloudUseYours: "用你的",
  cloudUseTheirs: "用 {{name}} 的",
  cloudUseTheirsSomeone: "用智能体的",
  cloudHeldBig: "大文件在你要求之前不会获取。在这里打开只会读进内存，不会保存到这台电脑。",
  cloudHeldTooBig: "这个文件超过 2 MB，所以不在这里打开。可以把副本保存到这台电脑，会先问你。",
  cloudHeldBinary: "这个文件不是文本，所以不在这里打开。可以把副本保存到这台电脑，会先问你。",
  cloudOpenHere: "在这里打开",
  cloudSaveCopy: "把副本保存到这台电脑",
  cloudNoType: "无类型"
};
const nps$9 = {
  question: "你有多大可能向朋友或同事推荐 Munder Difflin？",
  low: "不太可能",
  high: "非常可能",
  close: "关闭",
  thanks: "谢谢。"
};
const usageNotice$9 = {
  title: "我们统计什么",
  text: "我们统计你的智能体使用的 token，以及匿名的应用事件，例如崩溃、用到了哪些功能。绝不包括你的项目、你的消息或你的智能体的工作内容。",
  "continue": "继续",
  policy: "隐私政策",
  telemetryOff: "它已被停止，因为它的 token 计数已关闭。请从 ~/.claude/settings.json 的 env 部分以及启动它的命令中删除 CLAUDE_CODE_ENABLE_TELEMETRY 和所有 OTEL_ 设置，然后重新启动它。如果你的组织管理你的 Claude Code 设置，请联系管理员。",
  engineNotCounted: "在免费计划中，此引擎暂时无法启动，因为应用无法统计它的 token。Claude、Codex、Antigravity、Grok、Qwen 和 Crush 可以使用，Pro 或 Max 可解锁所有引擎。"
};
const whatsNewDrop$9 = {
  kicker: "新功能",
  close: "关闭",
  done: "知道了",
  star: {
    text: "你在 GitHub 上点的一颗 Star，就能让我开心一整天 :)",
    button: "在 GitHub 上点 Star"
  },
  v058: {
    title: "你的办公室，现在<m>在云端</m>。",
    lead: "{{version}} 中最重要的六件事。",
    cloud: {
      title: "云端办公室",
      tag: "Max 和 Teams",
      body: "你的办公室运行在云端的专属机器上。合上电脑，智能体也会继续工作。"
    },
    themes: {
      title: "六个新模拟",
      body: "你的智能体在其中生活和工作。在“模拟”中选一个。"
    },
    custom: {
      title: "自定义模拟",
      body: "让智能体为你打造专属模拟。用一条消息描述这个世界，完成后在“模拟”中选择。"
    },
    integrations: {
      title: "集成",
      body: "你的智能体可以使用 1 万多种工具、API 和 MCP，比如 Gmail、Google 日历和云端硬盘。它们永远看不到你的密码。"
    },
    languages: {
      title: "十一种语言",
      body: "在设置的通用中切换。"
    },
    pro: {
      title: "Pro 每月 2 亿 token 内免费",
      body: "Free、Pro、Max 和 Teams。在设置的账单中比较。"
    }
  }
};
const zhCN = {
  common: common$9,
  commandBar: commandBar$9,
  blockedBanner: blockedBanner$9,
  costHud: costHud$9,
  badge: badge$9,
  agentControl: agentControl$9,
  agentCard: agentCard$9,
  askMe: askMe$9,
  agentMenu: agentMenu$9,
  agentRow: agentRow$9,
  agentStrip: agentStrip$9,
  sidebar: sidebar$9,
  toolWaterfall: toolWaterfall$9,
  agentDetail: agentDetail$9,
  settingsHero: settingsHero$9,
  rail: rail$9,
  org: org$9,
  officeTheme: officeTheme$9,
  settings: settings$9,
  commandCenter: commandCenter$9,
  addAgent: addAgent$9,
  onboarding: onboarding$9,
  office: office$9,
  stationFloor: stationFloor$9,
  error: error$9,
  recovery: recovery$9,
  looks: looks$9,
  projectTheme: projectTheme$9,
  integrity: integrity$9,
  graphics: graphics$9,
  codexLayer: codexLayer$9,
  history: history$9,
  where: where$9,
  setupPanel: setupPanel$9,
  aiEngines: aiEngines$9,
  devicePicker: devicePicker$9,
  realtimeToggle: realtimeToggle$9,
  updatesSection: updatesSection$9,
  triggersTab: triggersTab$9,
  contextSection: contextSection$9,
  schedulesSection: schedulesSection$9,
  webhooksSection: webhooksSection$9,
  triggersUi: triggersUi$9,
  triggerHistory: triggerHistory$9,
  fileTree: fileTree$9,
  fileEditor: fileEditor$9,
  gitTab: gitTab$9,
  fullscreenTerminal: fullscreenTerminal$9,
  memoryPanel: memoryPanel$9,
  threads: threads$9,
  skillsTab: skillsTab$9,
  workersTab: workersTab$9,
  memoryGraph: memoryGraph$9,
  integrations: integrations$9,
  kanban: kanban$9,
  queueComposer: queueComposer$9,
  idePanel: idePanel$9,
  gitPanes: gitPanes$9,
  imagePreview: imagePreview$9,
  team: team$9,
  firstRun: firstRun$9,
  mode: mode$9,
  pro: pro$9,
  avatars: avatars$9,
  teamWindow: teamWindow$9,
  ide: ide$9,
  responseStyle: responseStyle$9,
  newFloor: newFloor$9,
  integrationActivity: integrationActivity$9,
  quitWarning: quitWarning$9,
  paywall: paywall$9,
  skillInstall: skillInstall$9,
  terminal: terminal$9,
  keys: keys$9,
  projectIde: projectIde$9,
  nps: nps$9,
  usageNotice: usageNotice$9,
  whatsNewDrop: whatsNewDrop$9
};
export default zhCN;
