# 个人网站（第一版骨架）实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 搭建一个 Next.js 个人网站第一版骨架，含 4 个 Layer 的单页滚动结构、清爽亮色样式、占位内容，文案集中管理且预留双语。

**Architecture:** Next.js App Router 单页应用。`data/content.ts` 作为唯一内容来源（每字段预留 `{ zh, en }`），`lib/i18n.ts` 提供语言选值函数，`page.tsx` 按顺序拼装 4 个 section 组件，每个 section 只负责渲染、从 content 读数据，`ui/*` 为无状态展示小组件。

**Tech Stack:** Next.js (App Router) + React + TypeScript + Tailwind CSS。

**验证策略说明:** 本项目交付物为展示型前端骨架，组件以纯渲染为主，逻辑极少。因此验证以 `npm run build`、`npm run lint` 通过和页面可正常渲染为准，而非对展示组件强加单元测试。唯一含逻辑的 `lib/i18n.ts` 采用 TDD。

---

## Task 1: 初始化 Next.js 项目

**Files:**
- Create: 整个 Next.js 脚手架（含 `package.json`、`tsconfig.json`、`next.config.ts`、`app/layout.tsx`、`app/page.tsx`、`app/globals.css`、Tailwind 配置）

- [ ] **Step 1: 在项目根目录运行脚手架命令**

当前目录已存在 `.git`、`.gitignore`、`docs/`。使用 `.` 在当前目录初始化，遇到非空目录提示选择继续。

Run:
```bash
npx create-next-app@latest . --typescript --tailwind --app --eslint --no-src-dir --import-alias "@/*" --use-npm --yes
```
Expected: 生成 `app/`、`package.json`、`tailwind` 相关配置，命令以成功退出。若提示目录非空，确认继续（保留现有 `.git`/`docs`）。

- [ ] **Step 2: 验证开发依赖可构建**

Run: `npm run build`
Expected: 构建成功，生成 `.next/`，无报错。

- [ ] **Step 3: 提交**

```bash
git add -A
git commit -m "chore: scaffold Next.js app with TypeScript and Tailwind"
```

---

## Task 2: 定义内容数据结构与占位文案

**Files:**
- Create: `data/content.ts`

- [ ] **Step 1: 编写 content.ts**

包含全部文案，每条可双语字段用 `{ zh: string; en: string }`。第一版 en 暂等于 zh 或留空字符串。

Create `data/content.ts`:
```typescript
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
```

- [ ] **Step 2: 验证类型通过**

Run: `npx tsc --noEmit`
Expected: 无类型错误。

- [ ] **Step 3: 提交**

```bash
git add data/content.ts
git commit -m "feat: add centralized bilingual content data"
```

---

## Task 3: 实现语言切换逻辑（TDD）

**Files:**
- Create: `lib/i18n.ts`
- Test: `lib/i18n.test.ts`

- [ ] **Step 1: 写失败测试**

Create `lib/i18n.test.ts`:
```typescript
import { describe, it, expect } from "vitest";
import { pick } from "./i18n";

describe("pick", () => {
  it("returns zh value for zh locale", () => {
    expect(pick({ zh: "你好", en: "Hi" }, "zh")).toBe("你好");
  });

  it("returns en value for en locale", () => {
    expect(pick({ zh: "你好", en: "Hi" }, "en")).toBe("Hi");
  });

  it("falls back to zh when en is empty", () => {
    expect(pick({ zh: "你好", en: "" }, "en")).toBe("你好");
  });
});
```

- [ ] **Step 2: 安装并配置 vitest，运行测试确认失败**

Run:
```bash
npm install -D vitest
npx vitest run lib/i18n.test.ts
```
Expected: FAIL，提示找不到 `./i18n` 或 `pick`。

- [ ] **Step 3: 实现 i18n.ts**

Create `lib/i18n.ts`:
```typescript
import type { Locale, LocalizedText } from "@/data/content";

export function pick(text: LocalizedText, locale: Locale): string {
  if (locale === "en") {
    return text.en && text.en.length > 0 ? text.en : text.zh;
  }
  return text.zh;
}
```

