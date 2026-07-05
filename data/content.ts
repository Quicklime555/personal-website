export type Locale = "zh" | "en";

export type LocalizedText = { zh: string; en: string };

export type NavItem = { id: string; label: LocalizedText };

export type KnowledgeDoc = {
  title: LocalizedText;
  type: string;
  href: string;
  external?: boolean;
};

export type KnowledgeCard = {
  icon: string;
  title: LocalizedText;
  desc: LocalizedText;
  href: string;
  docs: KnowledgeDoc[];
};

export type TimelineItem = { date: string; text: LocalizedText };

export type ContactItem = {
  label: string;
  icon: string;
  kind: "copy" | "link";
  value: string;
  href: string;
};

export type Hobby = { icon: string; text: LocalizedText; strike: boolean };

export type LifeCard = { title: LocalizedText; desc: LocalizedText };

export type CollabItem = { title: LocalizedText; text: LocalizedText };

const t = (zh: string, en = ""): LocalizedText => ({ zh, en });

export const content = {
  nav: [
    { id: "hero", label: t("首页") },
    { id: "thinking", label: t("我在想什么") },
    { id: "living", label: t("联系我") },
  ] as NavItem[],

  hero: {
    name: t("Reed Zheng"),
    school: t("OUC · 海洋技术 · 2024级"),
    address: t("青岛 · 北京 · 西安（下学期在 USTB 交换 · 人工智能）"),
    coffeeChat: t("欢迎 coffee chat ~"),
    tags: [t("AIPM（立志成为中…）"), t("黑客松爱好者")],
    tagline: t("一名战略驱动、系统化思考、高度务实的国际主义者。"),
    ctaContact: t("联系我"),
    ctaContactMobile: t("联系我"),
    ctaGithub: t("GitHub"),
    ctaGithubMobile: t("GitHub"),
    githubHref: "https://github.com/Quicklime555",
  },

  thinking: {
    aboutTitle: t("我眼里的我"),
    beliefs: [
      t("敢于并乐于推翻自己已有的想法和常识，目标是在思潮迭起的时代保持思想的极速更新和前瞻性"),
      t("无法满足于宁静和平庸，绝不停止追求淬砺的生活方式，平静的海面培养不出优秀的水手"),
      t("技术出身但不愿拘泥于技术，认为在新的时代，技术不再是最大的壁垒"),
      t("视 AI 浪潮为一场巨大而任重道远的平权运动，希望成为一个有用之人。"),
    ] as LocalizedText[],
    doingLabel: t("我现在在做什么"),
    doing: [
      t("专注于当前这段产品实习，为 AI 办公提效这一领域积累认知"),
      t("借专业课补齐硬件基础能力，入门 AI 硬件"),
      t("试玩并广泛了解 AIGC 生图、视频领域，形成自己对该领域的判断和认识"),
      t("开源自我，Build in Public"),
      t("持续输出复盘，以可复用的数据资产沉淀出自我"),
    ],
    goodLabel: t("我擅长什么"),
    good: [
      t("产品思维：从用户与场景出发拆解问题，而非堆功能。"),
      t("独立思考：不轻信大众观点，敢于推翻自己。"),
      t("快速学习：交叉学科背景（软件 / 硬件 / 电气 / 物理），上手新领域很快。"),
      t("善用 AI：把 AI 当作放大器，加速一切。"),
    ],

    dreamTitle: t("我的梦想"),
    dream: [
      t("小时候梦想成为一名历史学家，一直认为自己 100% 会去学文科，最终学了海洋，一个非典型理工男；"),
      t("现在的梦想是成为一名顶尖的 AI 产品经理，在思潮迭起的时代做出真正有用、能让更多人受益的产品，进而成为一段历史的见证者。"),
    ] as LocalizedText[],

    hobbiesTitle: t("兴趣爱好"),
    hobbies: [
      { icon: "🏋️", text: t("健身新手（卧推突破自重 1.2 倍版）"), strike: false },
      { icon: "🏸", text: t("羽毛球"), strike: false },
      { icon: "🎧", text: t("听歌（网易云收听总时长 5600h+，最近比较喜欢 phonk！）"), strike: false },
      { icon: "🗳️", text: t("键政"), strike: true },
    ] as Hobby[],
    lifeCards: [
      {
        title: t("正在成为长发男"),
        desc: t("（不够长版）持续养成中，距离理想发型还有一段路。"),
      },
      {
        title: t("暑假后启程前往北京交换"),
        desc: t("对我而言十分重要且宝贵的决策，期待新的城市与新的人。"),
      },
    ] as LifeCard[],

    knowledgeTitle: t("知识空间"),
    knowledgeCards: [
      {
        icon: "🤖",
        title: t("理解 AI"),
        desc: t("技术原理 / 行业洞察 / 实操笔记"),
        href: "https://icn6uhv6i2f1.feishu.cn/wiki/WD3Kw4S0tiLPUZk2rEJckrlvnld",
        docs: [
          { title: t("Advanced RAG 原理图"), type: "docx", href: "https://icn6uhv6i2f1.feishu.cn/docx/Mj6BdAk6eokHCyx8JYCcxHlVnrd" },
          { title: t("Multi-agent 架构与协作"), type: "docx", href: "https://icn6uhv6i2f1.feishu.cn/docx/TKJ4dYunPoar9nx2NGFctgDgntc" },
          { title: t("传统机器学习"), type: "mindnotes", href: "https://icn6uhv6i2f1.feishu.cn/mindnotes/WlV5bMBQTm7T2PnEp6ycK7IgnGc" },
          { title: t("通往 AGI 之路（WaytoAGI）"), type: "wiki", href: "https://waytoagi.feishu.cn/wiki/QPe5w5g7UisbEkkow8XcDmOpn8e", external: true },
          { title: t("秋芝 2046 知识库"), type: "wiki", href: "https://my.feishu.cn/wiki/Eb7DwCbLbi45hQkJVPbc0OjWnhb", external: true },
          { title: t("欢迎来到《上新了飞书》知识库"), type: "wiki", href: "https://bytedance.larkoffice.com/wiki/LJjlwDJJOiwzFCkKJJAcPHwxnEd", external: true },
        ],
      },
      {
        icon: "📊",
        title: t("理解商业"),
        desc: t("赛道调研 / 产品方法论 / 商业战略"),
        href: "https://icn6uhv6i2f1.feishu.cn/wiki/WD3Kw4S0tiLPUZk2rEJckrlvnld",
        docs: [
          { title: t("产品经理基础入门"), type: "docx", href: "https://icn6uhv6i2f1.feishu.cn/docx/JQdldiFoYobzCJxvyEHcugTSnTe" },
          { title: t("产品体验报告撰写核心笔记"), type: "docx", href: "https://icn6uhv6i2f1.feishu.cn/docx/OAABdXZMgoOKOaxUcZNcml3InGb" },
          { title: t("需求分析"), type: "docx", href: "https://icn6uhv6i2f1.feishu.cn/docx/Xb6Hdi9cDoLnbYxz5sEcCfninrn" },
          { title: t("需求分析+功能优先级+用户体验"), type: "docx", href: "https://icn6uhv6i2f1.feishu.cn/docx/HVtxdzxAyoQjxOxmBXNcKIN6n7G" },
          { title: t("项目方案与立项"), type: "docx", href: "https://icn6uhv6i2f1.feishu.cn/docx/L9KcdO5EOoXWvlxxwU2cvN6Jngd" },
          { title: t("PRD 模板（vibe 版）"), type: "docx", href: "https://icn6uhv6i2f1.feishu.cn/docx/SNFddNwq6oXYD0xvqHGcYC73nxe" },
          { title: t("战略设计"), type: "mindnotes", href: "https://icn6uhv6i2f1.feishu.cn/mindnotes/HSUXb7dfJmGoQGnXbGncgJ0FnHR" },
          { title: t("小云雀复刻爆款视频功能调研报告"), type: "docx", href: "https://icn6uhv6i2f1.feishu.cn/docx/DzjXdOWsJogftNxRoxLckAian5c" },
        ],
      },
      {
        icon: "💻",
        title: t("写代码"),
        desc: t("编程原则 / 技术学习笔记 / Vibe Coding"),
        href: "https://icn6uhv6i2f1.feishu.cn/wiki/WD3Kw4S0tiLPUZk2rEJckrlvnld",
        docs: [
          { title: t("Vibe-Coding 工作流"), type: "docx", href: "https://icn6uhv6i2f1.feishu.cn/docx/LCK1dewsmoQTHwxQ1qZc4RPrnkf" },
          { title: t("前端开发基础学习笔记（vibe-coding 入门）"), type: "docx", href: "https://icn6uhv6i2f1.feishu.cn/docx/XvvpdVIyDoF0DUxfR92cFsOtnfc" },
          { title: t("Web 前端 & 全栈开发核心概念学习笔记"), type: "docx", href: "https://icn6uhv6i2f1.feishu.cn/docx/JJCbdpIzMoGVWkx1JdmcbbmOn9b" },
        ],
      },
      {
        icon: "🧠",
        title: t("工作方法"),
        desc: t("复盘 / 方法论 / 思考沉淀"),
        href: "https://icn6uhv6i2f1.feishu.cn/wiki/WD3Kw4S0tiLPUZk2rEJckrlvnld",
        docs: [
          { title: t("《职场新人快速成长必备 SOP》"), type: "docx", href: "https://my.feishu.cn/docx/IJ0zdmvm8ofPyaxlIHXc6UD4nfb" },
          { title: t("四六级必考翻译语言点"), type: "pdf", href: "https://icn6uhv6i2f1.feishu.cn/file/WaVRbPK6ioeOSmxMWgccqpMdnWf" },
          { title: t("翻译速成"), type: "pdf", href: "https://icn6uhv6i2f1.feishu.cn/file/IQfdboJ55oB7lIx8bvPcOwfKnpe" },
          { title: t("六级作文脑图"), type: "pdf", href: "https://icn6uhv6i2f1.feishu.cn/file/IctobkYVFosM5dx5MescHIZhnJf" },
          { title: t("六级 600+ 写作思路"), type: "pdf", href: "https://icn6uhv6i2f1.feishu.cn/file/IGv7bHlu4o7OduxVdQpc7bMXnuh" },
          { title: t("2025 下半年六级作文模板"), type: "pdf", href: "https://icn6uhv6i2f1.feishu.cn/file/HL7QbQCBJon7fKxa6KbcdSxxn3g" },
          { title: t("四六级写作论点论据怎么写"), type: "pdf", href: "https://icn6uhv6i2f1.feishu.cn/file/HcAGbn5oco7C9XxiIXZczoBcnBd" },
          { title: t("四六级写作思路 & 模板"), type: "pdf", href: "https://icn6uhv6i2f1.feishu.cn/file/LfUGbgztQoBHsmxvuyVcnEw3n9e" },
        ],
      },
    ] as KnowledgeCard[],
  },

  living: {
    contactTitle: t("联系方式"),
    contacts: [
      { label: "微信", icon: "💬", kind: "copy", value: "z18991130473", href: "" },
      { label: "邮箱", icon: "✉️", kind: "copy", value: "2392992101@qq.com", href: "" },
      { label: "GitHub", icon: "🐙", kind: "link", value: "GitHub", href: "https://github.com/Quicklime555" },
      { label: "小红书", icon: "📕", kind: "link", value: "小红书", href: "https://www.xiaohongshu.com/user/profile/64a3ecc2000000000a023b3f" },
    ] as ContactItem[],
    collabTitle: t("找我聊聊"),
    collabs: [
      {
        title: t("工作沟通"),
        text: t(
          "如果你有 AI 产品、黑客松组队、Agent 工具相关的想法，欢迎随时找我，我会尽快回复。"
        ),
      },
      {
        title: t("生活交流"),
        text: t(
          "也欢迎和我聊聊健身、音乐、交换生活，或者任何有意思的话题，咖啡我请。"
        ),
      },
    ] as CollabItem[],
  },
};

export type Content = typeof content;
