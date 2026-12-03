import { Project } from '../types';

export const projectsData: Project[] = [
  {
    id: "senro-ai-competitive-intelligence",
    number: "01",
    title: "Senro.AI — Competitive Intelligence Platform",
    subtitle: "Automated Market Signal Detection, Competitor Matrix & Battlecards",
    category: "AI Systems",
    year: "2026",
    status: "Production Ready",
    previewMockupType: "intelligence",
    liveUrl: "https://senroai.vercel.app/login",
    description: "An AI-powered competitive intelligence platform that tracks competitor changes, calculates threat scores, and synthesizes strategic counter-moves and sales battlecards.",
    longDescription: "Senro.AI automates competitive market surveillance. By monitoring competitor URLs, pricing tiers, messaging shifts, and Google Places presence using Jina AI scraping and Hindsight Vectorize context indexing, it computes a Strategic Gap Index and generates executive briefings alongside ready-to-use sales battlecards.",
    problemSolved: "Product and go-to-market teams spend dozens of hours manually auditing competitor updates without clear prioritization. Senro.AI distills noisy web changes into threat scores, head-to-head comparison matrices, and actionable counter-moves.",
    features: [
      "Live Market Signals & Threat Scoring: Continuous tracking of competitor pricing, product launches, and sentiment",
      "Head-to-Head Competitor Matrix: Side-by-side comparison across category, pricing, sentiment, and risk levels",
      "AI-Generated Sales Battlecards: Automated enablement briefs for handling pricing, SSO, and checkout objections",
      "Strategic Recommended Actions: Categorized counter-moves across Pricing Strategy, Product Marketing, and Sales Enablement",
      "Workspace Integrations & Digest Reports: Configurable tracking URLs with Jina AI, Vectorize (Hindsight), and email dispatch"
    ],
    architecture: {
      frontend: "React, TypeScript, Tailwind CSS, Interactive Analytics Dashboard",
      backend: "REST API, Scheduled Scraping Workers, Email Report Pipeline",
      aiEngine: "Hindsight Vectorize Context, Jina AI Web Extraction, Strategic Counter-Move Synthesis",
      deployment: "Vercel Edge Network"
    },
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Python",
      "Generative AI",
      "Jina AI",
      "Vectorize"
    ],
    metrics: [
      { label: "Live Deployment", value: "senroai.vercel.app" },
      { label: "Analysis Modes", value: "Matrix, Signals & Battlecards" },
      { label: "Integrations", value: "Jina AI • Hindsight • Places API" }
    ]
  },
  {
    id: "vyuha-custom-ai-agent-platform",
    number: "02",
    title: "Vyuha — Custom AI Agent & RAG Platform",
    subtitle: "No-Code RAG Chatbots, Autonomous Tool Agents & Embeddable Widget",
    category: "Full-Stack",
    year: "2026",
    status: "Production Ready",
    previewMockupType: "agent-platform",
    liveUrl: "https://vyuha-delta.vercel.app/#/home",
    description: "An AI-powered platform focused on making custom RAG chatbots and multi-step autonomous AI agents accessible to teams without dedicated ML engineering staff.",
    longDescription: "Vyuha enables builders and organizations to architect custom AI assistants grounded in their own documents, URLs, and FAQs. Users can test agents in an interactive playground, discover or clone pre-built agents from a shared marketplace, and deploy anywhere via a single embeddable widget script or REST API.",
    problemSolved: "Building and deploying production RAG chatbots or tool-equipped agents typically requires wiring vector stores, chunking pipelines, and API authentication from scratch. Vyuha unifies knowledge ingestion, playground testing, and one-snippet embedding into a single workspace.",
    features: [
      "Custom RAG & Multi-Step Agents: Build personalized assistants or tool-equipped autonomous agents with custom instructions",
      "Unified Knowledge Base Ingestion: Connect documents, external website URLs, and batch FAQ datasets per agent",
      "Pre-Configured Agent Marketplace: Discover, preview, and install templates like Code Reviewer, Lead Qualification, and Web Research agents",
      "One-Line Embeddable Widget: Drop-in `<script src=\".../widget.v1.js\">` integration for WordPress, Webflow, React, and custom sites",
      "Developer REST API & Key Rotation: Scoped one-time API keys with secure rotation and per-agent publish controls"
    ],
    architecture: {
      frontend: "React, TypeScript, Tailwind CSS, Interactive Playground & Marketplace UI",
      backend: "Node.js / REST API, Document & FAQ Ingestion Endpoints, API Key Auth",
      aiEngine: "Retrieval-Augmented Generation (RAG), Multi-Agent Orchestration, Memory Context",
      deployment: "Vercel + Embeddable CDN Widget (widget.v1.js)"
    },
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "RAG",
      "Prompt Engineering",
      "REST API",
      "Vercel"
    ],
    metrics: [
      { label: "Live Deployment", value: "vyuha-delta.vercel.app" },
      { label: "Deployment Modes", value: "Web Widget + REST API" },
      { label: "Knowledge Sources", value: "Documents, URLs & Batch FAQs" }
    ]
  },
  {
    id: "grand-horizon-hotel",
    number: "03",
    title: "The Grand Horizon Hotel",
    subtitle: "5-Star Luxury Resort Showcase, Booking Engine & Digital Concierge",
    category: "Web & UI",
    year: "2026",
    status: "Production Ready",
    previewMockupType: "grand-horizon",
    liveUrl: "https://grand-horizon-hotel-ivory.vercel.app/",
    githubUrl: "https://github.com/kanna-tan/grand-horizon-hotel",
    description: "A luxury hospitality web application for a 5-star beachfront resort featuring suite availability search, gourmet table reservations, localization, and a digital concierge widget.",
    longDescription: "Designed and engineered as a bespoke hospitality showcase with an editorial dark-and-gold palette. Beyond visual presentation, it implements interactive guest utilities including live multi-currency pricing conversion, internationalization hooks, weather unit switching, room availability filtering, and an integrated concierge chat drawer.",
    problemSolved: "Generic hospitality templates feel static and fragmented. The Grand Horizon unifies high-contrast editorial typography with responsive booking workflows, dining reservations, and instant guest assistance in a single lightweight frontend.",
    features: [
      "Suite Availability & Booking Modal: Filter by check-in/out dates, adults, children, and suite tier with dynamic booking summaries",
      "Luxury Suites & Fine Dining Showcase: Dedicated views for Oceanfront Penthouses, Villas, Amenities, and L'Horizon Gastronomie table reservations",
      "Utility Bar Localization: Interactive currency selector, multi-language translation bindings (data-i18n), and Miami Beach °C/°F weather toggle",
      "Interactive Concierge Chat Drawer: Built-in floating guest assistant widget with unread badges and instant inquiry routing",
      "Modular Vanilla Architecture: Structured CSS design tokens (variables.css, animations.css) paired with Playfair Display & Poppins typography"
    ],
    architecture: {
      frontend: "Semantic HTML5, Modular CSS3, Vanilla JavaScript, Font Awesome",
      aiEngine: "Interactive Concierge Chat Widget",
      deployment: "Vercel Static Edge Delivery"
    },
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Responsive UI",
      "Vercel",
      "GitHub"
    ],
    metrics: [
      { label: "Live Deployment", value: "grand-horizon-hotel-ivory.vercel.app" },
      { label: "Interactive Modals", value: "Suite Booking & Table Reserve" },
      { label: "Utilities", value: "i18n, Currency & Weather Toggle" }
    ]
  },
  {
    id: "aetheria-ai-marketplace",
    number: "04",
    title: "Aetheria AI Creator Marketplace",
    subtitle: "AI-Native Creator Discovery & Campaign Briefing Engine",
    category: "AI & ML",
    year: "2026",
    status: "Prototype",
    previewMockupType: "marketplace",
    description: "An AI-native marketplace connecting AI content creators with brands and creative agencies looking for specialized generative talent.",
    longDescription: "Aetheria bridges the gap between emerging generative AI creators and commercial agencies seeking high-fidelity AI-generated visuals, synth-audio, and synthetic media. The platform structures creative portfolios with verified prompt craft techniques, model checkpoints used, and campaign brief matching workflows.",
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
      backend: "Node.js API endpoints, Structured Schema",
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
    ]
  }
];
