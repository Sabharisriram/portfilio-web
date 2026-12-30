// ─── TYPES ────────────────────────────────────────────────────────────────────

export type NavLink = { label: string; href: string };

export type DiagramNode = {
  id: string;
  x: number;
  y: number;
  label: string;
  sub?: string;
  /** core = the part I built that matters most; ext = third-party service */
  tone?: "default" | "core" | "ext";
};

export type DiagramEdge = {
  id?: string;
  from: string;
  to: string;
  label?: string;
  /** background / off the critical path */
  async?: boolean;
};

export type Diagram = {
  width: number;
  height: number;
  /** node box width; defaults to 170 */
  nodeW?: number;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
};

export type Shot = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  kind: string;
  name: string;
  headline: string;
  problem: string;
  approach: string[];
  decisions: { title: string; body: string }[];
  metrics: { value: string; label: string }[];
  diagram: Diagram;
  /** real screenshots from the repo; the first is the lead visual */
  shots?: Shot[];
  /** one line of measured or recorded evidence */
  evidence?: string;
  /** which interactive demo to show as the lead visual, if any */
  demo?: "dead-reckoning";
  tags: string[];
  links: { github?: string; demo?: string };
};

export type ExperienceEntry = {
  period: string;
  role: string;
  org: string;
  summary: string;
};

export type ContactLink = {
  label: string;
  href: string;
  type: "email" | "github" | "linkedin" | "leetcode";
};

// ─── NAV ──────────────────────────────────────────────────────────────────────

export const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Approach", href: "#approach" },
  { label: "Contact", href: "#contact" },
];

// ─── HERO ─────────────────────────────────────────────────────────────────────

export const hero = {
  name: "Sabhari Sriram",
  badge: "AI Engineer at Neural Defend",
  headline: "AI systems that survive contact with production.",
  subtext:
    "I'm Sabhari. I build LLM platforms, RAG applications and streaming pipelines with the monitoring, rollback and tests they need to run unattended. By day I work on deepfake detection at Neural Defend.",
  ctas: {
    primary: { label: "See the work", href: "#work" },
    ghost: { label: "Get in touch", href: "#contact" },
  },
  resumeUrl: "/resume.pdf",
  // the document's title block
  frontMatter: [
    { label: "Author", value: "Sabhari Sriram" },
    { label: "Role", value: "AI Engineer Trainee, Neural Defend" },
    { label: "Based in", value: "Bengaluru, India" },
    { label: "Works on", value: "LLM systems, RAG, MLOps" },
  ],
};

// ─── EXPERIENCE ──────────────────────────────────────────────────────────────

export const experience: ExperienceEntry[] = [
  {
    period: "Dec 2026 — present",
    role: "AI Engineer Trainee",
    org: "Neural Defend",
    summary:
      "Working on production deepfake-detection systems: building adversarial test datasets, evaluating detection models against real-world AI-generated media, and hardening the pipeline that separates real from fake.",
  },
  {
    period: "Oct 2026 — Nov 2026",
    role: "AI Intern",
    org: "Neural Defend",
    summary:
      "Built automated dataset pipelines for deepfake detection: scraping and curating AI-generated video, generating face-swap and degraded-image test sets, and benchmarking public deepfake datasets against the detection API.",
  },
  {
    period: "Mar 2025 — Aug 2025",
    role: "Machine Learning Intern",
    org: "DataReveal, Coimbatore",
    summary:
      "Built preprocessing pipelines that turned raw datasets into training-ready form, trained and evaluated classification and regression models with scikit-learn, TensorFlow and Hugging Face Transformers, and containerized models with Docker for CI/CD workflows.",
  },
];

// ─── PROJECTS ─────────────────────────────────────────────────────────────────

