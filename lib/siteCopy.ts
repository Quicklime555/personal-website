import type { Locale } from "@/data/content";

export const siteCopy = {
  nav: {
    zh: ["首页", "我眼里的我", "联系方式"],
    en: ["Home", "Mindset", "Contact"],
  },
  hero: {
    zh: {
      school: "OUC · 海洋技术 · 2024级",
      address: "青岛 · 北京 · 西安（下学期在 USTB 交换 · 人工智能）",
      coffeeChat: "欢迎 coffee chat ~",
      badges: ["AIPM（立志成为中…）", "黑客松爱好者"],
      tagline: "一名战略驱动、系统化思考、高度务实的国际主义者。",
      cta: "联系我",
    },
    en: {
      school: "OUC · Marine Technology · Class of 2024",
      address: "Qingdao · Beijing · Xi'an (USTB exchange next term · Artificial Intelligence)",
      coffeeChat: "Coffee chats are welcome.",
      badges: ["Aspiring AI PM", "Hackathon builder"],
      tagline: "A strategy-driven, systems-minded, and highly pragmatic internationalist.",
      cta: "Contact Me",
    },
  },
  beliefs: {
    title: { zh: "我眼里的我", en: "How I See Myself" },
    en: [
      "I revise my own assumptions aggressively and try to keep my thinking current in fast-moving fields.",
      "I do not want a flat life. I look for high-agency work, sharper environments, and harder problems.",
      "I came from a technical background, but I do not worship technique for its own sake.",
      "I see AI as a long, serious equalizing force and want to be useful inside that shift.",
    ],
  },
  current: {
    title: { zh: "我的当下", en: "What I'm Doing Now" },
    doingLabel: { zh: "我现在在做什么", en: "What I'm doing" },
    goodLabel: { zh: "我擅长什么", en: "What I'm good at" },
    doingEn: [
      "Building product intuition through my current AI product internship and office-efficiency workflows.",
      "Using coursework to strengthen my hardware foundations and move toward AI hardware systems.",
      "Studying AIGC image and video tools broadly enough to form my own judgment, not just consume hype.",
      "Working in public and treating every project as reusable process, not one-off output.",
      "Writing structured retrospectives so knowledge becomes an asset instead of memory.",
    ],
    goodEn: [
      "Product thinking: start from users and scenes instead of piling on features.",
      "Independent judgment: I do not outsource my beliefs to consensus.",
      "Fast learning across software, hardware, electronics, and applied AI contexts.",
      "Using AI as leverage to speed up research, prototyping, and decision loops.",
    ],
  },
  dream: {
    title: { zh: "我的梦想", en: "What I'm Building Toward" },
    en: [
      "I used to think I would definitely become a humanities student. Instead I entered ocean technology and grew into a very non-typical engineering student.",
      "Now I want to become a top-tier AI product manager and help build products that are genuinely useful in this era of rapid change.",
    ],
  },
  hobbies: {
    title: { zh: "兴趣爱好", en: "Hobbies" },
    tagsEn: [
      "Gym beginner (bench press at 1.2x bodyweight)",
      "Badminton",
      "Music (5600h+ on NetEase Cloud, recently into phonk)",
      "Keyboard politics",
    ],
    cardsEn: [
      {
        title: "Becoming a long-haired guy",
        desc: "Still in progress. I am some distance away from the exact version I have in mind.",
      },
      {
        title: "Heading to Beijing for exchange after summer",
        desc: "An important decision for me, and one I am treating as a new city, new people, new operating system moment.",
      },
    ],
  },
  knowledge: {
    title: { zh: "知识空间", en: "Knowledge Space" },
    cardsEn: [
      { title: "Understand AI", desc: "Core concepts / industry signals / applied notes" },
      { title: "Understand Business", desc: "Market research / product methods / business strategy" },
      { title: "Write Code", desc: "Programming principles / technical notes / vibe coding" },
      { title: "Work Methods", desc: "Retrospectives / methods / deliberate thinking" },
    ],
  },
  contact: {
    title: { zh: "联系方式", en: "Ways to Reach Me" },
    copied: { zh: "已复制", en: "Copied" },
    open: { zh: "打开主页", en: "Open profile" },
    items: {
      zh: [
        { label: "微信", icon: "💬", kind: "copy", value: "z18991130473", href: "" },
        { label: "邮箱", icon: "✉️", kind: "copy", value: "2392992101@qq.com", href: "" },
        { label: "GitHub", icon: "💻", kind: "link", value: "GitHub", href: "https://github.com/Quicklime555" },
        { label: "小红书", icon: "📕", kind: "link", value: "小红书", href: "https://www.xiaohongshu.com/user/profile/64a3ecc2000000000a023b3f" }
      ],
      en: [
        { label: "WeChat", icon: "💬", kind: "copy", value: "z18991130473", href: "" },
        { label: "Email", icon: "✉️", kind: "copy", value: "2392992101@qq.com", href: "" },
        { label: "GitHub", icon: "💻", kind: "link", value: "GitHub", href: "https://github.com/Quicklime555" },
        { label: "Xiaohongshu", icon: "📕", kind: "link", value: "Xiaohongshu", href: "https://www.xiaohongshu.com/user/profile/64a3ecc2000000000a023b3f" }
      ],
    },
  },
  collab: {
    title: { zh: "找我聊聊", en: "Start a Conversation" },
    cards: {
      zh: [
        {
          title: "工作沟通",
          text: "如果你有 AI 产品、黑客松组队、Agent 工具相关的想法，欢迎随时找我，我会尽快回复。",
        },
        {
          title: "生活交流",
          text: "也欢迎和我聊健身、音乐、交换生活，或者任何有意思的话题，咖啡我请。",
        },
      ],
      en: [
        {
          title: "Work",
          text: "If you want to talk about AI products, hackathon teams, or agent tooling, reach out anytime.",
        },
        {
          title: "Life",
          text: "I am also happy to talk about training, music, exchange life, or anything genuinely interesting.",
        },
      ],
    },
    kicker: { zh: "最后一个 CTA", en: "Final CTA" },
    heading: { zh: "和你的下一个思考伙伴聊聊。", en: "Talk to your next thinking partner." },
    body: {
      zh: "我希望这个网站不只是一个静态名片，而是一个持续发出信号的入口。你如果有想法，欢迎随时来聊。",
      en: "I want this site to be more than a static profile. It should work as a live signal. If you have an idea, start the conversation.",
    },
  },
} as const;

export function fromLocale<T>(value: { zh: T; en: T }, locale: Locale): T {
  return value[locale];
}


