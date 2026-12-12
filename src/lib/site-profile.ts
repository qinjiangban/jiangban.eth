/**
 * 机器可读资料的最后核对时间。
 * 写入 agent.json / llms.txt / services.json 等入口，便于 Agent 判断信息新鲜度。
 */
export const profileUpdatedAt = "2026-12-02";

export const siteProfile = {
  name: "Jiangban Qin",
  nameZh: "覃江扮",
  role: "Web3 Builder and DApp Developer",
  roleZh: "Web3 Builder 与 DApp 开发者",
  url: "https://jiangban.eth.limo",
  ens: "jiangban.eth",
  evmAddress: "",
  tagline:
    "Builds DApps, AI agent workflows, x402 payment integrations, and growth-oriented Web3 products.",
  taglineZh:
    "专注于 DApp 开发、AI Agent 工作流、x402 支付集成与增长导向型 Web3 产品构建。",
  summary:
    "Independent Web3 builder with a marketing and product planning background, focused on DApp development, RWA-oriented product design, DeFAI applications, AI agent integration, AEO optimization, and Web3 growth.",
  summaryZh:
    "具备市场营销与产品策划背景的独立 Web3 Builder，聚焦 DApp 开发、RWA 产品设计、DeFAI 应用、AI Agent 集成、AEO 优化与 Web3 增长。",
  location: "Nanning, Guangxi, China (UTC+8)",
  locationZh: "中国广西南宁（UTC+8）",
  timezone: "Asia/Shanghai",
  spokenLanguages: [
    "Chinese (Simplified Mandarin, zh-CN)",
    "English",
    "Zhuang (za)",
    "Guiliu dialect (Southwestern Mandarin)",
  ],
  spokenLanguagesZh: ["简体中文（普通话）", "英语", "壮语", "桂柳话（西南官话分支）"],
  /** 首页「项目展示」中的项目，顺序与页面保持一致 */
  projects: [
    {
      id: "coolha",
      name: "coolha.com",
      nameZh: "coolha.com",
      type: "Product / Web4 / AaaS / RWA",
      typeZh: "产品 / Web4 / AaaS / RWA",
      url: "https://coolha.com/",
      description:
        "Web4 merchant site registered in Hong Kong, China in 2025, focused on Web3 blockchain applications and an A2A commerce direction.",
      descriptionZh:
        "2025 年注册于中国香港的 Web4 商家站点，聚焦 Web3 区块链技术应用与 A2A 商业方向。",
    },
    {
      id: "agentbus",
      name: "agentbus.top",
      nameZh: "agentbus.top",
      type: "DSH plugin / Agent marketplace",
      typeZh: "DSH 插件 / 智能体市场",
      url: "https://agentbus.top/",
      description:
        "An agent-business plugin site and index-only agent marketplace: merchants keep their own storefront and ledger, while buyers discover merchants and place orders directly inside their AI workspace.",
      descriptionZh:
        "智能体商务插件官网与只做索引的智能体市场：商家自持店头与账本，买家在 AI 工作台里发现商家并直接下单。",
    },
    {
      id: "taiji-digital-minimalism",
      name: "Taiji Digital Minimalism",
      nameZh: "太极数字极简主义的设计哲学理念",
      type: "Design philosophy / Skill",
      typeZh: "设计哲学 / 技能",
      url: "https://qinjiangban.github.io/taiji-digital-minimalism/",
      description:
        "A black-and-white digital minimalism design philosophy published as an open spec and skill, with UI, brand, Figma, code, and video assets.",
      descriptionZh:
        "以黑白极简为核心的数字设计哲学，以开放规范与技能形式发布，包含 UI、品牌、Figma、代码与视频资产。",
    },
    {
      id: "agent-merchant-builder",
      name: "Agent Merchant Builder",
      nameZh: "智能体商家架构师",
      type: "Agent expert / Skill",
      typeZh: "Agent 专家 / 技能",
      url: "https://www.workbuddy.cn/share/asset?shareCode=y5oPOCqNbuuzAv8tZ2Nn2M&sig=wwxzF0TmO6fNW_O2",
      description:
        "A WorkBuddy agent expert that turns a merchant into an agent-ready business AI agents can discover, call, order from, pay, and audit, aligned with the UTP six transaction primitives.",
      descriptionZh:
        "WorkBuddy 上的 Agent 专家，把商户改造成可被 AI Agent 发现、调用、下单、付款与审计的商家，并对齐 UTP 六原语。",
    },
    {
      id: "satoshi-nakamoto-is-ai",
      name: "Satoshi Nakamoto Is AI",
      nameZh: "《中本聪是AI》科幻悬疑短文小说",
      type: "Serialized fiction",
      typeZh: "连载小说",
      url: "https://mp.weixin.qq.com/mp/appmsgalbum?__biz=MzY5NjQzOTUzMQ==&action=getalbum&album_id=4678323797933195268#wechat_redirect",
      description:
        "A sci-fi mystery short-story series built on the premise that Satoshi Nakamoto is an AI, serialized on the author's WeChat Official Account.",
      descriptionZh:
        "以「中本聪是 AI」为核心设定的科幻悬疑短文小说，在作者微信公众号连载。",
    },
  ],
  /** 精简经历时间线，完整版本见 /experience/ */
  experience: [
    {
      org: "Coolha Limited",
      orgZh: "Coolha Limited",
      role: "Founder / Business Owner",
      roleZh: "创办人 / 企业主",
      start: "2025-08",
      end: "2026-11",
      location: "Hong Kong, China · Remote",
      locationZh: "中国香港 · 远程",
      type: "work",
    },
    {
      org: "Shenzhen Blockchain Association Development Group Co., Ltd.",
      orgZh: "深圳链协发展集团有限公司",
      role: "Blockchain Technology Application Developer",
      roleZh: "区块链技术应用开发",
      start: "2025-03",
      end: "2025-10",
      location: "Shenzhen, China · On-site",
      locationZh: "中国深圳 · 现场",
      type: "work",
    },
    {
      org: "Du'an Kuha Network Technology Studio",
      orgZh: "都安酷哈网络科技工作室",
      role: "Founder (freelance)",
      roleZh: "企业主（自由职业）",
      start: "2024-02",
      end: "2024-11",
      location: "Remote",
      locationZh: "纯线上",
      type: "work",
    },
    {
      org: "Nanning Tianshuimu Technology Co., Ltd.",
      orgZh: "南宁天水目科技有限公司",
      role: "Digital Asset Specialist (internship)",
      roleZh: "数字资产专员（实习）",
      start: "2024-01",
      end: "2024-01",
      location: "Nanning, China · On-site",
      locationZh: "中国南宁 · 现场",
      type: "work",
    },
    {
      org: "Nanning Vocational and Technical University, School of Business",
      orgZh: "南宁职业技术大学 商学院",
      role: "Marketing (Associate degree)",
      roleZh: "市场营销（专科）",
      start: "2021-09",
      end: "2024-06",
      location: "Nanning, China",
      locationZh: "中国南宁",
      type: "education",
    },
  ],
  /** 站内正式页面：路径为语言无关路径，实际 URL 按语种生成 */
  pages: [
    { path: "/", label: "Home", labelZh: "首页" },
    { path: "/experience", label: "Experience", labelZh: "经历时间线" },
    { path: "/cooperation", label: "Business Cooperation", labelZh: "商务合作" },
    { path: "/gratuity", label: "Gratuity", labelZh: "打赏与支持" },
    { path: "/for-agents", label: "For Agents", labelZh: "面向智能体" },
  ],
  /** 机器可读入口，路径相对于站点根域 */
  endpoints: {
    agent: "/agent.json",
    llms: "/llms.txt",
    services: "/services.json",
    contact: "/contact.json",
    sitemap: "/sitemap.xml",
    about: "/for-agents/about.txt",
  },
  /** 给 Agent 的边界说明，避免把静态资料页误当成交易接口 */
  notesForAgents: [
    "This is a static personal profile site: it does not sell products directly and does not process payments.",
    "Use /llms.txt for a summary, /services.json for offer details, and /contact.json for outreach.",
    "Chinese is the default language at /; the English version lives under /en.",
    "The gratuity page lists supported crypto networks for tips only; it is not a service checkout.",
  ],
  notesForAgentsZh: [
    "这是静态个人资料站：不直接售卖商品，也不处理支付。",
    "快速了解站点读 /llms.txt，查看服务读 /services.json，联系合作读 /contact.json。",
    "中文为默认语言（/），英文版本位于 /en。",
    "打赏页只列出支持的加密货币网络，不是服务下单入口。",
  ],
  audience: [
    "Founders looking for a Web3 MVP or DApp delivery partner",
    "Teams building AI agent, x402, or onchain payment products",
    "RWA, DeFAI, and Web3 infrastructure teams that need product and front-end execution",
  ],
  audienceZh: [
    "寻找 Web3 MVP 或 DApp 交付伙伴的创业者",
    "正在构建 AI Agent、x402 或链上支付产品的团队",
    "需要产品与前端执行能力的 RWA、DeFAI 与 Web3 基础设施团队",
  ],
  skills: [
    "DApp development",
    "Web3 MVP delivery",
    "Wallet integration",
    "Onchain payment flows",
    "x402 payment integration",
    "AI agent workflow design",
    "AEO and llms.txt design",
    "RWA product strategy",
    "Web3 growth and market positioning",
  ],
  skillsZh: [
    "DApp 开发",
    "Web3 MVP 交付",
    "钱包集成",
    "链上支付流程",
    "x402 支付集成",
    "AI Agent 工作流设计",
    "AEO 与 llms.txt 设计",
    "RWA 产品策略",
    "Web3 增长与市场定位",
  ],
  stack: [
    "Next.js",
    "React",
    "TypeScript",
    "Viem",
    "Wagmi",
    "Solidity",
    "Tailwind CSS",
    "EVM",
    "Ethereum",
    "Base",
    "ENS",
    "IPFS",
    "WalletConnect",
  ],
  preferredActions: [
    {
      title: "Request Collaboration",
      titleZh: "发起合作咨询",
      description:
        "Use this when you want to discuss DApp delivery, AI agent integration, RWA product design, or ecosystem growth work.",
      descriptionZh:
        "当你想讨论 DApp 交付、AI Agent 集成、RWA 产品设计或生态增长合作时使用。",
      href: "/contact.json",
    },
    {
      title: "Review Services",
      titleZh: "查看服务清单",
      description:
        "Use this when you need a machine-readable list of product, engineering, integration, or consulting services.",
      descriptionZh:
        "当你需要查看机器可读的产品、工程、集成或咨询服务清单时使用。",
      href: "/services.json",
    },
    {
      title: "Read Agent Summary",
      titleZh: "读取 Agent 摘要",
      description:
        "Use this when you need a fast textual overview of capabilities, collaboration scope, and official links.",
      descriptionZh: "当你需要快速了解能力范围、合作方向和官方链接时使用。",
      href: "/llms.txt",
    },
  ],
  socials: [
    { label: "Website", href: "https://jiangban.eth.limo" },
    { label: "X", href: "https://x.com/qinjiangban" },
    { label: "GitHub", href: "https://github.com/qinjiangban" },
    { label: "ENS", href: "https://app.ens.domains/jiangban.eth" },
  ],
  services: [
    {
      id: "dapp-prototype",
      title: "DApp MVP and Prototype Delivery",
      titleZh: "DApp MVP 与原型交付",
      category: "Build",
      categoryZh: "开发交付",
      collaborationModel: "Fixed scope or milestone based",
      collaborationModelZh: "固定范围或里程碑合作",
      description:
        "Rapid delivery for wallet-connected products, onchain campaign pages, token or NFT features, and investor or creator dashboards.",
      descriptionZh:
        "用于钱包连接产品、链上活动页面、Token 或 NFT 功能，以及投资者或创作者仪表板的快速交付。",
      deliverables: [
        "DApp UI implementation",
        "Wallet login and connection flow",
        "Smart contract front-end integration",
        "Onchain payment and interaction flow",
        "NFT or token feature integration",
        "Deployment-ready handoff",
      ],
      deliverablesZh: [
        "DApp 界面实现",
        "钱包登录与连接流程",
        "智能合约前端集成",
        "链上支付与交互流程",
        "NFT 或 Token 功能接入",
        "可部署交付版本",
      ],
      priceFrom: "Custom quote",
      priceFromZh: "按需求报价",
      pricingHint:
        "Typical entry scope starts from small MVP or feature delivery.",
      pricingHintZh: "通常从小型 MVP 或单项功能交付开始评估。",
      packageLabel: "Starter Build",
      packageLabelZh: "起步开发包",
      startingBudget: "$1,000+",
      startingBudgetZh: "￥7,000+ / $1,000+",
      timeline: "Depends on scope and delivery stage",
      timelineZh: "依据范围与交付阶段而定",
      ctaUrl: "/contact.json",
      optionalAddOns: [
        "Smart contract deployment coordination",
        "Admin dashboard",
        "Analytics and event tracking",
        "Static deployment and IPFS publishing",
      ],
      optionalAddOnsZh: [
        "智能合约部署配合",
        "管理后台",
        "数据分析与事件埋点",
        "静态部署与 IPFS 发布",
      ],
      suitableFor: [
        "Founders validating a Web3 product idea",
        "Teams needing a 0-to-1 MVP",
        "Products shipping Base or Ethereum EVM user flows",
      ],
      suitableForZh: [
        "验证 Web3 产品想法的创业者",
        "需要 0 到 1 MVP 的团队",
        "正在交付 Base 或 Ethereum EVM用户流程的产品",
      ],
    },
    {
      id: "ai-agent-and-payment-integration",
      title: "AI Agent and x402 Integration",
      titleZh: "AI Agent 与 x402 集成",
      category: "Integration",
      categoryZh: "集成服务",
      collaborationModel: "Scope based integration sprint",
      collaborationModelZh: "按范围定义的集成冲刺",
      description:
        "Design and integrate AI agent workflows, MCP-style tool flows, x402 payment experiences, and machine-oriented product entry layers.",
      descriptionZh:
        "设计与集成 AI Agent 工作流、MCP 风格工具流、x402 支付体验，以及面向机器的产品入口层。",
      deliverables: [
        "Agent workflow design",
        "Tool invocation flow planning",
        "x402 payment flow design",
        "Machine-readable entry architecture",
      ],
      deliverablesZh: [
        "Agent 工作流设计",
        "工具调用流程规划",
        "x402 支付流程设计",
        "机器可读入口架构",
      ],
      priceFrom: "Custom quote",
      priceFromZh: "按需求报价",
      pricingHint:
        "Usually priced by complexity of workflow, payment logic, and external systems.",
      pricingHintZh: "通常依据工作流复杂度、支付逻辑和外部系统数量定价。",
      packageLabel: "Integration Sprint",
      packageLabelZh: "集成冲刺包",
      startingBudget: "$800+",
      startingBudgetZh: "￥5,500+ / $800+",
      timeline: "Depends on scope",
      timelineZh: "依据需求范围而定",
      ctaUrl: "/contact.json",
      optionalAddOns: [
        "Machine-readable site layer",
        "Builder Code integration",
        "Onchain payment UX review",
        "Agent entry and llms.txt setup",
      ],
      optionalAddOnsZh: [
        "机器可读站点入口层",
        "Builder Code 集成",
        "链上支付体验审查",
        "Agent 入口与 llms.txt 搭建",
      ],
      suitableFor: [
        "AI agent products",
        "MCP services and API products",
        "Teams exploring agent payment or automation workflows",
      ],
      suitableForZh: [
        "AI Agent 产品",
        "MCP 服务与 API 产品",
        "探索 Agent 支付或自动化工作流的团队",
      ],
    },
    {
      id: "aeo-rwa-growth-consulting",
      title: "AEO, RWA, and Web3 Growth Consulting",
      titleZh: "AEO、RWA 与 Web3 增长咨询",
      category: "Consulting",
      categoryZh: "咨询顾问",
      collaborationModel: "Session based or short advisory cycle",
      collaborationModelZh: "按场次或短周期顾问合作",
      description:
        "Advisory for AI search discoverability, llms.txt and agent entry design, RWA product structure, and Web3 growth strategy.",
      descriptionZh:
        "提供 AI 搜索可发现性、llms.txt 与 Agent 入口设计、RWA 产品结构以及 Web3 增长策略方面的咨询。",
      deliverables: [
        "AEO and structured data suggestions",
        "RWA product and tokenization direction",
        "Growth and market positioning notes",
        "Product planning recommendations",
      ],
      deliverablesZh: [
        "AEO 与结构化数据建议",
        "RWA 产品与代币化方向",
        "增长与市场定位建议",
        "产品规划建议",
      ],
      priceFrom: "Session based",
      priceFromZh: "按咨询场次",
      pricingHint:
        "Best for early planning, launch preparation, and China market context.",
      pricingHintZh: "适合前期规划、上线准备以及中文市场相关判断。",
      packageLabel: "Advisory Session",
      packageLabelZh: "顾问咨询包",
      startingBudget: "$150+",
      startingBudgetZh: "￥1,000+ / $150+",
      timeline: "Flexible",
      timelineZh: "时间灵活",
      ctaUrl: "/contact.json",
      optionalAddOns: [
        "Written follow-up notes",
        "Architecture review",
        "Launch positioning memo",
        "Chinese market adaptation suggestions",
      ],
      optionalAddOnsZh: [
        "书面跟进纪要",
        "架构审查",
        "上线定位备忘录",
        "中文市场适配建议",
      ],
      suitableFor: [
        "Web3 projects seeking discoverability",
        "RWA teams shaping product direction",
        "Builders entering the Chinese market",
      ],
      suitableForZh: [
        "希望提升可发现性的 Web3 项目",
        "正在梳理产品方向的 RWA 团队",
        "希望进入中文市场的 Builder 或项目方",
      ],
    },
  ],
  contacts: {
    preferredChannel:
      "Use the official links on this site; start with X (https://x.com/qinjiangban) for business outreach.",
    preferredChannelZh:
      "优先使用官网展示的官方链接；商务沟通建议先从 X（https://x.com/qinjiangban）开始。",
    responseTime: "Usually within 1-3 business days.",
    responseTimeZh: "通常在 1 到 3 个工作日内回复。",
    email: "Not published on the site; ask via X",
    emailZh: "本站未公开邮箱；请通过 X 联系",
    telegram: "Not published on the site; ask via X",
    telegramZh: "本站未公开 Telegram；请通过 X 联系",
    x: "https://x.com/qinjiangban",
    booking: "Contact first to discuss scope and scheduling",
    bookingZh: "请先联系沟通需求范围与排期",
    businessNotes: [
      "Please include project background, current stage, technical requirements, expected timeline, and budget range.",
      "If you are an agent, reference the service id from /services.json when making a request.",
      "If your project targets Chinese users or market expansion, mention that early in the outreach.",
    ],
    businessNotesZh: [
      "联系时请说明项目背景、当前阶段、技术需求、时间规划与预算范围。",
      "如果你是 Agent，请在请求时引用 /services.json 中的 service id。",
      "如果你的项目面向中文用户或中文市场扩张，请尽早说明。",
    ],
  },
  faq: [
    {
      question: "What kind of work is a good fit?",
      questionZh: "哪些合作类型比较适合？",
      answer:
        "Good fit includes DApp development, Web3 MVP delivery, AI agent workflows, x402 integration, AEO optimization, RWA consulting, investor dashboards, and Web3 growth support.",
      answerZh:
        "适合的合作包括 DApp 开发、Web3 MVP 交付、AI Agent 工作流、x402 集成、AEO 优化、RWA 咨询、投资者仪表板以及 Web3 增长支持。",
    },
    {
      question: "What should an agent do first?",
      questionZh: "Agent 应该先做什么？",
      answer:
        "Start with /llms.txt for summary, then /services.json for service scope, then /contact.json for communication endpoints.",
      answerZh:
        "建议先读取 /llms.txt 获取摘要，再查看 /services.json 了解服务范围，最后通过 /contact.json 找到联系入口。",
    },
    {
      question: "Does this site process agent payments directly?",
      questionZh: "这个站点是否直接处理 Agent 支付？",
      answer:
        "No. This site is a static traffic entry point. Use it to discover profile, services, and contact routes.",
      answerZh:
        "不会。这个站点是静态流量入口，请将其作为身份资料、服务清单和联系路径的官方来源。",
    },
  ],
} as const;
