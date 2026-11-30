import { Project } from '../types';

export const projectsData: Project[] = [
  {
    id: "aetheria-ai-marketplace",
    number: "01",
    title: "Aetheria AI Creator Marketplace",
    subtitle: "AI-Native Creator Discovery & Campaign Briefing Engine",
    category: "AI & ML",
    year: "2024",
    status: "Prototype",
    previewMockupType: "marketplace",
    description: "An AI-native marketplace connecting AI content creators with brands and creative agencies looking for specialized generative talent.",
    longDescription: "Aetheria bridges the gap between emerging generative AI creators and commercial agencies seeking high-fidelity AI-generated visuals, synth-audio, and synthetic media. The platform structures creative portfolios with verified prompt craft techniques, model checkpoints used, and campaign brief matching algorithms.",
    problemSolved: "Traditional creative platforms lack taxonomy for generative workflows—failing to disclose models used, licensing parameters, or prompt reproducibility. Aetheria provides structured transparency for both brands and AI artists.",
    features: [
      "AI Creator Discovery: Filter by synthetic media domain (visual, video, voice, 3D)",
      "Creator Portfolios: Showcase prompt recipes, workflow graphs, and high-res outputs",
      "Brand Campaign Briefs: Standardized intake for deliverables, aesthetic references, and model constraints",
      "Dynamic Search & Filtering: Semantic search across creator specializations and tooling",
      "AI Production Workflow Logs: Transparent breakdown of tools (Midjourney, Stable Diffusion, ComfyUI, ElevenLabs)"
    ],
    architecture: {
      frontend: "React / Next.js, Tailwind CSS, Framer Motion",
      backend: "Node.js API endpoints, PostgreSQL / Prisma Schema",
      aiEngine: "Semantic Vector Search, Workflow Metadata Indexing",
      deployment: "Vercel Edge Network"
    },
    technologies: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Python",
      "Generative AI",
      "Prompt Engineering"
    ],
    metrics: [
      { label: "Target Creators", value: "Multi-modal AI Artists" },
      { label: "Workflow Taxonomy", value: "6 Core AI Disciplines" },
      { label: "Briefing Speed", value: "< 3 Min Intake" }
    ],
    githubUrl: "https://github.com/kanna-tan/aetheria-ai-marketplace"
  },
  {
    id: "competitive-intelligence-platform",
    number: "02",
    title: "AI-Powered Competitive Intelligence Platform",
    subtitle: "Automated Market Signal Detection & Strategic Synthesis",
    category: "AI Systems",
    year: "2024",
    status: "In Development",
    previewMockupType: "intelligence",
    description: "An automated intelligence engine that tracks competitor changes, identifies market threats, and synthesizes strategic recommendations.",
    longDescription: "Designed to solve the problem of manual market monitoring. The system periodically inspects competitor public touchpoints, monitors pricing adjustments, hiring surges, product changelogs, and messaging pivots, running LLM synthesis to produce executive-level threat summaries and tactical counter-moves.",
    problemSolved: "Founders and product managers spend dozens of hours manually sifting through competitor updates without knowing what truly indicates a strategy pivot. This platform distills noise into prioritized actionable intelligence.",
    features: [
      "Automated Competitor Surveillance: Continuous observation of product pages, documentation, and release logs",
      "Market Threat Scoring: Heuristic and AI-driven classification of competitor updates into risk levels",
      "Strategic Action Recommendation: Generative synthesis proposing specific counter-actions",
      "Diff & Pivot Detection: Visual and textual comparisons between historic and newly scraped snapshots",
      "Digest Reports: Clean editorial briefings highlighting top shifts across monitored verticals"
    ],
    architecture: {
      frontend: "React, Tailwind CSS, Lucide Icons, Data Visualization Canvas",
      backend: "Python FastAPI, Scraping Crawlers, n8n Automation Hooks",
      aiEngine: "LLM Strategic Synthesis, Entity Extraction & Categorization",
      deployment: "Self-hosted / Cloud Function scheduled jobs"
    },
    technologies: [
      "Python",
      "Machine Learning",
      "Generative AI",
      "n8n",
      "React",
      "Tailwind CSS"
    ],
    metrics: [
      { label: "Signal Latency", value: "Automated Hourly Sweeps" },
      { label: "Threat Taxonomy", value: "4-Tier Risk Model" },
      { label: "Synthesis Time", value: "< 15s Executive Summary" }
    ],
    githubUrl: "https://github.com/kanna-tan/competitive-intelligence-ai"
  },
  {
    id: "custom-ai-agent-platform",
    number: "03",
    title: "Custom AI Agent Platform",
    subtitle: "Accessible Autonomous Agent Construction & Tool Execution",
    category: "Full-Stack",
    year: "2024",
    status: "In Development",
    previewMockupType: "agent-platform",
    description: "An AI-powered platform focused on making customized, autonomous AI agents accessible to non-technical users and teams without dedicated ML staff.",
    longDescription: "While AI frameworks like LangChain or AutoGen are powerful, they require deep programming expertise. This platform enables users to define agent personas, connect external tools and APIs, establish guardrails, and run goal-oriented autonomous workflows through an intuitive, visual interface.",
    problemSolved: "Democratizes autonomous agent setup by abstracting execution loops, system prompts, error retries, and tool schemas into approachable visual blocks without sacrificing developer control.",
    features: [
      "Visual Agent Persona Builder: Formulate role, tone, domain constraints, and execution boundaries",
      "Tool Calling & API Integrations: Safe parameter mapping for search, webhooks, and database querying",
      "Goal Decomposition: Automatic breakdown of high-level objectives into sequential step-by-step tasks",
      "Execution Trace Viewer: Full visibility into reasoning steps, intermediate thoughts, and tool inputs/outputs",
      "Safety & Human-in-the-Loop: Approval checkpoints before executing critical state-changing actions"
    ],
    architecture: {
      frontend: "React, TypeScript, Tailwind CSS, State Machines",
      backend: "Node.js / Express or Python API, WebSocket Streaming",
      aiEngine: "Function Calling, ReAct (Reason + Act) loop orchestration",
      deployment: "Containerized deployment with Vercel frontend"
    },
    technologies: [
      "Python",
      "JavaScript",
      "React",
      "Prompt Engineering",
      "Node.js",
      "Git"
    ],
    metrics: [
      { label: "Setup Time", value: "< 2 Minutes to Deploy" },
      { label: "Execution Trace", value: "100% Transparent Logs" },
      { label: "Tool Schema", value: "OpenAPI Standard" }
    ],
    githubUrl: "https://github.com/kanna-tan/custom-ai-agent-platform"
  }
];
