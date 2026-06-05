import type { Project } from "./types";

/**
 * Projects — depth for technical peers.
 * Each: tagline → problem → approach (stack & architecture) → role & highlights → link.
 */
export const projects: Project[] = [
  {
    id: "agentflow-travel",
    title: { en: "AgentFlowTravel", zh: "AgentFlowTravel" },
    tagline: {
      en: "Multi-agent travel planner — bachelor's thesis (actively optimized).",
      zh: "多智能体旅行规划系统——本科毕业设计（持续优化中）。",
    },
    problem: {
      en: "Turn natural-language travel requirements into detailed, personalized itineraries while handling real-world constraints (budget, availability, preferences) and recovering when LLM providers or external data sources fail.",
      zh: "将自然语言旅行需求转化为详尽的个性化行程，同时处理预算、可用性和偏好等真实约束，并在 LLM 提供商或外部数据源故障时优雅降级。",
    },
    approach: {
      en: "LangGraph StateGraph orchestrates a serial pipeline of specialized agents: intent parsing → user profiling → flight/hotel search → attraction discovery → route optimization (clustering + nearest-neighbor) → budget validation → Critic QA with user-guided repair loops. LiteLLM hotswaps providers (Gemini → DeepSeek → Kimi → Grok) with node-level degradation. Pydantic TripState propagates structured data across stages; real-time UI streams via SSE; SQLite persists session snapshots.",
      zh: "LangGraph StateGraph 编排串行 Pipeline：意图解析 → 用户画像 → 机票/酒店搜索 → 景点发现 → 路线优化（聚类 + 最近邻）→ 预算校验 → Critic QA + 用户引导修复循环。LiteLLM 实现 Provider 热切换（Gemini → DeepSeek → Kimi → Grok）并记录节点级降级日志。Pydantic TripState 跨阶段传递结构化状态；SSE 实现前端实时流式展示；SQLite 持久化会话快照。",
    },
    role: {
      en: "Sole designer and developer (bachelor's thesis, ongoing). Designed the agent topology and LangGraph state machine, built the provider-hotswap resilience pattern, implemented route optimization, wired deterministic Markdown templating for output, and built the real-time streaming frontend.",
      zh: "独立设计并开发（本科毕设，持续优化中）。设计 Agent 拓扑与 LangGraph 状态机，构建 Provider 热切换容错模式，实现路线优化算法，搭建确定性 Markdown 模板输出，以及实时流式 UI。",
    },
    tags: ["Python", "LangGraph", "LiteLLM", "CrewAI", "FastAPI", "Pydantic", "AI Agent", "Multi-agent"],
    link: "https://github.com/CSX-926/AgentFlowTravel",
  },
  {
    id: "nexuschat",
    title: { en: "NexusChat", zh: "NexusChat" },
    tagline: {
      en: "Distributed instant-messaging system in C++.",
      zh: "C++ 实现的分布式即时通讯系统。",
    },
    problem: {
      en: "Deliver real-time messaging that stays stable under thousands of concurrent connections per server.",
      zh: "在单机数千并发连接下，提供稳定的实时消息能力。",
    },
    approach: {
      en: "Microservices (GateServer / ChatServer / StatusServer / VerifyServer) communicating over gRPC with auto-reconnect. Qt client uses HTTP for auth and a custom TCP long-connection for messaging. MySQL with connection pooling + Redis caching. TCP async server on Boost.Asio.",
      zh: "微服务拆分（GateServer / ChatServer / StatusServer / VerifyServer），服务间用 gRPC 通信并支持自动重连。Qt 客户端用 HTTP 做鉴权、自研 TCP 长连接做消息收发。MySQL 连接池 + Redis 缓存。基于 Boost.Asio 的 TCP 异步服务端。",
    },
    role: {
      en: "Designed the distributed architecture; built an IO thread pool (singleton + multi io_context), a thread-safe DB connection pool with keepalive, applied CRTP to simplify factories, and designed login-time load balancing. Reached 8000+ stable concurrent connections per server.",
      zh: "设计分布式架构；实现 IO 线程池（单例 + 多 io_context）、带 keepalive 的线程安全数据库连接池，用 CRTP 简化工厂模式，并设计登录时的负载均衡。单机稳定支撑 8000+ 并发连接。",
    },
    tags: ["C++", "gRPC", "Boost.Asio", "MySQL", "Redis", "Distributed Systems"],
    image: "/system-architecture.jpg",
    link: "https://github.com/CSX-926/NexusChat_Clean",
  },
];
