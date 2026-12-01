/**
 * DEVFLEX Project Catalog — Authentic Repository & Application Specifications
 * All 10 projects with exact GitHub links, live demos, and verified technical stacks.
 */

export const PROJECT_CATEGORIES = [
  "AI & INTELLIGENT SYSTEMS",
  "INNOVATION & PROBLEM SOLVING",
  "DATA & PREDICTIVE INTELLIGENCE",
  "CONNECTED EXPERIENCES"
];

export const PROJECTS = [
  // 1. PRISM
  {
    id: "prism",
    title: "PRISM",
    fullTitle: "PRISM: Predictive Risk Intelligence & Suspicious Transaction Monitoring",
    tagline: "Real-time Financial Crime Surveillance Platform",
    shortDesc: "Real-time financial crime detection with graph intelligence & XGBoost.",
    category: "AI & INTELLIGENT SYSTEMS",
    categories: ["AI & INTELLIGENT SYSTEMS", "DATA & PREDICTIVE INTELLIGENCE"],
    badge: "FEATURED ORIGINAL",
    matchScore: "99% Match",
    duration: "Production Architecture",
    year: "2026",
    image: "/assets/projects/prism.jpg",
    github: "https://github.com/PurvaBhadange/PRISM",
    liveDemo: null,
    tags: ["Python", "XGBoost", "FalkorDB"],
    description: "Analyst tool that detects fraudulent financial transactions, layering cycles, and money-laundering rings using graph intelligence and extreme gradient boosting.",
    problemStatement: "Financial crimes like smurfing, synthetic identities, and complex transaction laundering cycles easily bypass traditional tabular rule-based checks.",
    approach: "Combines a 24-feature XGBoost classifier trained on leakage-safe temporal splits with FalkorDB Cypher graph queries to surface multi-hop laundering rings, coupled with Cytoscape.js for interactive SHAP explainability.",
    technologies: ["Python", "XGBoost", "DuckDB", "FalkorDB", "FastAPI", "React", "Cytoscape.js", "SHAP"],
    metrics: [
      { label: "PR-AUC", value: "0.346 (3.4x Base Rate)" },
      { label: "Recall Rate", value: "88.4%" },
      { label: "Features", value: "24 Leakage-Safe" },
      { label: "Graph Query Engine", value: "FalkorDB Cypher" }
    ],
    highlights: [
      "24-feature XGBoost with strict temporal validation split",
      "Graph intelligence surfacing layering cycles and mule networks",
      "Interactive Cytoscape.js UI featuring local SHAP explanations",
      "DuckDB fast OLAP transaction ingestion"
    ]
  },

  // 2. EchoSeek Voice Assistant
  {
    id: "echoseek",
    title: "EchoSeek Voice Assistant",
    fullTitle: "EchoSeek: Multilingual Kinetic Voice & Vector Search",
    tagline: "Sub-Second Conversational Voice RAG Assistant",
    shortDesc: "A multilingual voice assistant with RAG and memory.",
    category: "CONNECTED EXPERIENCES",
    categories: ["CONNECTED EXPERIENCES", "AI & INTELLIGENT SYSTEMS"],
    badge: "TOP PICK",
    matchScore: "98% Match",
    duration: "Live Application",
    year: "2026",
    image: "/assets/projects/echoseek.jpg",
    github: "https://github.com/PurvaBhadange/EchoSeek-Voice-Assistant",
    liveDemo: "https://echo-seek-voice-assistant.vercel.app/",
    tags: ["Python", "LangChain", "Ollama"],
    description: "Voice-enabled knowledge assistant built with multilingual speech-to-text, semantic retrieval, and strictly grounded answer generation with live telemetry.",
    problemStatement: "Standard voice bots suffer from excessive latency and hallucinations when answering questions across diverse languages and domain documents.",
    approach: "Orchestrated Sarvam AI Indic STT with Google Gemini 2.5 Flash and FAISS vector search across 10,000+ passages in 0.03ms, backed by strict grounding guardrails and real-time P50/P70/P100 telemetry.",
    technologies: ["FastAPI", "React", "Gemini 2.5 Flash", "Sarvam AI", "FAISS", "Web Audio API", "Tailwind CSS"],
    metrics: [
      { label: "Server TTFT (P50)", value: "252ms" },
      { label: "Vector Search Time", value: "0.03ms" },
      { label: "Passages Indexed", value: "10,000+" },
      { label: "Multilingual Support", value: "English & Indic" }
    ],
    highlights: [
      "252ms server-side time-to-first-token using Sarvam AI & Gemini Flash",
      "FAISS microsecond search over massive document corpora",
      "Grounding guardrails strictly reducing unsupported answers",
      "Live React dashboard measuring end-to-end audio streaming latency"
    ]
  },

  // 3. SANKALP
  {
    id: "sankalp",
    title: "SANKALP",
    fullTitle: "SANKALP: National Innovation Procurement Marketplace",
    tagline: "Public Sector Innovation Procurement & Verification Platform",
    shortDesc: "A procurement platform for smarter collaboration.",
    category: "INNOVATION & PROBLEM SOLVING",
    categories: ["INNOVATION & PROBLEM SOLVING"],
    badge: "ORIGINAL",
    matchScore: "97% Match",
    duration: "Live Platform",
    year: "2026",
    image: "/assets/projects/sankalp.jpg",
    github: "https://github.com/PurvaBhadange/SANKALP",
    liveDemo: "https://sankalp-jade-zeta.vercel.app/",
    tags: ["React", "Node.js", "MongoDB"],
    description: "India's premier public sector innovation procurement marketplace moving government challenges through startup matching, blind evaluation, pilots, and procurement decisions.",
    problemStatement: "Government procurement of startup innovations is traditionally bottlenecked by slow manual KYC, lack of transparent scoring, and audit vulnerabilities.",
    approach: "Designed a multi-role procurement workflow featuring automated rules-based screening with Gemini AI KYC document analysis, blind expert scoring, hash-chained audit trails, and maker-checker approval gates.",
    technologies: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "Docker", "Gemini AI", "Tailwind CSS"],
    metrics: [
      { label: "User Roles", value: "4 Distinct Profiles" },
      { label: "Audit Mechanism", value: "Hash-Chained Trail" },
      { label: "KYC Review", value: "Gemini Vision + Rules" },
      { label: "Approval Security", value: "Maker-Checker" }
    ],
    highlights: [
      "Automated startup eligibility checking via rules engine & Gemini KYC",
      "Disagreement routing to human oversight, ensuring zero false rejections",
      "Blind expert evaluation engine with normalized weighted scoring",
      "Hash-chained immutable audit logs for milestone disbursements"
    ]
  },

  // 4. Multi-Agent Research System
  {
    id: "multi-agent-research",
    title: "Multi-Agent Research System",
    fullTitle: "Autonomous Multi-Agent AI Research System",
    tagline: "Collaborative LangGraph & Mistral Research Swarm",
    shortDesc: "Plan, research and generate with multiple AI agents.",
    category: "AI & INTELLIGENT SYSTEMS",
    categories: ["AI & INTELLIGENT SYSTEMS"],
    badge: "AI LAB",
    matchScore: "96% Match",
    duration: "Streamlit App",
    year: "2026",
    image: "/assets/projects/multi_agent.jpg",
    github: "https://github.com/PurvaBhadange/multi-agent-research-system",
    liveDemo: "https://multi-agent-research-system-using-python.streamlit.app/",
    tags: ["Python", "Streamlit", "LLMs"],
    description: "Autonomous multi-agent research pipeline orchestrating specialized agents (Researcher, Synthesizer, Critic) to investigate complex queries, scrape the web, and generate citation-backed reports.",
    problemStatement: "Single-prompt LLMs produce shallow overviews with hallucinations when asked to research multi-faceted technical or academic topics.",
    approach: "Implemented a stateful LangGraph multi-agent loop where a Tavily-powered Researcher browses and scrapes live sources, a Mistral Synthesizer structures arguments, and a Critic validates factual rigor before publication.",
    technologies: ["Python", "Mistral AI", "LangGraph", "LangChain", "Tavily Search", "BeautifulSoup", "Streamlit"],
    metrics: [
      { label: "Agent Architecture", value: "LangGraph StateGraph" },
      { label: "Base LLM", value: "Mistral Large" },
      { label: "Search Engine", value: "Tavily Deep Web" },
      { label: "Verification Loop", value: "Critic Feedback Cycle" }
    ],
    highlights: [
      "Autonomous state machine routing queries between specialized agents",
      "Targeted web scraping and citation extraction with BeautifulSoup",
      "Self-correcting revision cycle before final report compilation",
      "Interactive Streamlit control panel with live agent thought stream"
    ]
  },

  // 5. Revamp AI
  {
    id: "revamp-ai",
    title: "Revamp AI",
    fullTitle: "Revamp AI: Cybersecurity Threat Intelligence Platform",
    tagline: "Smart India Hackathon 2026 · NTRO / NCIIPC Solution",
    shortDesc: "AI-powered content creator and productivity suite.",
    category: "INNOVATION & PROBLEM SOLVING",
    categories: ["INNOVATION & PROBLEM SOLVING"],
    badge: "HACKATHON WINNER",
    matchScore: "98% Match",
    duration: "Live Hackathon System",
    year: "2026",
    image: "/assets/projects/revamp_ai.jpg",
    github: "https://github.com/PurvaBhadange/Revamp-AI",
    liveDemo: "https://revamp-ai-ac5n-4hgdur7bs-purvabhadanges-projects.vercel.app/",
    tags: ["Next.js", "Gemini", "Tailwind"],
    description: "Multimodal, RAG-grounded and agentic AI platform that converts raw cyber threat intelligence into audience-specific artifacts like executive briefs, security advisories, and public campaigns.",
    problemStatement: "Cyber intelligence feeds (CVEs, threat actor logs, IoCs) are overly dense for non-technical leadership and too slow to turn into actionable public alerts during active incidents.",
    approach: "Built an agentic ingestion pipeline using RAG grounding to parse raw CVEs and security feeds, dynamically reshaping tone and technical depth for C-suite risk summaries or frontline technical advisories.",
    technologies: ["Next.js", "TypeScript", "LangChain", "RAG Grounding", "Agentic Workflows", "Tailwind CSS"],
    metrics: [
      { label: "Hackathon", value: "Smart India Hackathon '26" },
      { label: "Agency Statement", value: "NTRO / NCIIPC #26154" },
      { label: "Artifact Types", value: "Exec Briefs, Advisories, Alerts" },
      { label: "Grounding", value: "Strict Cyber Corpus RAG" }
    ],
    highlights: [
      "Automated conversion of raw cyber threat data into executive summaries",
      "Audience-aware tone modulation for developers, leadership, and public",
      "Multimodal intelligence parsing for incident triage",
      "High-speed generation of security compliance notices"
    ]
  },

  // 6. ResolveOS
  {
    id: "resolveos",
    title: "ResolveOS",
    fullTitle: "ResolveOS: Autonomous Enterprise Customer Resolution Platform",
    tagline: "Deterministic & Verifiable Resolution Engine",
    shortDesc: "A modern OS for developers and creators.",
    category: "INNOVATION & PROBLEM SOLVING",
    categories: ["INNOVATION & PROBLEM SOLVING", "DATA & PREDICTIVE INTELLIGENCE"],
    badge: "ENTERPRISE",
    matchScore: "95% Match",
    duration: "Live Web App",
    year: "2026",
    image: "/assets/projects/resolveos.jpg",
    github: "https://github.com/PurvaBhadange/ResolveOS-2",
    liveDemo: "https://resolve-os-2.vercel.app/",
    tags: ["Linux", "C++", "Shell"],
    description: "Deterministic, verifiable customer resolution platform for enterprise e-commerce automating complex return, warranty, and refund disputes without hallucinations.",
    problemStatement: "Probabilistic customer support chat models hallucinate refunds, violate return policies, and lack verifiable audit trails for enterprise transactions.",
    approach: "Engineered a deterministic LangGraph agentic decision loop paired with strict business policy graphs and FastAPI endpoints, ensuring dispute resolutions strictly follow merchant policies with immutable audit records.",
    technologies: ["FastAPI", "Next.js 14", "LangGraph", "Python", "PostgreSQL", "Tailwind CSS"],
    metrics: [
      { label: "Resolution Mode", value: "Deterministic State Machine" },
      { label: "Backend API", value: "FastAPI Async" },
      { label: "Dispute Accuracy", value: "100% Policy-Bounded" },
      { label: "Auditability", value: "Immutable Log Chain" }
    ],
    highlights: [
      "Zero-hallucination dispute mediation using constrained state transitions",
      "Dynamic policy engine managing warranty exceptions and tier refunds",
      "FastAPI microservice executing verifiable transactional settlements",
      "Enterprise management dashboard for fraud team inspection"
    ]
  },

  // 7. Chemical Reactor Yield Prediction
  {
    id: "chemical-reactor",
    title: "Chemical Reactor Yield Prediction",
    fullTitle: "Chemical Reactor Yield Prediction: Physics-Informed ML",
    tagline: "Physics-Informed Surrogate Model for Non-Isothermal Flow",
    shortDesc: "Predicting reactor yield using ML.",
    category: "DATA & PREDICTIVE INTELLIGENCE",
    categories: ["DATA & PREDICTIVE INTELLIGENCE"],
    badge: "RESEARCH",
    matchScore: "96% Match",
    duration: "Scientific ML",
    year: "2026",
    image: "/assets/projects/chemical_reactor.jpg",
    github: "https://github.com/PurvaBhadange/chemical-reactor-yield-prediction",
    liveDemo: null,
    tags: ["Python", "ML", "Physics"],
    description: "Physics-informed machine learning (PIML) surrogate model predicting product B yield in a non-isothermal continuous-flow chemical reactor.",
    problemStatement: "Solving coupled differential equations for reactor thermodynamics and chemical kinetics in real-time is too computationally expensive for inline industrial process optimization.",
    approach: "Blended Arrhenius rate equations with gradient boosted regression trees to create a fast surrogate model, accurately predicting reaction yields across varying inlet temperatures, flow rates, and concentrations.",
    technologies: ["Python", "Physics-Informed ML", "Scikit-learn", "SciPy ODE", "Pandas", "Matplotlib"],
    metrics: [
      { label: "Model Type", value: "Physics-Informed Surrogate" },
      { label: "Speedup", value: "100x vs Numerical ODE" },
      { label: "Target", value: "Product B Yield" },
      { label: "Core Physics", value: "Non-Isothermal Kinetics" }
    ],
    highlights: [
      "Physics-informed loss regularizing reaction kinetics conservation laws",
      "Surrogate acceleration replacing costly numerical ODE solvers",
      "Parametric sensitivity analysis across temperature and residence time",
      "Chemical yield optimization with multi-objective Pareto frontiers"
    ]
  },

  // 8. SYNQ
  {
    id: "synq",
    title: "SYNQ",
    fullTitle: "SYNQ: Multi-Agent AI Orchestration with Continuous Memory",
    tagline: "Shared Graph Memory & Collaborative Multi-Agent Swarms",
    shortDesc: "Multi-AI Agent Orchestration Platform.",
    category: "AI & INTELLIGENT SYSTEMS",
    categories: ["AI & INTELLIGENT SYSTEMS"],
    badge: "AI PLATFORM",
    matchScore: "99% Match",
    duration: "Live Workspace",
    year: "2026",
    image: "/assets/projects/synq.jpg",
    github: "https://github.com/PurvaBhadange/SYNQ",
    liveDemo: "https://synq-sand.vercel.app/",
    tags: ["Python", "FalkorDB", "Multi-Agent"],
    description: "Multi-agent AI orchestration platform where collaborative agent swarms share continuous project memory stored in FalkorDB, featuring deterministic routing and automatic recovery.",
    problemStatement: "Multi-agent systems routinely suffer from context amnesia across long sessions and cascade failures when individual subagents encounter execution faults.",
    approach: "Designed a unified workspace with continuous shared graph memory in FalkorDB. Agents persist intermediate artifacts to a graph database, enabling peer consensus, deterministic subtask delegation, and automatic crash recovery.",
    technologies: ["Python", "FalkorDB", "Multi-Agent Frameworks", "FastAPI", "React", "Vector Memory"],
    metrics: [
      { label: "Memory Substrate", value: "FalkorDB Knowledge Graph" },
      { label: "Fault Recovery", value: "Automatic State Rehydration" },
      { label: "Collaboration", value: "Multi-Agent Consensus" },
      { label: "Execution Loop", value: "Deterministic Routing" }
    ],
    highlights: [
      "Persistent graph memory preventing inter-agent context drift",
      "Deterministic routing preventing runaway agent recursion loops",
      "Automatic failure recovery with checkpointed subtask resumption",
      "Live interactive workspace visualising active agent reasoning graphs"
    ]
  },

  // 9. GlobeTrotter Travel Planner
  {
    id: "globetrotter",
    title: "Globetrotter Travel Planner",
    fullTitle: "GlobeTrotter: Collaborative Multi-City Travel Planner",
    tagline: "Real-time Collaborative Trip Planning with AI Copilot",
    shortDesc: "Plan your next journey with AI",
    category: "CONNECTED EXPERIENCES",
    categories: ["CONNECTED EXPERIENCES"],
    badge: "SOCIAL APP",
    matchScore: "94% Match",
    duration: "Web Application",
    year: "2026",
    image: "/assets/projects/globetrotter.jpg",
    github: "https://github.com/PurvaBhadange/globetrotter-travel-planner",
    liveDemo: null,
    tags: ["Next.js", "AI Copilot", "Prisma"],
    description: "Personalized, collaborative travel planning platform allowing friends to build multi-city itineraries, track shared budgets automatically, and plan trips live with an AI copilot.",
    problemStatement: "Planning multi-city group trips usually means juggling fragmented spreadsheets, chaotic group chats, and booking tabs, falling apart when flights change.",
    approach: "Built a collaborative Next.js application with an AI trip copilot that suggests cohesive schedules based on budget, travel time, and friend preferences, with automatic expense splitting.",
    technologies: ["Next.js", "TypeScript", "AI Copilot", "Tailwind CSS", "PostgreSQL", "Prisma"],
    metrics: [
      { label: "Planning Mode", value: "Multi-City Itinerary" },
      { label: "AI Assistant", value: "Context-Aware Travel Copilot" },
      { label: "Collaboration", value: "Real-time Group Sync" },
      { label: "Expense Engine", value: "Automated Currency Split" }
    ],
    highlights: [
      "Live multi-user itinerary editing with instant conflict resolution",
      "AI copilot optimizing travel routes and buffer times between cities",
      "Automatic shared budget calculations with multi-currency tracking",
      "Interactive map overlays highlighting personalized points of interest"
    ]
  },

  // 10. HH Goa ID Card Generator
  {
    id: "hh-goa",
    title: "HH Goa ID Card Generator",
    fullTitle: "Hacker House Goa 2026: Builder ID Pass Generator",
    tagline: "Official Digital Pass Generator for #FrameInGoa",
    shortDesc: "Generate ID cards instantly.",
    category: "CONNECTED EXPERIENCES",
    categories: ["CONNECTED EXPERIENCES"],
    badge: "WEB3 / EVENT",
    matchScore: "95% Match",
    duration: "Live Production App",
    year: "2026",
    image: "/assets/projects/hh_goa.jpg",
    github: "https://github.com/PurvaBhadange/HH-Goa-ID-card-Ge",
    liveDemo: "https://hh-goa-id-card-gen.vercel.app/",
    tags: ["Next.js", "HTML5 Canvas", "Tailwind"],
    description: "Official digital Builder ID Pass generator for Hacker House Goa 2026, creating customized, high-resolution attendee passes with instant canvas rendering and social sharing.",
    problemStatement: "In-person tech summits and hacker houses need instant, branded badge creation for attendees that looks exceptional on social feeds while embedding verifyable QR data.",
    approach: "Developed an interactive client-side HTML5 Canvas generator rendering custom typography, participant photos, role badging, and NFC-style cyber graphics with instantaneous PNG downloads.",
    technologies: ["Next.js", "React", "HTML5 Canvas", "Tailwind CSS", "Vercel"],
    metrics: [
      { label: "Event", value: "Hacker House Goa 2026" },
      { label: "Rendering Engine", value: "High-DPI HTML5 Canvas" },
      { label: "Export Speed", value: "<100ms Client-Side" },
      { label: "Official Tag", value: "#FrameInGoa" }
    ],
    highlights: [
      "Client-side high-DPI canvas generation for instant badge rendering",
      "Dynamic photo crop, personalized role selection, and badge numbers",
      "Optimized one-click PNG export with social card proportions",
      "High-impact dark holographic visual theme built for tech builders"
    ]
  }
];

// Ordered collections exactly matching the user's reference design
export const MY_PROJECTS_IDS = ['echoseek', 'sankalp', 'multi-agent-research', 'revamp-ai', 'resolveos'];
export const MORE_PROJECTS_IDS = ['chemical-reactor', 'synq', 'globetrotter', 'hh-goa'];

export const MY_PROJECTS = MY_PROJECTS_IDS.map(id => PROJECTS.find(p => p.id === id)).filter(Boolean);
export const MORE_PROJECTS = MORE_PROJECTS_IDS.map(id => PROJECTS.find(p => p.id === id)).filter(Boolean);

export function getProjectsByCategory(categoryName) {
  return PROJECTS.filter(p => p.categories && p.categories.includes(categoryName));
}
