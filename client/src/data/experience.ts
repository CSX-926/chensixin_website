import type { ExperienceEntry, StatItem } from "./types";

/** Timeline — what was done + what was learned. */
export const experience: ExperienceEntry[] = [
  {
    id: "agentflow-travel-exp",
    org: {
      en: "Bachelor's Thesis",
      zh: "本科毕业设计",
    },
    role: {
      en: "AgentFlowTravel — Multi-Agent Travel Planner",
      zh: "AgentFlowTravel——多智能体旅行规划系统",
    },
    period: { en: "Mar 2026 – Present (ongoing)", zh: "2026.03 – 至今（持续优化中）" },
    summary: {
      en: "Sole designer and developer of a multi-agent travel planning system — bachelor's thesis, still being actively optimized.",
      zh: "独立设计并开发多智能体旅行规划系统——本科毕设，仍在持续优化中。",
    },
    highlights: {
      en: [
        "Designed a LangGraph StateGraph pipeline: intent parsing → user profiling → flight/hotel search → route optimization → budget validation → Critic QA with repair loops.",
        "Built provider hotswap with LiteLLM (Gemini → DeepSeek → Kimi → Grok) and node-level degradation auditing.",
        "Implemented route optimization (clustering + nearest-neighbor), Pydantic TripState structured propagation, real-time SSE frontend, SQLite session snapshots.",
      ],
      zh: [
        "设计 LangGraph StateGraph Pipeline：意图解析 → 用户画像 → 机票/酒店搜索 → 路线优化 → 预算校验 → Critic QA + 修复循环。",
        "基于 LiteLLM 实现 Provider 热切换（Gemini → DeepSeek → Kimi → Grok）及节点级降级审计。",
        "实现聚类 + 最近邻路线优化、Pydantic TripState 结构化状态传播、SSE 实时前端、SQLite 会话快照。",
      ],
    },
  },
  {
    id: "xiaochuan-ios",
    org: {
      en: "Beijing Xiaochuan · Voice Interactive Dept.",
      zh: "北京小川 · 语音互动部",
    },
    role: { en: "iOS Development Engineer (Intern)", zh: "iOS 开发工程师（实习）" },
    period: { en: "Jul 2025 – Jan 2026 (break Nov)", zh: "2025.07 – 2026.01（11月因学校事务短暂回校）" },
    summary: {
      en: "Shipped 10+ production features across a voice-social app — onboarding flows, feed architecture, real-time signaling, custom rendering, and analytics — and learned how high-concurrency systems fail and recover in the wild.",
      zh: "在语音社交 App 中独立交付 10+ 生产功能，涵盖承接流程、Feed 架构、实时信令、自定义渲染与埋点，深入理解高并发系统在生产环境中的失效与恢复模式。",
    },
    highlights: {
      en: [
        "Built polling + WebSocket mutex onboarding flows with VC lifecycle management (viewDidAppear / viewDidDisappear) to eliminate race conditions in high-concurrency matching.",
        "Adopted three-layer (sectionBean / layout / cell) data-driven feed architecture — one cell class covering 3 placement scenes; ~40% code reuse across feed, detail, and profile.",
        "Used UIBezierPath + CAShapeLayer masking for room borders (zero offscreen-render cost); integrated Lottie for in-chat animated emoji with played-state dedup.",
        "Diagnosed a nil-in-literal OC crash affecting 600+ users (NSDict literal rejects nil values); fixed cell-reuse data-residue bugs surfaced under production traffic.",
        "Wired full analytics event chains (from / source / pid fields) through handlerChain across feed, detail, and profile click paths.",
      ],
      zh: [
        "构建轮询 + 长链接互斥的承接流程，利用 VC 生命周期（viewDidAppear / viewDidDisappear）管理导航栈，消除高并发匹配中的竞态。",
        "落地三层（sectionBean / layout / cell）数据驱动 Feed 架构，一个 cell 类支撑 3 个展示场景，feed / 详情 / 主页代码复用率约 40%。",
        "用 UIBezierPath + CAShapeLayer 蒙版实现房间边框（零离屏渲染开销）；接入 Lottie 实现聊天动态表情包并通过 isPlayed 标志去重。",
        "定位影响 600+ 用户的 OC 字面量 nil 插入崩溃（NSDict 不接受 nil value）；修复线上流量暴露的 cell 复用数据残留 Bug。",
        "通过 handlerChain 事件链，为 feed / 详情 / 主页点击路径补全来源（from / source / pid）埋点上报。",
      ],
    },
  },
  {
    id: "nexuschat-project",
    org: {
      en: "Personal Project",
      zh: "个人项目",
    },
    role: {
      en: "NexusChat — Distributed IM System",
      zh: "NexusChat——分布式即时通讯系统",
    },
    period: { en: "Feb 2025 – Jul 2025", zh: "2025.02 – 2025.07" },
    summary: {
      en: "Built a distributed instant-messaging system in C++ — microservices over gRPC, async I/O with Boost.Asio, reaching 8000+ stable concurrent connections per server.",
      zh: "从零搭建 C++ 分布式即时通讯系统——gRPC 微服务通信、Boost.Asio 异步 I/O，单机稳定支撑 8000+ 并发连接。",
    },
    highlights: {
      en: [
        "Designed GateServer / ChatServer / StatusServer / VerifyServer microservice topology with gRPC and auto-reconnect.",
        "Built a singleton IO thread pool (multi io_context) and a thread-safe DB connection pool with keepalive.",
        "Applied CRTP to simplify factory patterns; designed login-time load balancing across chat servers.",
        "Reached 8000+ stable concurrent connections per server under stress testing.",
      ],
      zh: [
        "设计 GateServer / ChatServer / StatusServer / VerifyServer 微服务拓扑，gRPC 通信支持自动重连。",
        "实现单例 IO 线程池（多 io_context）及带 keepalive 的线程安全数据库连接池。",
        "用 CRTP 简化工厂模式；设计登录时的 ChatServer 负载均衡。",
        "压测下单机稳定支撑 8000+ 并发连接。",
      ],
    },
  },
  {
    id: "education",
    org: {
      en: "Northeast Petroleum University",
      zh: "东北石油大学",
    },
    role: {
      en: "B.Sc. Computer Science and Technology",
      zh: "计算机科学与技术 · 本科",
    },
    period: { en: "Sep 2022 – Jun 2026", zh: "2022.09 – 2026.06" },
    summary: {
      en: "GPA 3.66 / 5.0 — top 5% of program. Core coursework in systems, theory, and machine learning.",
      zh: "GPA 3.66 / 5.0，全专业前 5%。主修系统、理论与机器学习方向。",
    },
    highlights: {
      en: [
        "GPA 3.66 / 5.0, ranked top 5% of program.",
        "Relevant courses: Operating Systems, Computer Organization, Computer Architecture, Compiler Principles, Machine Learning, Discrete Mathematics.",
        "Bachelor's thesis: AgentFlowTravel — a multi-agent travel planning system built with LangGraph + LiteLLM.",
      ],
      zh: [
        "GPA 3.66 / 5.0，全专业前 5%。",
        "主修课程：操作系统、计算机组成原理、计算机系统结构、编译原理、机器学习、离散数学。",
        "本科毕设：AgentFlowTravel——基于 LangGraph + LiteLLM 的多智能体旅行规划系统。",
      ],
    },
  },
];

/** Headline numbers shown as a stats strip. */
export const stats: StatItem[] = [
  { value: 10, suffix: "+", label: { en: "Production features shipped", zh: "生产功能交付" } },
  { value: 40, suffix: "%", label: { en: "Code reuse gain", zh: "代码复用提升" } },
  { value: 600, suffix: "+", label: { en: "Users saved from crash", zh: "崩溃修复受益用户" } },
];
