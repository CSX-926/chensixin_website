import type { Localized, SocialLink } from "./types";

/**
 * Identity, positioning, about-copy and contact info.
 * Edit text here — components read from this file.
 */

/** Multi-dimensional, evolving positioning. Shown side-by-side / rotating in the hero. */
export const positioning: Localized[] = [
  { en: "Full-stack", zh: "全栈开发" },
  { en: "Product", zh: "产品" },
];

/** Areas Chris is actively following and growing into — framed as interest, not yet headline identity. */
export const interests: Localized[] = [
  { en: "AI Agent", zh: "AI Agent" },
  { en: "AI Infra", zh: "AI Infra" },
];

export const profile = {
  name: { en: "CHRIS CHEN", zh: "陈思欣" } as Localized,
  /** Shown as secondary line; swaps with name in zh mode. */
  altName: { en: "陈思欣", zh: "CHRIS CHEN" } as Localized,
  aka: ["jinsaheun", "chris"],

  /** TODO(chris): finalize your value proposition. Placeholder below is a direction, not final copy. */
  tagline: {
    en: "Building in the age of AI — finding value through business insight, amplifying impact with engineering and AI.",
    zh: "在 AI 时代持续行动，以业务洞察寻找价值，用工程能力与 AI 放大产出。",
  } as Localized,

  location: { en: "Chengdu, China", zh: "中国 · 成都" } as Localized,
  avatar: "/avatar-animated-girl.png",

  email: "jinsaheun0926@outlook.com",
  socials: [
    { label: "GitHub", href: "https://github.com/CSX-926", handle: "CSX-926" },
  ] as SocialLink[],

  /** About / 关于我 — soft skills, way of working, a human self-intro. */
  about: {
    heading: {
      en: "A curious builder who steers AI — designing environments, not just writing code.",
      zh: "好奇的构建者，牵引 AI——设计环境，而非只写代码。",
    } as Localized,
    intro: {
      en: "I've built distributed C++ backends, shipped iOS features in a production voice-social app, and designed a multi-agent travel planner for my bachelor's thesis. The thread connecting them: curiosity about how systems actually work — and a belief that the real job is designing the right environment, clarifying intent, and building feedback loops, not just writing more code.",
      zh: "我做过分布式 C++ 后端，在生产语音社交 App 中交付了 iOS 功能，又为本科毕设设计了多智能体旅行规划系统。把这些串起来的，是对系统实际运作方式的好奇——以及一个信念：真正的工作是设计正确的环境、明确意图、构建反馈回路，而不只是写更多代码。",
    } as Localized,
    howIWork: {
      en: "I ask why before how, ship something real before waiting for a perfect plan, and let compounding do the rest. I document decisions, communicate in both Chinese and English, and think iteration beats perfection every time.",
      zh: "我习惯先问为什么，把真实的东西跑通再说完美，然后让复利自行叠加。把决策写下来，中英文沟通，坚信迭代胜过完美。",
    } as Localized,
    philosophy: {
      en: "Get it working, then refine it, then optimize it.",
      zh: "先跑通，再完善，再加速。",
    } as Localized,
  },
};

export type Profile = typeof profile;
