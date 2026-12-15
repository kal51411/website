export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  category: "genai" | "quant" | "fullstack";
  categoryLabel: string;
  featured?: boolean;
  badge?: string;
  description: string;
  highlights: string[];
  architecture: string[];
  stack: string[];
  githubUrl: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
  spanClass?: string;
}

export const PROFILE = {
  name: "Kalpesh Surve",
  handle: "kal51411",
  role: "AI & ML Builder",
  degree: "B.Sc. Artificial Intelligence",
  college: "SIES College of Commerce and Economics",
  period: "2025 – 2028",
  location: "Mumbai, India",
  email: "kalpeshsurve2008@gmail.com",
  phone: "+91 8097165971",
  github: "https://github.com/kal51411",
  linkedin: "https://linkedin.com/in/kal7413323",
  headline: "Building retrieval engines, calibrated quant agents, and full-stack AI systems.",
  summary:
    "B.Sc. Artificial Intelligence student in Mumbai (2025–2028) focused on hybrid RAG architectures, multi-agent orchestration, probability-calibrated ML models, and production FastAPI + Next.js applications.",
  coursework: [
    "Machine Learning",
    "Deep Learning",
    "Neural Networks",
    "Data Structures",
    "Linear Algebra",
    "Statistics",
  ],
};

export const CORE_PILLARS = [
  {
    label: "Retrieval & GenAI",
    title: "Hybrid RAG + Reranking",
    detail: "Dense embeddings, BM25, Reciprocal Rank Fusion, HyDE, and cross-encoder reranking.",
  },
  {
    label: "Quantitative ML",
    title: "Calibrated Trading Agents",
    detail: "Walk-forward backtesting gates with Brier score & ECE validation before LLM reasoning.",
  },
  {
    label: "Full-Stack Systems",
    title: "Geospatial & Async AI",
    detail: "Next.js 14 + FastAPI + PostGIS + Redis + Celery for real-time booking and AI ops.",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "advanced-rag-pipeline",
    title: "Advanced RAG Pipeline",
    subtitle: "Hybrid Document Retrieval & Reranking API",
    year: "2026",
    category: "genai",
    categoryLabel: "GenAI & RAG",
    featured: true,
    description:
      "Built a portfolio RAG system for querying PDF, Markdown, and TXT documents using LangChain and Google Gemini. Implemented hybrid retrieval combining semantic search and BM25 keyword search with Reciprocal Rank Fusion.",
    highlights: [
      "Explored Multi-Query Retrieval, HyDE, contextual compression, and cross-encoder reranking to improve retrieval quality.",
      "Combined dense vector similarity in ChromaDB with sparse BM25 matching via Reciprocal Rank Fusion (RRF).",
      "Exposed via FastAPI with structured Pydantic responses returning generated answers and retrieved sources.",
    ],
    architecture: [
      "PDF / MD / TXT",
      "ChromaDB + BM25",
      "RRF + HyDE + Multi-Query",
      "Cross-Encoder Rerank",
      "FastAPI + Pydantic",
    ],
    stack: ["LangChain", "Gemini", "ChromaDB", "FastAPI", "Cohere", "Pydantic"],
    githubUrl: "https://github.com/kal51411",
  },
  {
    id: "trading-agents-nse",
    title: "Trading Agents-NSE",
    subtitle: "Multi-Agent Quantitative Trading System",
    year: "2026",
    category: "quant",
    categoryLabel: "Quant & ML",
    featured: true,
    description:
      "Built a multi-agent quantitative trading system for NSE equities using LangGraph orchestration and calibrated XGBoost signal generation, pairing agent reasoning with ML signals for explainable trade decisions.",
    highlights: [
      "Implemented a walk-forward backtesting gate with probability calibration metrics (Brier score and Expected Calibration Error) before allowing LLM reasoning.",
      "Modeled statutory trading costs and validation checks to improve realism and reduce overfitting.",
      "Paired structured LangGraph agent workflows with calibrated ML signals for quantitative evaluation.",
    ],
    architecture: [
      "NSE Market Data",
      "XGBoost Signals",
      "Brier & ECE Calibration",
      "Walk-Forward Gate",
      "LangGraph Reasoning",
    ],
    stack: [
      "Python",
      "LangGraph",
      "XGBoost",
      "FastAPI",
      "Backtesting",
      "Probability Calibration",
    ],
    githubUrl: "https://github.com/kal51411",
  },
  {
    id: "parkx",
    title: "ParkX",
    subtitle: "Real-Time Smart Parking Marketplace",
    year: "2026",
    category: "fullstack",
    categoryLabel: "Full-Stack AI",
    featured: true,
    badge: "Hack Devengers 2.0",
    description:
      "Built a real-time smart parking marketplace with a Next.js 14 + TypeScript frontend and FastAPI backend, integrating geospatial discovery, reservations, payments, and AI operations monitoring.",
    highlights: [
      "Designed geospatial storage using PostgreSQL and PostGIS, Redis caching, and Celery background jobs for bookings and notifications.",
      "Integrated real-time maps, end-to-end booking workflows, and Razorpay payments.",
      "Built an AI operations assistant spanning listing discovery, reservations, payments, and operational monitoring.",
    ],
    architecture: [
      "Next.js 14 + Maps",
      "FastAPI Services",
      "PostgreSQL + PostGIS",
      "Redis + Celery",
      "Razorpay + AI Ops",
    ],
    stack: [
      "Next.js 14",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "PostGIS",
      "Redis",
      "Celery",
    ],
    githubUrl: "https://github.com/kal51411",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "llm-genai",
    title: "LLM & GenAI",
    subtitle: "Orchestration, retrieval & fine-tuning",
    items: [
      "LangChain",
      "LangGraph",
      "DeepAgents",
      "RAG",
      "Embeddings",
      "Tool Calling",
      "AI Agents",
      "LoRA",
      "QLoRA",
    ],
    spanClass: "md:col-span-2",
  },
  {
    id: "ml-ai",
    title: "ML & Deep Learning",
    subtitle: "Modeling & training pipelines",
    items: [
      "PyTorch",
      "Transformers",
      "Scikit-learn",
      "XGBoost",
      "Model Training",
    ],
    spanClass: "md:col-span-1",
  },
  {
    id: "backend",
    title: "Backend Engineering",
    subtitle: "Typed APIs & async services",
    items: ["FastAPI", "Async Python", "Pydantic"],
    spanClass: "md:col-span-1",
  },
  {
    id: "languages",
    title: "Languages",
    subtitle: "Core programming & querying",
    items: ["Python", "SQL", "R"],
    spanClass: "md:col-span-1",
  },
  {
    id: "data",
    title: "Data & Statistics",
    subtitle: "Analysis & numerical computing",
    items: ["NumPy", "Pandas", "Data Analysis", "Statistical Analysis"],
    spanClass: "md:col-span-1",
  },
  {
    id: "systems-tools",
    title: "Systems & Developer Tools",
    subtitle: "Containers, environments & version control",
    items: ["Git", "GitHub", "Linux", "Docker", "uv", "VS Code"],
    spanClass: "md:col-span-3",
  },
];