export const projects: Project[] = [
  {
    slug: "shadow-llm",
    kind: "MLOps platform",
    name: "Shadow LLM Platform",
    headline:
      "Test a new model on 100% of real traffic before a single user sees its output.",
    problem:
      "Swapping the LLM behind a product is a quality risk, not a binary deploy. Offline evals miss real query distributions, canaries hand some users a worse model, and A/B tests have no clean success metric for open-ended text.",
    approach: [
      "Every request is answered by the primary model. A sampled share is mirrored to the candidate in an asyncio background task, after the user already has their response.",
      "A comparator scores each pair off the event loop: MiniLM cosine similarity for meaning, BLEU-4 for wording, plus latency, token and cost deltas.",
      "A promotion engine reads a rolling one-hour window every five minutes and promotes (+10 points of traffic), holds, or rolls back to 0%. Every decision is written to an audit table with the stats that caused it.",
      "Traffic is adjusted live through the API. No restart, no redeploy.",
    ],
    decisions: [
      {
        title: "Thread pool for scoring, not a worker process",
        body: "Sentence-transformers and BLEU are CPU-bound and would stall every in-flight request if run on the event loop. A two-worker ThreadPoolExecutor runs both scorers concurrently via run_in_executor. A separate process would dodge the GIL but adds IPC and deployment weight that sampled shadow traffic doesn't justify.",
      },
      {
        title: "Strong references to in-flight shadow tasks",
        body: "asyncio only holds weak references to tasks, so a fire-and-forget create_task can be garbage-collected mid-flight and silently drop a shadow result. Each task lives in a set until its done-callback removes it, and the same set is drained on shutdown.",
      },
      {
        title: "Frozen dataclasses through the whole result pipeline",
        body: "One comparison result is read by the database repository, the Prometheus recorder and the OpenTelemetry span writer in the same task. Making it immutable means no consumer can corrupt it for the next.",
      },
      {
        title: "Rollback guards live outside the strategies",
        body: "Conservative, Aggressive and Rollback strategies all call the same module-level guard (semantic floor 0.60, divergence ceiling 15%) before doing anything else. A fourth strategy can't forget the emergency brake by skipping a super() call.",
      },
    ],
    metrics: [
      { value: "68", label: "tests, passing in 1.3 seconds" },
      { value: "96%", label: "line coverage on the promotion strategies" },
      { value: "7", label: "services in one compose file" },
      { value: "5", label: "Prometheus metric families" },
    ],
    diagram: {
      width: 860,
      height: 270,
      nodes: [
        { id: "client", x: 20, y: 30, label: "Client", sub: "POST /v1/shadow/chat" },
        { id: "router", x: 240, y: 30, label: "ShadowRouter", sub: "httpx pool · 3× retry", tone: "core" },
        { id: "primary", x: 460, y: 30, label: "Primary LLM", sub: "the only critical path", tone: "ext" },
        { id: "resp", x: 680, y: 30, label: "Response", sub: "returned immediately" },
        { id: "shadow", x: 460, y: 115, label: "Shadow LLM", sub: "background task", tone: "ext" },
        { id: "cmp", x: 680, y: 115, label: "Comparator", sub: "MiniLM cosine + BLEU-4", tone: "core" },
        { id: "pg", x: 460, y: 200, label: "PostgreSQL", sub: "runs · audit log" },
        { id: "engine", x: 240, y: 200, label: "Promotion engine", sub: "5 min · 1 h window", tone: "core" },
      ],
      edges: [
        { from: "client", to: "router" },
        { from: "router", to: "primary" },
        { from: "primary", to: "resp" },
        { from: "router", to: "shadow", async: true, label: "sampled %" },
        { from: "shadow", to: "cmp", async: true },
        { from: "cmp", to: "pg", async: true },
        { from: "pg", to: "engine", async: true },
        { from: "engine", to: "router", async: true, label: "traffic %" },
      ],
    },
    shots: [
      {
        src: "/projects/shadow-runs.webp",
        alt: "Shadow Runs table listing primary and shadow responses side by side with similarity, cost delta and latency delta for each request",
        caption:
          "The shadow runs view: every mirrored request with its similarity score, cost delta and latency delta.",
        width: 1600,
        height: 848,
      },
      {
        src: "/projects/shadow-grafana.webp",
        alt: "Grafana dashboard with panels for semantic similarity over time, shadow traffic split, divergence rate and latency comparison",
        caption:
          "The Grafana dashboard that ships with the repo, fed by the platform's Prometheus metrics.",
        width: 1600,
        height: 885,
      },
    ],
    evidence:
      "Measured on a clean checkout: 68 tests pass in 1.3 s with no database, cache or model weights. Coverage is 69% overall and 96% on the strategy code that decides promotions.",
    tags: [
      "FastAPI",
      "SQLAlchemy 2.0 async",
      "PostgreSQL",
      "Redis",
      "sentence-transformers",
      "Prometheus",
      "Grafana",
      "OpenTelemetry",
      "structlog",
      "Alembic",
      "Docker Compose",
      "pytest-asyncio",
    ],
    links: {
      github: "https://github.com/Sabharisriram/shadow-llm-platform",
    },
  },
  {
    slug: "payanam",
    kind: "Mobile and web app",
    name: "Payanam",
    headline:
      "A road-trip planner that re-plans for where you'll be, not where you were.",
    problem:
      "Trip planners hand you a static list and leave the real-time thinking to the driver. When lunch slips by an hour, the suggested restaurant is 60 km behind you, and you can't type while driving.",
    approach: [
      "Gemini generates multi-day South Indian itineraries one day at a time, in three modes with fixed stop budgets: essential (meals only), sightseeing, and customized around places you name.",
      "Say \"Hi Payanam\" and speak a change. The transcript goes to Gemini, which returns a typed action (update a time, or swap a place) that is applied to the database and the open screen.",
      "Push a stop later and the backend projects your GPS position forward along the route bearing, then looks for real places near that future point.",
      "On a live trip, GPS proximity to a stop triggers a quick review prompt on arrival instead of days later.",
    ],
    decisions: [
      {
        title: "Dead-reckoning before searching",
        body: "The future position is computed with great-circle math: forward azimuth from the current fix to the destination, then a projection of speed × time along that bearing. Points of interest are queried around the result, so suggestions land ahead of the car.",
      },
      {
        title: "Speech recognition inside a hidden WebView",
        body: "The browser speech API runs in an invisible WebView and talks to React Native over postMessage. That gives a wake-word loop and voice commands in Expo Go with no native module and no custom build.",
      },
      {
        title: "A model fallback chain for 503s",
        body: "Planning and voice calls retry down gemini-2.5-flash → 2.0-flash → 1.5-flash, so an overloaded model degrades quality slightly instead of failing the trip.",
      },
      {
        title: "Prompted for named places, not categories",
        body: "The prompt carries bad and good examples (\"a good restaurant\" versus a named hotel in a named town) and separates the display name from the geocoding query, so every stop is a real place that resolves to coordinates.",
      },
      {
        title: "No paid map APIs",
        body: "OpenStreetMap tiles, Nominatim geocoding, OSRM routing and Leaflet rendering cover maps on both clients. Google Maps appears only as a deep link for turn-by-turn.",
      },
    ],
    metrics: [
      { value: "3", label: "planning modes with fixed stop budgets" },
      { value: "3", label: "models in the fallback chain" },
      { value: "0", label: "paid map APIs" },
      { value: "2", label: "clients: Android and web" },
    ],
    diagram: {
      width: 860,
      height: 190,
      nodes: [
        { id: "apps", x: 20, y: 30, label: "Mobile + web", sub: "React Native · React" },
        { id: "api", x: 240, y: 30, label: "Express API", sub: "JWT · auto-migrations", tone: "core" },
        { id: "gemini", x: 460, y: 30, label: "Gemini planner", sub: "2.5 → 2.0 → 1.5 fallback", tone: "ext" },
        { id: "osm", x: 680, y: 30, label: "OSM stack", sub: "geocoding · routing", tone: "ext" },
        { id: "db", x: 240, y: 120, label: "Supabase Postgres", sub: "trips · stops · reviews" },
        { id: "dr", x: 460, y: 120, label: "Dead-reckoning", sub: "project GPS on bearing", tone: "core" },
      ],
      edges: [
        { from: "apps", to: "api" },
        { from: "api", to: "gemini" },
        { from: "gemini", to: "osm" },
        { from: "api", to: "db" },
        { from: "api", to: "dr", async: true },
        { from: "dr", to: "osm", async: true, label: "POIs ahead" },
      ],
    },
    demo: "dead-reckoning",
    tags: [
      "React Native",
      "Expo",
      "React",
      "Node.js",
      "Express",
      "Supabase",
      "Gemini 2.5 Flash",
      "Socket.io",
      "Leaflet",
      "OSRM",
      "Web Speech API",
    ],
    links: {
      github: "https://github.com/Sabharisriram/payanam",
    },
  },
  {
    slug: "rag-assistant",
    kind: "RAG application",
    name: "AI Study Assistant",
    headline:
      "Ask questions across your own PDFs and photos, with answers that cite them.",
    problem:
      "Students keep notes as PDFs, slides and phone photos with no way to query across them. A shared RAG demo isn't enough either: one user's documents must never surface in another user's answers.",
    approach: [
      "PDFs are parsed and images go through Tesseract OCR, then both are split into 300-character chunks with 50 overlap and embedded with bge-small (384 dimensions).",
      "Every chunk is stored in Qdrant with its owner's user_id, and every query is filtered on that field.",
      "The agent always retrieves first. Only when retrieval comes back empty does the LLM choose between a web search and answering from general knowledge.",
      "Answers stream back with their sources. Per-user conversation memory is summarized into each prompt.",
    ],
    decisions: [
      {
        title: "Tenant isolation in the vector store",
        body: "All users share one collection with a keyword payload index on user_id. The filter is applied inside the vector search, so isolation doesn't depend on post-filtering results in application code.",
      },
      {
        title: "A fixed tool order instead of a free-running agent",
        body: "Letting an 8B model pick tools on every turn costs calls and invites wrong choices. Retrieval is forced first, and the model gets one narrow decision (web or none) only on the empty path.",
      },
      {
        title: "Embeddings without PyTorch",
        body: "FastEmbed runs bge-small through ONNX in roughly 50 MB, which is what lets the backend fit and cold-start on a free HuggingFace Space.",
      },
      {
        title: "Three free tiers, one product",
        body: "FastAPI on HuggingFace Spaces, the Streamlit UI on Streamlit Cloud, auth on Supabase, vectors on Qdrant Cloud and inference on Groq. It is public and costs nothing to keep running.",
      },
    ],
    metrics: [
      { value: "384", label: "dimension embeddings, no PyTorch" },
      { value: "8", label: "chunks retrieved per question" },
      { value: "300/50", label: "chunk size and overlap" },
      { value: "1", label: "collection, isolated per user" },
    ],
    diagram: {
      width: 860,
      height: 190,
      nodes: [
        { id: "ui", x: 20, y: 30, label: "Streamlit UI", sub: "Streamlit Cloud" },
        { id: "api", x: 240, y: 30, label: "FastAPI", sub: "HF Spaces · Supabase auth", tone: "core" },
        { id: "agent", x: 460, y: 30, label: "Agent", sub: "retrieve first, then decide", tone: "core" },
        { id: "llm", x: 680, y: 30, label: "Groq LLaMA 3.1", sub: "streamed answer", tone: "ext" },
        { id: "ingest", x: 240, y: 120, label: "Ingest", sub: "PDF · OCR → chunks" },
        { id: "qdrant", x: 460, y: 120, label: "Qdrant Cloud", sub: "filter: user_id", tone: "ext" },
        { id: "web", x: 680, y: 120, label: "DuckDuckGo", sub: "only if retrieval is empty", tone: "ext" },
      ],
      edges: [
        { from: "ui", to: "api" },
        { from: "api", to: "agent" },
        { from: "agent", to: "llm" },
        { from: "api", to: "ingest" },
        { from: "ingest", to: "qdrant" },
        { from: "agent", to: "qdrant" },
        { from: "agent", to: "web", async: true },
      ],
    },
    tags: [
      "FastAPI",
      "Streamlit",
      "Groq",
      "LLaMA 3.1 8B",
      "Qdrant",
      "FastEmbed",
      "Tesseract OCR",
      "Supabase",
      "HuggingFace Spaces",
    ],
    links: {
      github: "https://github.com/Sabharisriram/AI_Study_Assistant",
      demo: "https://aistudyassistant-opuddcrkhctsyg87tnpupu.streamlit.app",
    },
  },
  {
    slug: "sentiment",
    kind: "Streaming pipeline",
    name: "Real-Time Financial Sentiment",
    headline:
      "Live financial headlines in, labelled and explained sentiment out.",
    problem:
      "Markets move on headlines, and reading them by hand doesn't scale. Keyword scoring misses context: the same phrase can be good news for one company and bad for its competitor.",
    approach: [
      "A producer polls NewsAPI and publishes raw articles to Kafka.",
      "The consumer embeds each headline with MiniLM, pulls the three most similar earlier headlines from a FAISS index, and sends both to Llama 3 running locally in Ollama.",
      "The model returns Bullish, Bearish or Neutral with a confidence and a one-line justification. The result goes to a second Kafka topic.",
      "A FastAPI dashboard reads that topic and refreshes every three seconds.",
    ],
    decisions: [
      {
        title: "Kafka on both sides of the model",
        body: "Local inference takes 10 to 30 seconds per article. Putting a topic before and after the consumer keeps ingestion and the dashboard independent of model speed, and consumer-group offsets make the whole history replayable.",
      },
      {
        title: "Retrieval for a classification task",
        body: "Each new headline is classified alongside its nearest neighbours from earlier in the stream, so the model sees how the story has been developing rather than one sentence in isolation.",
      },
      {
        title: "Defensive parsing so the stream never stalls",
        body: "The JSON object is extracted from the model's free text at temperature 0.3. Malformed output falls back to Neutral at 0.5 confidence, and the consumer moves on instead of crashing on one bad generation.",
      },
      {
        title: "Fully local inference",
        body: "Ollama serves Llama 3 inside the compose network. No headline leaves the machine and there is no per-token bill.",
      },
    ],
    metrics: [
      { value: "6", label: "containers, one compose file" },
      { value: "3", label: "similar headlines retrieved per call" },
      { value: "100", label: "headlines classified in the recorded run" },
      { value: "0", label: "cloud LLM calls" },
    ],
    diagram: {
      width: 910,
      height: 190,
      nodeW: 150,
      nodes: [
        { id: "news", x: 20, y: 30, label: "NewsAPI", sub: "polled every 300 s", tone: "ext" },
        { id: "prod", x: 200, y: 30, label: "Producer", sub: "Python" },
        { id: "k1", x: 380, y: 30, label: "Kafka", sub: "raw articles" },
        { id: "cons", x: 560, y: 30, label: "Consumer", sub: "retrieve, then classify", tone: "core" },
        { id: "k2", x: 740, y: 30, label: "Kafka", sub: "scored articles" },
        { id: "ollama", x: 380, y: 120, label: "Ollama · Llama 3", sub: "temp 0.3 · JSON verdict", tone: "ext" },
        { id: "faiss", x: 560, y: 120, label: "FAISS", sub: "IndexFlatL2 · top 3" },
        { id: "dash", x: 740, y: 120, label: "Dashboard", sub: "FastAPI · 3 s refresh" },
      ],
      edges: [
        { from: "news", to: "prod" },
        { from: "prod", to: "k1" },
        { from: "k1", to: "cons" },
        { from: "cons", to: "k2" },
        { from: "cons", to: "faiss" },
        { from: "cons", to: "ollama" },
        { from: "k2", to: "dash" },
      ],
    },
    shots: [
      {
        src: "/projects/sentiment-dashboard.webp",
        alt: "Sentiment dashboard showing counts of bullish, bearish and neutral articles, a bar chart, and a feed of analyzed headlines with confidence and AI justification",
        caption:
          "The live dashboard after a run: each headline with its label, confidence and the model's one-line reason.",
        width: 1600,
        height: 712,
      },
    ],
    evidence:
      "In the recorded run, 100 articles were classified: 42 bullish, 18 bearish and 40 neutral, each with a confidence score and a written justification.",
    tags: [
      "Apache Kafka",
      "Ollama",
      "Llama 3",
      "sentence-transformers",
      "FAISS",
      "FastAPI",
      "Docker Compose",
    ],
    links: {
      github: "https://github.com/Sabharisriram/realtime-sentiment-analyzer",
    },
  },
];

