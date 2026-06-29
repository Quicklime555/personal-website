export type Locale = "zh" | "en";

export type LocalizedText = { zh: string; en: string };

export type NavItem = { id: string; label: LocalizedText };

export type KnowledgeCard = {
  icon: string;
  title: LocalizedText;
  desc: LocalizedText;
  href: string;
};

export type ProjectCard = {
  name: LocalizedText;
  status: LocalizedText;
  placeholder: LocalizedText;
};

export type TimelineItem = { date: string; text: LocalizedText };

export type ContactItem = { label: string; value: string; href: string };

const t = (zh: string, en = ""): LocalizedText => ({ zh, en });

export const content = {
  nav: [
    { id: "hero", label: t("首页") },
    { id: "thinking", label: t("我在想什么") },
    { id: "doing", label: t("我在做什么") },
    { id: "living", label: t("我的另一面") },
  ] as NavItem[],

  hero: {
    name: t("Reed Zheng"),
    title: t("AI Product Builder · 用 AI 加速一切"),
    school: t("中国海洋大学 · 海洋技术 · 2024级"),
    tags: [t("AI 产品经理"), t("Agent 探索者"), t("黑客松爱好者")],
    quote: t("任何一条路走下去，人会越来越少。"),
    ctaPrimary: t("看看我在想什么 ↓"),
    ctaSecondary: t("联系我"),
  },

  thinking: {
    beliefsTitle: t("我相信什么"),
    beliefs: [
      t("AI 是放大器，先有清晰的判断，再谈加速。"),
      t("产品的核心是理解人，而不是堆功能。"),
      t("学习靠输出驱动，写下来才算真的懂。"),
      t("先行动，再迭代，别等准备好。"),
    ],
    knowledgeTitle: t("知识空间"),
    knowledgeCards: [
      { icon: "🤖", title: t("理解 AI"), desc: t("技术原理 / 行业洞察 / 实操笔记"), href: "#" },
      { icon: "📊", title: t("理解商业"), desc: t("赛道调研 / 产品方法论"), href: "#" },
      { icon: "💻", title: t("写代码"), desc: t("编程原则 / 技术学习笔记"), href: "#" },
      { icon: "🧠", title: t("工作方法"), desc: t("复盘 / 方法论 / 思考沉淀"), href: "#" },
    ] as KnowledgeCard[],
  },

  doing: {
    nowTitle: t("我现在在做"),
    now: [
      t("参与 AGI 孵化营，研究 Agent / MCP。"),
      t("坚持飞书日报 90+ 天。"),
      t("调研 AI 产品赛道与方法论。"),
    ],
    projectsTitle: t("项目展示"),
    projects: [
      { name: t("项目占位 A"), status: t("进行中"), placeholder: t("敬请期待") },
      { name: t("项目占位 B"), status: t("筹备中"), placeholder: t("敬请期待") },
    ] as ProjectCard[],
    timelineTitle: t("成就轨迹"),
    timeline: [
      { date: "2026.06", text: t("报名 AdventureX") },
      { date: "2026.05", text: t("完成 AI Agent 调研") },
      { date: "2026.03", text: t("开始坚持飞书日报") },
    ] as TimelineItem[],
  },

  living: {
    hobbiesTitle: t("爱好"),
    hobbies: [t("健身"), t("每天试新 AI 工具"), t("阅读"), t("骑行")],
    contactTitle: t("联系方式"),
    contacts: [
      { label: "微信", value: "your-wechat", href: "#" },
      { label: "邮箱", value: "your@email.com", href: "mailto:your@email.com" },
      { label: "GitHub", value: "github.com/yourname", href: "#" },
    ] as ContactItem[],
    collabTitle: t("合作与沟通"),
    collabDirections: [t("AI 产品合作"), t("黑客松组队"), t("Agent 工具交流")],
    collabStyle: t("习惯直接、坦诚的沟通，重视效率，欢迎随时交流想法。"),
  },
};

export type Content = typeof content;
