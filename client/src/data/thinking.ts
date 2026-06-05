import type { Localized, ThinkingPillar } from "./types";

/**
 * "How I think about building" — facets from business insight to AI leverage.
 * Each pillar is backed by a concrete, real example (no fabricated claims).
 */
export const thinkingPillars: ThinkingPillar[] = [
  {
    id: "business",
    index: "01",
    title: { en: "Business Insight", zh: "业务理解" },
    summary: {
      en: "Before any code, understand the business. Money comes from the business — not from who strikes the most elegant AI pose.",
      zh: "动手之前,最重要的是对业务的理解。挣钱的是业务,不是比谁玩 AI 的姿势更优美。",
    },
    evidence: {
      en: "Business insight is the foundation. Without it, AI is just a chatbot that happens to write code. The job is to find the value point through real business insight, then use AI to amplify output — not the other way around. Deep business insight + relentless AI execution is the real moat.",
      zh: "业务洞察是根基。不理解业务,AI 对我来说就只是会写代码的 chatbot。要凭借业务洞察找到价值点,再借助 AI 把产能放大,而不是反过来——“深刻的业务洞察 + 极致的 AI 落地”才是护城河。",
    },
  },
  {
    id: "requirements",
    index: "02",
    title: { en: "Requirements", zh: "需求" },
    summary: {
      en: "Ask why before how. Clarify the real intent and constraints before any line of code.",
      zh: "先问为什么，再问怎么做。在写下任何一行代码之前，先厘清真实意图与约束。",
    },
    evidence: {
      en: "In AgentFlowTravel, parsing a free-form travel request into structured intent — budget, dates, preferences — is its own stage, because everything downstream depends on getting the problem framed right.",
      zh: "在 AgentFlowTravel 中，把自由文本的旅行需求解析为结构化意图——预算、日期、偏好——被单独设计为一个阶段，因为后续每一步都取决于问题是否被正确界定。",
    },
  },
  {
    id: "system-design",
    index: "03",
    title: { en: "System Design", zh: "系统设计" },
    summary: {
      en: "Design the topology and trade-offs on paper first; write the decision down before building it.",
      zh: "先在纸上设计拓扑与权衡；动手前先把决策写清楚。",
    },
    evidence: {
      en: "NexusChat was split into GateServer / ChatServer / StatusServer / VerifyServer with gRPC and login-time load balancing — an architecture decided up front so it could scale to 8000+ concurrent connections per server.",
      zh: "NexusChat 被拆分为 GateServer / ChatServer / StatusServer / VerifyServer，通过 gRPC 通信并在登录时做负载均衡——架构在动手前就定下，从而支撑单机 8000+ 并发连接。",
    },
  },
  {
    id: "engineering",
    index: "04",
    title: { en: "Engineering", zh: "工程实现" },
    summary: {
      en: "Get it working, then refine, then optimize. Ship something real before chasing a perfect plan.",
      zh: "先跑通，再完善，再加速。在追求完美方案之前，先把真实的东西交付出来。",
    },
    evidence: {
      en: "Built a singleton IO thread pool over multiple io_contexts and a thread-safe DB connection pool with keepalive — iterating from a working baseline toward measured performance, not premature abstraction.",
      zh: "实现了基于多个 io_context 的单例 IO 线程池，以及带 keepalive 的线程安全数据库连接池——从可运行的基线出发，逐步逼近可度量的性能，而非过早抽象。",
    },
  },
  {
    id: "user-experience",
    index: "05",
    title: { en: "User Experience", zh: "用户体验" },
    summary: {
      en: "Code runs against real users. Race conditions, crashes and stale state are UX problems, not just bugs.",
      zh: "代码面对的是真实用户。竞态、崩溃和脏数据是体验问题，而不只是 Bug。",
    },
    evidence: {
      en: "Diagnosed a nil-in-literal crash affecting 600+ users in a production voice-social iOS app, and removed onboarding race conditions with VC-lifecycle-driven state management.",
      zh: "在生产语音社交 iOS App 中定位了影响 600+ 用户的字面量 nil 崩溃，并用 VC 生命周期驱动的状态管理消除了承接流程中的竞态。",
    },
  },
  {
    id: "ai-enhancement",
    index: "06",
    title: { en: "AI Enhancement", zh: "AI 增强" },
    summary: {
      en: "The job is designing the right environment for AI — clear intent, structured state, feedback loops — not just calling a model.",
      zh: "真正的工作是为 AI 设计正确的环境——明确意图、结构化状态、反馈回路——而不只是调用一个模型。",
    },
    evidence: {
      en: "Orchestrated a multi-agent pipeline with LangGraph state propagation, a Critic QA repair loop, and LiteLLM provider hotswap with node-level degradation auditing across Gemini / DeepSeek / Kimi / Grok.",
      zh: "用 LangGraph 状态传播编排多智能体 Pipeline，引入 Critic QA 修复循环，并基于 LiteLLM 在 Gemini / DeepSeek / Kimi / Grok 之间做 Provider 热切换与节点级降级审计。",
    },
  },
];

/** Personal convictions about working in the AI era. */
export const perspectives: Localized[] = [
  {
    en: "In the AI era there are two kinds of people: actors and onlookers. AI will replace the onlookers — but not the actors, the ones who learn to drive it and work alongside it.",
    zh: "AI 时代有两种人：行动者和旁观者。AI 会替代观望者，却替代不了行动者——那些能驾驭 AI、与 AI 配合的人。",
  },
  {
    en: "AI makes technology turn over fast, so I keep updating my mental frameworks. The biggest cost is psychological — so don't put limits on yourself.",
    zh: "AI 让技术更迭极快，要不断更新认知框架。最大的成本是心理成本，所以不要给自己设限。",
  },
];