- [ ] **Step 4: 运行测试确认通过**

Run: `npx vitest run lib/i18n.test.ts`
Expected: PASS，3 个用例全过。

- [ ] **Step 5: 提交**

```bash
git add lib/i18n.ts lib/i18n.test.ts package.json package-lock.json
git commit -m "feat: add i18n pick helper with fallback"
```

---

## Task 4: 实现可复用 UI 小组件

**Files:**
- Create: `components/ui/SectionTitle.tsx`
- Create: `components/ui/Tag.tsx`

- [ ] **Step 1: 编写 SectionTitle**

Create `components/ui/SectionTitle.tsx`:
```tsx
export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-2xl font-semibold tracking-tight text-neutral-900 mb-6">
      {children}
    </h2>
  );
}
```

- [ ] **Step 2: 编写 Tag**

Create `components/ui/Tag.tsx`:
```tsx
export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-md border border-neutral-200 bg-white px-3 py-1 text-sm text-neutral-700">
      {children}
    </span>
  );
}
```

- [ ] **Step 3: 验证类型**

Run: `npx tsc --noEmit`
Expected: 无错误。

- [ ] **Step 4: 提交**

```bash
git add components/ui
git commit -m "feat: add reusable SectionTitle and Tag components"
```

---

## Task 5: 实现顶部导航 Nav

**Files:**
- Create: `components/Nav.tsx`

- [ ] **Step 1: 编写 Nav（含锚点 + 语言切换占位）**

Create `components/Nav.tsx`:
```tsx
"use client";

import { useState } from "react";
import { content, type Locale } from "@/data/content";
import { pick } from "@/lib/i18n";

export function Nav() {
  const [locale, setLocale] = useState<Locale>("zh");

  return (
    <nav className="sticky top-0 z-50 border-b border-neutral-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
        <span className="font-semibold text-neutral-900">Reed Zheng</span>
        <div className="flex items-center gap-5">
          {content.nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-sm text-neutral-600 hover:text-neutral-900"
            >
              {pick(item.label, locale)}
            </a>
          ))}
          <button
            onClick={() => setLocale(locale === "zh" ? "en" : "zh")}
            className="rounded-md border border-neutral-200 px-2 py-1 text-xs text-neutral-600 hover:text-neutral-900"
          >
            {locale === "zh" ? "EN" : "中"}
          </button>
        </div>
      </div>
    </nav>
  );
}
```

注：第一版语言状态在 Nav 内部，section 默认渲染中文；后续微调时再把 locale 提升为全局上下文。

- [ ] **Step 2: 验证类型**

Run: `npx tsc --noEmit`
Expected: 无错误。

- [ ] **Step 3: 提交**

```bash
git add components/Nav.tsx
git commit -m "feat: add top navigation with anchors and lang toggle"
```

---

## Task 6: 实现 Hero（Layer 1）

**Files:**
- Create: `components/sections/Hero.tsx`

- [ ] **Step 1: 编写 Hero**