// ─── ABOUT ────────────────────────────────────────────────────────────────────

export const about = {
  heading: "About me",
  lead: "I'm Sabhari Sriram, an AI engineer from Tamil Nadu, India. I like the part of machine learning that starts after the model works once.",
  paragraphs: [
    "I graduated in 2026 with a B.Tech in Artificial Intelligence and Data Science from Karpagam College of Engineering, and I now work at Neural Defend on deepfake detection. There I build the datasets and evaluation pipelines used to test detection models against AI-generated images, face swaps, and synthetic video and audio.",
    "Before that I interned at DataReveal, where I built preprocessing pipelines and trained classical ML models. That is where I learned that most of the work sits around the model: getting data into shape, wrapping the model in an API, containerizing it, measuring it, and deciding what happens when it gets worse.",
    "The projects on this page are where I practise the rest of the stack: async serving, streaming, retrieval, observability and mobile. The interesting code in them is rarely the model call. It's the async boundary around it, the fallback when it fails, and the test suite that runs without it.",
  ],
  facts: [
    { label: "Now", value: "AI Engineer Trainee at Neural Defend" },
    { label: "Focus", value: "LLM systems, RAG, MLOps, deepfake detection" },
    {
      label: "Education",
      value: "B.Tech, Artificial Intelligence and Data Science, Karpagam College of Engineering, 2022 to 2026",
    },
    { label: "Works in", value: "Python first, with SQL and JavaScript" },
  ],
  certifications: [
    {
      name: "Python for Data Science",
      issuer: "IBM",
      href: "https://www.credly.com/badges/1551bdef-967f-4fa4-8614-63540b0ac43e/public_url",
    },
    {
      name: "Artificial Intelligence Fundamentals",
      issuer: "IBM",
      href: "https://www.credly.com/badges/fc519bab-f5a5-4afd-bc0d-cf375408da9f/public_url",
    },
    {
      name: "Qlik Sense Business Analyst",
      issuer: "Qlik",
      href: "https://www.credly.com/badges/5e85b538-6be7-420d-ab04-32d62f69d14f/public_url",
    },
  ],
  profiles: [
    { label: "GitHub", href: "https://github.com/Sabharisriram" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/sabhari-sriram" },
    { label: "LeetCode", href: "https://leetcode.com/u/sabhari_sriram/" },
  ],
};

// ─── APPROACH ─────────────────────────────────────────────────────────────────

export const approach = {
  heading: "How I build",
  lead: "Three habits that show up in every project above.",
  principles: [
    {
      title: "Keep the model off the critical path",
      body: "Anything slow or experimental runs sampled, in the background, behind a guard that can shut it off.",
    },
    {
      title: "Automated decisions leave a record",
      body: "A promotion, a rollback or a tool choice is logged with the numbers that caused it.",
    },
    {
      title: "Tests don't need the network",
      body: "Suites run on in-memory databases with model weights stubbed, so they are fast and always runnable.",
    },
  ],
};

// ─── STACK ────────────────────────────────────────────────────────────────────

export const stack: { area: string; tools: string; usedFor: string }[] = [
  {
    area: "LLMs and retrieval",
    tools: "Groq, Gemini, Ollama, Qdrant, FAISS, FastEmbed, sentence-transformers",
    usedFor: "RAG with per-user isolation, retrieval-augmented classification, semantic scoring of model outputs",
  },
  {
    area: "Serving and data",
    tools: "FastAPI, SQLAlchemy async, PostgreSQL, Redis, Apache Kafka, Supabase, Node.js",
    usedFor: "Async APIs, repository-pattern persistence, streaming pipelines, auth",
  },
  {
    area: "Observability and ops",
    tools: "Prometheus, Grafana, OpenTelemetry, structlog, Docker Compose, Alembic",
    usedFor: "Metrics, traces and request-scoped logs; multi-service stacks that start with one command",
  },
  {
    area: "Languages and testing",
    tools: "Python, SQL, JavaScript, TypeScript, pytest-asyncio",
    usedFor: "Hermetic unit and integration suites; mobile and web clients",
  },
];

// ─── CONTACT ──────────────────────────────────────────────────────────────────

export const contact = {
  heading: "Let's build something worth shipping.",
  subtext:
    "A role, a collaboration, or a hard production-ML problem: if you're working on something interesting, I'd like to hear about it.",
  links: [
    {
      label: "sabharisriram@gmail.com",
      href: "mailto:sabharisriram@gmail.com",
      type: "email",
    },
    {
      label: "github.com/Sabharisriram",
      href: "https://github.com/Sabharisriram",
      type: "github",
    },
    {
      label: "linkedin.com/in/sabhari-sriram",
      href: "https://www.linkedin.com/in/sabhari-sriram",
      type: "linkedin",
    },
    {
      label: "leetcode.com/u/sabhari_sriram",
      href: "https://leetcode.com/u/sabhari_sriram/",
      type: "leetcode",
    },
  ] as ContactLink[],
};

// ─── FOOTER ───────────────────────────────────────────────────────────────────

export const footer = {
  name: "Sabhari Sriram",
  role: "AI Engineer",
};
