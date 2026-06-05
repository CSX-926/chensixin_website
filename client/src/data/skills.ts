import type { SkillGroup } from "./types";

/**
 * Multi-domain skills, grouped to avoid a single-label identity.
 * `placeholder: true` marks items awaiting real input from Chris — not fabricated claims.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: "ai",
    title: { en: "AI / Agent", zh: "AI / Agent" },
    skills: [
      {
        name: { en: "Agent Orchestration", zh: "Agent 编排" },
        desc: {
          en: "LangGraph StateGraph pipelines, multi-agent topology design, conditional repair loops, CrewAI task delegation — built end-to-end in AgentFlowTravel (bachelor's thesis).",
          zh: "LangGraph StateGraph Pipeline、多 Agent 拓扑设计、条件修复循环、CrewAI 任务分发——在毕设项目 AgentFlowTravel 中完整落地。",
        },
      },
      {
        name: { en: "LLM App Engineering", zh: "LLM 应用工程" },
        desc: {
          en: "Prompt engineering, Pydantic structured state propagation, SSE streaming output, provider hotswap via LiteLLM across Gemini / DeepSeek / Kimi / Grok.",
          zh: "提示工程、Pydantic 结构化状态传播、SSE 流式输出、LiteLLM 跨 Gemini / DeepSeek / Kimi / Grok 的 Provider 热切换。",
        },
      },
      {
        name: { en: "AI Infra", zh: "AI 基础设施" },
        desc: {
          en: "LiteLLM provider routing with node-level degradation audits, FastAPI agent service backend, SQLite session snapshots for state recovery, real-time SSE frontend.",
          zh: "LiteLLM Provider 路由 + 节点级降级审计、FastAPI Agent 服务后端、SQLite 会话快照状态恢复、SSE 实时前端流式推送。",
        },
      },
    ],
  },
  {
    id: "backend",
    title: { en: "Backend / Systems", zh: "后端 / 系统" },
    skills: [
      {
        name: { en: "Distributed Systems", zh: "分布式系统" },
        desc: {
          en: "gRPC microservices, service communication, load balancing.",
          zh: "gRPC 微服务、服务间通信、负载均衡。",
        },
      },
      {
        name: { en: "Network Programming", zh: "网络编程" },
        desc: {
          en: "TCP/IP, Boost.Asio async I/O, socket programming, epoll/select.",
          zh: "TCP/IP、Boost.Asio 异步 I/O、Socket 编程、epoll/select。",
        },
      },
      {
        name: { en: "Databases & Caching", zh: "数据库与缓存" },
        desc: {
          en: "MySQL optimization, Redis caching, connection pooling.",
          zh: "MySQL 优化、Redis 缓存、连接池设计。",
        },
      },
      {
        name: { en: "Concurrency & Performance", zh: "并发与性能" },
        desc: {
          en: "Thread pools, io_context model, profiling, memory management.",
          zh: "线程池、io_context 模型、性能剖析、内存管理。",
        },
      },
    ],
  },
  {
    id: "frontend",
    title: { en: "Frontend / Mobile", zh: "前端 / 移动端" },
    skills: [
      {
        name: { en: "Web Frontend", zh: "Web 前端" },
        desc: {
          en: "React, TypeScript, Vite, modern component architecture.",
          zh: "React、TypeScript、Vite、现代组件化架构。",
        },
      },
      {
        name: { en: "iOS (production experience)", zh: "iOS（生产实战）" },
        desc: {
          en: "UIKit, ObjC, VC lifecycle management, UIBezierPath/CAShapeLayer custom rendering, Lottie animation, MJRefresh pagination, NSNotificationCenter, handlerChain event architecture — shipped in a voice-social production app.",
          zh: "UIKit、ObjC、VC 生命周期管理、UIBezierPath/CAShapeLayer 自定义渲染、Lottie 动画、MJRefresh 分页、NSNotificationCenter、handlerChain 事件架构——均在语音社交生产 App 中实战落地。",
        },
      },
    ],
  },
  {
    id: "product",
    title: { en: "Product / General", zh: "产品 / 通用" },
    skills: [
      {
        name: { en: "Product Thinking", zh: "产品思维" },
        desc: {
          en: "Framing problems, scoping MVPs, balancing trade-offs.",
          zh: "界定问题、拆解 MVP、平衡权衡。",
        },
      },
      {
        name: { en: "Bilingual Communication", zh: "中英沟通" },
        desc: {
          en: "Native Chinese, professional working English.",
          zh: "中文母语，英文达到专业工作水平。",
        },
      },
      {
        name: { en: "Docs & Architecture", zh: "文档与架构" },
        desc: {
          en: "Writing decision docs and designing systems before building them.",
          zh: "在动手前写决策文档、设计系统。",
        },
      },
    ],
  },
];