Create `components/sections/Hero.tsx`:
```tsx
import { content } from "@/data/content";
import { Tag } from "@/components/ui/Tag";

export function Hero() {
  const h = content.hero;
  return (
    <section id="hero" className="mx-auto max-w-4xl px-6 py-24">
      <p className="text-sm text-neutral-500">{h.school.zh}</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-neutral-900">
        {h.name.zh}
      </h1>
      <p className="mt-3 text-lg text-neutral-600">{h.title.zh}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {h.tags.map((tag) => (
          <Tag key={tag.zh}>{tag.zh}</Tag>
        ))}
      </div>
      <p className="mt-8 text-base italic text-neutral-500">“{h.quote.zh}”</p>
      <div className="mt-8 flex gap-3">
        <a
          href="#thinking"
          className="rounded-lg bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-700"
        >
          {h.ctaPrimary.zh}
        </a>
        <a
          href="#living"
          className="rounded-lg border border-neutral-300 px-5 py-2.5 text-sm font-medium text-neutral-700 hover:border-neutral-400"
        >
          {h.ctaSecondary.zh}
        </a>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: 验证类型**

Run: `npx tsc --noEmit`
Expected: 无错误。

- [ ] **Step 3: 提交**

```bash
git add components/sections/Hero.tsx
git commit -m "feat: add Hero section (Layer 1)"
```

---

## Task 7: 实现 Thinking（Layer 2）

**Files:**
- Create: `components/sections/Thinking.tsx`

- [ ] **Step 1: 编写 Thinking（信念 + 知识空间卡片）**

Create `components/sections/Thinking.tsx`:
```tsx
import { content } from "@/data/content";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function Thinking() {
  const th = content.thinking;
  return (
    <section id="thinking" className="mx-auto max-w-4xl px-6 py-20">
      <SectionTitle>{th.beliefsTitle.zh}</SectionTitle>
      <ul className="space-y-3">
        {th.beliefs.map((b) => (
          <li key={b.zh} className="text-neutral-700">
            — {b.zh}
          </li>
        ))}
      </ul>

      <div className="mt-14">
        <SectionTitle>{th.knowledgeTitle.zh}</SectionTitle>
        <div className="grid gap-4 sm:grid-cols-2">
          {th.knowledgeCards.map((card) => (
            <a
              key={card.title.zh}
              href={card.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-neutral-200 bg-white p-5 transition hover:border-neutral-400 hover:shadow-sm"
            >
              <div className="text-2xl">{card.icon}</div>
              <h3 className="mt-3 font-semibold text-neutral-900">
                {card.title.zh}
              </h3>
              <p className="mt-1 text-sm text-neutral-500">{card.desc.zh}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: 验证类型**

Run: `npx tsc --noEmit`
Expected: 无错误。

- [ ] **Step 3: 提交**

```bash
git add components/sections/Thinking.tsx
git commit -m "feat: add Thinking section with knowledge cards (Layer 2)"
```

---

## Task 8: 实现 Doing（Layer 3）

**Files:**
- Create: `components/sections/Doing.tsx`

- [ ] **Step 1: 编写 Doing（在做 + 项目 + 时间线）**

Create `components/sections/Doing.tsx`:
```tsx
import { content } from "@/data/content";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function Doing() {
  const d = content.doing;
  return (
    <section id="doing" className="bg-neutral-50">
      <div className="mx-auto max-w-4xl px-6 py-20">
        <SectionTitle>{d.nowTitle.zh}</SectionTitle>
        <ul className="space-y-3">
          {d.now.map((n) => (
            <li key={n.zh} className="text-neutral-700">
              — {n.zh}
            </li>
          ))}
        </ul>

        <div className="mt-14">
          <SectionTitle>{d.projectsTitle.zh}</SectionTitle>
          <div className="grid gap-4 sm:grid-cols-2">
            {d.projects.map((p) => (
              <div
                key={p.name.zh}
                className="rounded-xl border border-dashed border-neutral-300 bg-white p-5"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-neutral-900">{p.name.zh}</h3>
                  <span className="rounded-md bg-neutral-100 px-2 py-0.5 text-xs text-neutral-500">
                    {p.status.zh}
                  </span>
                </div>
                <p className="mt-3 text-sm text-neutral-400">{p.placeholder.zh}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14">
          <SectionTitle>{d.timelineTitle.zh}</SectionTitle>
          <ul className="space-y-3">
            {d.timeline.map((item) => (
              <li key={item.date} className="flex gap-4 text-neutral-700">
                <span className="w-20 shrink-0 font-mono text-sm text-neutral-400">
                  {item.date}
                </span>
                <span>{item.text.zh}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: 验证类型**

Run: `npx tsc --noEmit`
Expected: 无错误。

- [ ] **Step 3: 提交**

```bash
git add components/sections/Doing.tsx
git commit -m "feat: add Doing section with projects and timeline (Layer 3)"
```

---

## Task 9: 实现 Living（Layer 4）

**Files:**
- Create: `components/sections/Living.tsx`

- [ ] **Step 1: 编写 Living（爱好 + 联系 + 合作）**

Create `components/sections/Living.tsx`:
```tsx
import { content } from "@/data/content";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Tag } from "@/components/ui/Tag";

export function Living() {
  const l = content.living;
  return (
    <section id="living" className="mx-auto max-w-4xl px-6 py-20">
      <SectionTitle>{l.hobbiesTitle.zh}</SectionTitle>
      <div className="flex flex-wrap gap-2">
        {l.hobbies.map((h) => (
          <Tag key={h.zh}>{h.zh}</Tag>
        ))}
      </div>

      <div className="mt-14">
        <SectionTitle>{l.contactTitle.zh}</SectionTitle>
        <ul className="space-y-2">
          {l.contacts.map((c) => (
            <li key={c.label} className="text-neutral-700">
              <span className="text-neutral-400">{c.label}：</span>
              <a href={c.href} className="hover:text-neutral-900">
                {c.value}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-14">
        <SectionTitle>{l.collabTitle.zh}</SectionTitle>
        <div className="flex flex-wrap gap-2">
          {l.collabDirections.map((c) => (
            <Tag key={c.zh}>{c.zh}</Tag>
          ))}
        </div>
        <p className="mt-4 text-neutral-600">{l.collabStyle.zh}</p>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: 验证类型**

Run: `npx tsc --noEmit`
Expected: 无错误。

- [ ] **Step 3: 提交**

```bash
git add components/sections/Living.tsx
git commit -m "feat: add Living section (Layer 4)"
```

---

## Task 10: 组装单页并设置全局样式

**Files:**
- Modify: `app/page.tsx`
- Modify: `app/layout.tsx`
- Modify: `app/globals.css`

- [ ] **Step 1: 重写 page.tsx 拼装所有 section**

Replace `app/page.tsx`:
```tsx
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/sections/Hero";
import { Thinking } from "@/components/sections/Thinking";
import { Doing } from "@/components/sections/Doing";
import { Living } from "@/components/sections/Living";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-neutral-900">
      <Nav />
      <Hero />
      <Thinking />
      <Doing />
      <Living />
      <footer className="border-t border-neutral-200 py-8 text-center text-sm text-neutral-400">
        © 2026 Reed Zheng
      </footer>
    </main>
  );
}
```

- [ ] **Step 2: 设置 layout.tsx 元信息与平滑滚动**

修改 `app/layout.tsx`：将 `metadata` 的 title 改为 `"Reed Zheng · AI Product Builder"`，description 改为 `"AI 产品经理 · 用 AI 加速一切"`；在 `<html>` 标签加上 `className="scroll-smooth"` 与 `lang="zh"`。

```tsx
export const metadata = {
  title: "Reed Zheng · AI Product Builder",
  description: "AI 产品经理 · 用 AI 加速一切",
};
```
并将 `<html lang="en">` 改为 `<html lang="zh" className="scroll-smooth">`。

- [ ] **Step 3: 确认 globals.css 含 Tailwind 指令**

确认 `app/globals.css` 顶部包含脚手架生成的 Tailwind 引入（v4 为 `@import "tailwindcss";`，v3 为三条 `@tailwind` 指令）。保留默认，不额外添加自定义全局样式。

- [ ] **Step 4: 构建并本地预览验证**

Run: `npm run build`
Expected: 构建成功，无类型/编译错误。

Run: `npm run dev`
Expected: 启动开发服务器，浏览器打开后可见单页四个 Layer，顶部导航锚点跳转正常，语言切换按钮存在。

- [ ] **Step 5: 提交**

```bash
git add app/page.tsx app/layout.tsx app/globals.css
git commit -m "feat: assemble single-page layout with all four layers"
```

---

## Task 11: 最终验证

- [ ] **Step 1: 运行 lint**

Run: `npm run lint`
Expected: 无错误（警告可接受）。

- [ ] **Step 2: 运行构建**

Run: `npm run build`
Expected: 构建成功。

- [ ] **Step 3: 运行测试**

Run: `npx vitest run`
Expected: i18n 测试全过。

- [ ] **Step 4: 最终提交（如有遗留改动）**

```bash
git add -A
git commit -m "chore: final verification for v1 skeleton"
```
