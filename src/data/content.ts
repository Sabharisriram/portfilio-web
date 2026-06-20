// ─── TYPES ────────────────────────────────────────────────────────────────────

export type NavLink = { label: string; href: string };

export type SkillGroup = { label: string; tags: string[] };

export type Project = {
  number: string;
  slug: string;
  tagline: string;
  title: string;
  description: string;
  tags: string[];
  links: { github?: string; demo?: string };
};

export type ContactLink = {
  label: string;
  href: string;
  type: "email" | "github" | "linkedin";
};

// ─── NAV ──────────────────────────────────────────────────────────────────────

export const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

// ─── HERO ─────────────────────────────────────────────────────────────────────

export const hero = {
  name: "Sabhari Sriram",
  badge: "Available for full-time roles",
  titleLine1: "AI/ML Engineer building",
  titleAccent: "production-grade",
  titleLine2: "LLM systems and MLOps platforms",
  subtext:
    "I build ML systems that don't just work in notebooks — they run in production, with monitoring, rollback, and observability built in.",
  techStrip: [
    "FastAPI",
    "Kafka",
    "PostgreSQL",
    "Prometheus",
    "Docker",
    "LLMs",
    "RAG",
    "OpenTelemetry",
  ],
  ctas: {
    primary: { label: "View Projects", href: "#projects" },
    ghost: { label: "Get in Touch", href: "#contact" },
  },
  resumeUrl: "/resume.pdf",
};

// ─── ABOUT ────────────────────────────────────────────────────────────────────

export const about = {
  headingLine1: "From notebooks",
  headingLine2: "to",
  headingAccent: "production.",
  paragraphs: [
    "I'm an AI & Data Science graduate building systems that go beyond notebooks and into production — MLOps platforms, LLM-powered applications, and real-time data pipelines. My work spans the full stack of modern AI engineering: training and evaluating models, wrapping them in robust APIs, containerizing them for deployment, and instrumenting everything with proper observability.",
    "I care about the parts of ML engineering that don't show up in a Jupyter notebook — latency, monitoring, rollback strategies, and whether a system actually holds up under real traffic. Currently looking for a full-time AI/ML Engineer role where I can work on problems that matter, with a team that ships.",
  ],
  cta: { label: "Let's Talk", href: "#contact" },
  stats: [
    { value: "3",        label: "Production projects", sub: "deployed & observable" },
    { value: "48",       label: "Passing tests",       sub: "zero external deps"    },
    { value: "5+",       label: "Tech categories",     sub: "end-to-end stack"      },
    { value: "LLMs & RAG", label: "Primary focus",    sub: "from training to prod"  },
  ],
};

// ─── SKILLS ───────────────────────────────────────────────────────────────────

export const skillGroups: SkillGroup[] = [
  {
    label: "MLOps & Infra",
    tags: ["Docker", "Prometheus", "Grafana", "OpenTelemetry", "structlog"],
  },
  {
    label: "LLMs & AI",
    tags: ["RAG", "LLaMA 3", "Groq", "Qdrant", "FastEmbed", "FAISS"],
  },
  {
    label: "Backend & Data",
    tags: ["FastAPI", "PostgreSQL", "Redis", "Apache Kafka", "Supabase"],
  },
  {
    label: "Languages",
    tags: ["Python", "SQL", "Bash"],
  },
];

// ─── PROJECTS ─────────────────────────────────────────────────────────────────

export const projects: Project[] = [
  {
    number: "01",
    slug: "shadow-llm",
    tagline: "Shadow LLM Platform",
    title:
      "A safe way to test a new model in production — without touching production.",
    description:
      "Swapping out an LLM in production is risky — you don't know if the new model is actually better until real traffic hits it, but you can't afford to find out the hard way. Shadow LLM solves this by mirroring live traffic to a candidate model asynchronously, scoring its responses against the incumbent using semantic similarity and BLEU-4, and feeding those scores into a pluggable auto-promotion engine. Three strategies — Conservative, Aggressive, and Rollback — evaluate a rolling 1-hour window every 5 minutes and live-adjust traffic from 0% to 100%, with zero server restarts and a full audit log of every decision. The whole pipeline is observable end-to-end: structured JSON logs with per-request tracing, five Prometheus metric families, OpenTelemetry tracing, and a 4-panel Grafana dashboard — backed by 48 passing tests with zero external dependencies.",
    tags: [
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "Prometheus",
      "Grafana",
      "OpenTelemetry",
      "structlog",
      "SQLite",
    ],
    links: {
      github: "https://github.com/Sabharisriram/shadow-llm-platform",
    },
  },
  {
    number: "02",
    slug: "payanam",
    tagline: "Payanam — AI-Powered Travel Planning App",
    title:
      "Say \"Hi Payanam\" — get a road trip plan that knows where you'll actually be, not where you already were.",
    description:
      "Most trip planners give you a static list of places and leave the real-time thinking to you. Payanam is a full-stack AI travel companion built for South Indian road trips that plans, adapts, and listens — all while you're driving. Google Gemini generates context-aware, multi-day itineraries with real, verified place names across three distinct planning modes (Essential, Sightseeing, Customized), not generic suggestions. A hands-free voice system with a custom 'Hi Payanam' wake-word detector lets users edit their trip by voice — no typing while on the road. The standout piece is the location-aware recommendation engine: when a user pushes a plan back by an hour, Payanam calculates their projected future GPS position using speed, time, and bearing, then re-suggests real points of interest near where they'll actually be — not where they already drove past. A proximity-triggered review system uses Haversine-distance GPS tracking to prompt for feedback the moment a user arrives at a stop, instead of asking days later when details are forgotten. Maps run on Leaflet.js and OSRM with zero paid API dependencies, embedded across both the React Native mobile app and React web client.",
    tags: [
      "React Native",
      "Expo",
      "React",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Supabase",
      "Google Gemini AI",
      "OpenStreetMap",
      "Leaflet.js",
      "OSRM",
      "Web Speech API",
      "Render",
      "EAS Build",
    ],
    links: {
      github: "https://github.com/Sabharisriram/payanam",
    },
  },
  {
    number: "03",
    slug: "ai-study-assistant",
    tagline: "AI Study Assistant",
    title:
      "Upload your notes. Ask your questions. Get answers grounded in what you actually uploaded.",
    description:
      "Most students juggle PDFs, lecture slides, and scattered notes with no easy way to query across all of them. AI Study Assistant is a multi-user RAG application that lets users upload PDFs and images and get context-aware answers backed by their own documents — with a DuckDuckGo web search fallback when the answer isn't in their materials. Under the hood, it uses Qdrant Cloud for vector search and FastEmbed for embeddings, with per-user document isolation handled via payload-indexed filtering so one user's documents never leak into another's results. It's deployed as a real, publicly accessible product: FastAPI backend on HuggingFace Spaces, Streamlit frontend on Streamlit Cloud, and Supabase handling authentication.",
    tags: [
      "FastAPI",
      "Streamlit",
      "Groq (LLaMA 3.1 8B)",
      "Qdrant",
      "FastEmbed",
      "Supabase",
      "RAG",
    ],
    links: {
      github: "https://github.com/Sabharisriram/AI_Study_Assistant",
    },
  },
  {
    number: "04",
    slug: "financial-sentiment",
    tagline: "Real-Time Financial News Sentiment Analyzer",
    title:
      "Turning a live stream of financial headlines into structured sentiment signals — in real time.",
    description:
      "Markets move on headlines, but reading sentiment manually doesn't scale. This project is a fully containerized pipeline that ingests live financial news, processes it through Apache Kafka, and uses Llama 3 (via Ollama) to classify each headline as Bullish, Bearish, or Neutral — with a natural-language justification for every call. Sentence Transformers and a FAISS vector store add contextual grounding to the sentiment scoring, so classifications aren't just keyword-matching. Five microservices — Kafka, Zookeeper, Ollama, Producer, and Consumer — run orchestrated via Docker Compose, feeding a live web dashboard with continuous, real-time updates.",
    tags: [
      "Apache Kafka",
      "Ollama (Llama 3)",
      "FastAPI",
      "Sentence Transformers",
      "FAISS",
      "Docker Compose",
    ],
    links: {
      github: "https://github.com/Sabharisriram/realtime-sentiment-analyzer",
    },
  },
];

// ─── CONTACT ──────────────────────────────────────────────────────────────────

export const contact = {
  headingLine1: "Let's build something",
  headingLine2: "worth",
  headingAccent: "shipping.",
  subtext:
    "I'm actively looking for full-time AI/ML Engineering roles. If you're working on something interesting, I'd like to hear about it.",
  links: [
    {
      label: "Email Me",
      href: "mailto:sabharisriram@gmail.com",
      type: "email",
    },
    {
      label: "GitHub",
      href: "https://github.com/Sabharisriram",
      type: "github",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/sabhari-sriram",
      type: "linkedin",
    },
  ] as ContactLink[],
};

// ─── FOOTER ───────────────────────────────────────────────────────────────────

export const footer = {
  name: "Sabhari Sriram",
  role: "// AI/ML Engineer",
};
