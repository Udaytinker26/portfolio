export type Project = {
  id: string
  number: string
  title: string
  subtitle: string
  category: string
  description: string
  overview: string
  features: string[]
  tech: string[]
  architecture: string[]
  architectureBranches?: { label: string; steps: string[] }[]
  /** Shown as large showcase rows; the rest go in the grid. */
  featured?: boolean
  /** Accent colour used for glows on this project's card. */
  accent: string
  github?: string
  live?: string
  /** Shown on the card when the image is an illustration, not a screenshot. */
  note?: string
}

const gh = (repo: string) => `https://github.com/Udaytinker26/${repo}`

export const projects: Project[] = [
  {
    id: 'rag-enterprise-agent',
    number: '01',
    title: 'Enterprise RAG Knowledge Agent',
    subtitle: 'Built at iSkylar Technologies',
    category: 'AI / Retrieval-Augmented Generation',
    featured: true,
    accent: '#6f8cff',
    note: 'Client work · architecture view',
    description:
      'An enterprise knowledge retrieval pipeline that grounds Claude’s answers in company documents through OpenAI embeddings and Pinecone vector search.',
    overview:
      'An end-to-end Retrieval-Augmented Generation pipeline for enterprise knowledge: documents are ingested and chunked, embedded with OpenAI, indexed in Pinecone and retrieved through LangChain so Claude can answer with grounded context. A 28-test automated suite guards the retrieval and integration paths.',
    features: [
      'Document ingestion and chunking pipeline',
      'OpenAI embeddings indexed in Pinecone',
      'Semantic vector search for context retrieval',
      'LangChain retrieval orchestration',
      'Claude for context-grounded responses',
      '28-test automated suite for retrieval workflows',
      'Failure investigation across retrieval and integration paths',
    ],
    tech: ['Python', 'LangChain', 'OpenAI', 'Pinecone', 'Claude', 'FastAPI'],
    architecture: ['DOCUMENTS', 'CHUNKING', 'OPENAI EMBEDDINGS', 'PINECONE', 'SEMANTIC RETRIEVAL', 'LANGCHAIN', 'CLAUDE', 'GROUNDED RESPONSE'],
  },
  {
    id: 'browser-automation-agent',
    number: '02',
    title: 'Browser Automation Agent',
    subtitle: 'Controlled tool execution with LangGraph',
    category: 'AI Agents',
    featured: true,
    accent: '#22d3ee',
    note: 'Architecture view',
    description:
      'An LLM agent that plans browser tasks, picks structured actions and executes tools under policy checks, confirmations and retry limits.',
    overview:
      'A LangGraph agent for browser tasks. It plans, selects structured actions and executes tools — but only through guard rails: policy checks, capability validation, request-bound confirmations and hard limits on actions and retries, so the agent stays predictable.',
    features: [
      'Agent workflows for task planning',
      'Structured action selection',
      'Controlled tool execution',
      'Policy checks and capability validation',
      'Request-bound confirmations for sensitive steps',
      'Action and retry limits',
    ],
    tech: ['Python', 'LangGraph', 'LLMs', 'Tool Calling'],
    architecture: ['USER TASK', 'PLANNER', 'ACTION SELECTION', 'POLICY CHECK', 'CONFIRMATION', 'TOOL EXECUTION', 'RESULT'],
  },
  {
    id: 'shl-assessment-recommender',
    number: '03',
    title: 'AI Assessment Recommender',
    subtitle: 'Conversational API deployed on Render',
    category: 'AI / Backend API',
    featured: true,
    accent: '#34d399',
    github: gh('shl-assessment-recommender'),
    description:
      'A stateless FastAPI service that turns a hiring conversation into a grounded shortlist of SHL assessments — no hallucinated URLs.',
    overview:
      'A stateless conversational API: every /chat request carries the full history and the service returns a catalog-grounded shortlist. It validates the SHL catalog on startup, detects clarification, refinement, comparison and refusal intents, and ranks assessments using catalog metadata with type-aware boosts.',
    features: [
      'Stateless /chat endpoint with full conversation history',
      'Catalog validated with Pydantic on startup',
      'Clarification, refinement, comparison and refusal intents',
      'Prompt-injection and off-topic refusal',
      'Type-aware ranking over catalog metadata',
      'Exact response schema, tested with pytest',
      'Deployed on Render, Dockerised',
    ],
    tech: ['FastAPI', 'Python', 'Pydantic', 'Groq', 'Gemini', 'Docker', 'Render'],
    architecture: ['CONVERSATION', 'INTENT DETECTION', 'CATALOG RETRIEVAL', 'TYPE-AWARE RANKING', 'SCHEMA-SAFE RESPONSE'],
  },
  {
    id: 'fasal-mitra',
    number: '04',
    title: 'Fasal Mitra',
    subtitle: 'AI-powered crop advisory app',
    category: 'AI / Mobile',
    featured: true,
    accent: '#4ade80',
    github: gh('Fasal_mitra_App'),
    description:
      'A Flutter app that recommends crops from soil and weather values and answers farmers in Hindi through a voice-enabled chatbot.',
    overview:
      'Fasal Mitra combines a Random Forest crop recommender, served from a Flask API, with a Hindi voice chatbot and camera-based crop disease detection — making agricultural guidance accessible to farmers in their own language.',
    features: [
      'Random Forest (200 trees) across 22 crop categories',
      'Flask REST API returning ranked recommendations with confidence',
      'Hindi AI chatbot with voice conversation',
      'Camera-based crop disease detection',
      'Groq LLM for conversational answers',
      'Flutter app for Android and iOS',
    ],
    tech: ['Flutter', 'Flask', 'scikit-learn', 'Groq', 'Python'],
    architecture: [],
    architectureBranches: [
      { label: 'Crop Recommendation', steps: ['SOIL + WEATHER', 'FLASK API', 'RANDOM FOREST', 'RANKED CROPS'] },
      { label: 'Voice Assistant', steps: ['HINDI SPEECH', 'GROQ LLM', 'HINDI REPLY'] },
    ],
  },
  {
    id: 'flutter-ai-assistant',
    number: '05',
    title: 'Flutter AI Assistant',
    subtitle: 'VS Code extension',
    category: 'Developer Tools',
    accent: '#38bdf8',
    note: 'Architecture view',
    description: 'A coding assistant for VS Code with streaming chat that uses the active file as context.',
    overview:
      'A VS Code extension for Flutter developers. It reads the active file, assembles it into the prompt and streams answers from the Groq API into a chat panel inside the editor.',
    features: ['Streaming chat inside VS Code', 'Active file used as context', 'Groq API for fast responses', 'Built for Flutter / Dart workflows'],
    tech: ['TypeScript', 'VS Code API', 'Groq API'],
    architecture: ['ACTIVE FILE', 'PROMPT ASSEMBLY', 'GROQ API', 'STREAMED CHAT'],
  },
  {
    id: 'urbancart',
    number: '06',
    title: 'UrbanCart',
    subtitle: 'E-commerce admin & storefront',
    category: 'Full-Stack Web',
    accent: '#f472b6',
    github: gh('UrbanCart'),
    description: 'A React admin dashboard and storefront with products, orders, customers, cart, checkout and payment flow.',
    overview:
      'UrbanCart pairs a store-management dashboard (inventory stats, monthly sales chart, product CRUD) with a customer storefront — product details, cart, checkout and payment — all talking to a REST backend.',
    features: ['Admin login and protected routes', 'Dashboard with stats and sales chart', 'Product CRUD against a REST API', 'Storefront, cart, checkout and payment flow', 'Tailwind-styled responsive layout'],
    tech: ['React', 'Vite', 'Tailwind CSS', 'React Router', 'REST APIs'],
    architecture: ['REACT UI', 'ROUTER', 'REST API', 'PRODUCTS / ORDERS'],
  },
  {
    id: 'smart-expense-tracker',
    number: '07',
    title: 'Smart Expense Tracker',
    subtitle: 'Offline-first Flutter app',
    category: 'Mobile',
    accent: '#2dd4bf',
    github: gh('smart-expense-tracker'),
    description: 'A Flutter expense tracker that stores data locally in SQLite and auto-categorises expenses from their titles.',
    overview:
      'An offline-first expense tracker. Expenses are stored in SQLite and each new entry is categorised automatically — food, travel, shopping, entertainment or bills — from keywords in its title.',
    features: ['Local SQLite storage (sqflite)', 'Keyword-based auto categorisation', 'Provider state management', 'Charts with fl_chart'],
    tech: ['Flutter', 'Dart', 'SQLite', 'Provider'],
    architecture: ['ADD EXPENSE', 'AUTO CATEGORY', 'SQLITE', 'LIST + CHARTS'],
  },
  {
    id: 'hogwarts',
    number: '08',
    title: 'Hogwarts Scroll Experience',
    subtitle: 'Cinematic, scroll-driven website',
    category: 'Frontend / Motion',
    accent: '#fbbf24',
    github: gh('harryPotter'),
    live: 'https://harry-potter-nu-rust.vercel.app',
    description: 'A cinematic fan-made website with scroll-driven scenes, houses, spells and a journey through the seven years.',
    overview:
      'An immersive, scroll-driven fan site: layered scenes, atmospheric imagery and typographic motion take the visitor from the lake to the castle, through the houses, spells and the seven years.',
    features: ['Scroll-driven scene transitions', 'Layered parallax imagery', 'Sections for houses, spells and wizards', 'Deployed on Vercel'],
    tech: ['JavaScript', 'Vite', 'CSS Animations', 'Vercel'],
    architecture: ['SCROLL', 'SCENE TIMELINE', 'LAYERED VISUALS'],
  },
  {
    id: 'social-media-analyzer',
    number: '09',
    title: 'Social Media Content Analyzer',
    subtitle: 'PDF & image text extraction',
    category: 'Web / OCR',
    accent: '#a78bfa',
    github: gh('Social-media-Content-Analyzer'),
    description: 'Upload PDFs or images, extract their text with PDF.js and Tesseract OCR, and get suggestions to improve it for social media.',
    overview:
      'A browser-based tool for content creators: drag in PDFs or images, extract the text with PDF.js or Tesseract.js OCR, and review suggestions on readability and keywords.',
    features: ['Drag-and-drop multi-file upload', 'PDF parsing with PDF.js', 'Image OCR with Tesseract.js', 'Readability and keyword suggestions', 'Responsive layout'],
    tech: ['JavaScript', 'PDF.js', 'Tesseract.js', 'HTML', 'CSS'],
    architecture: ['UPLOAD', 'PDF.JS / OCR', 'TEXT ANALYSIS', 'SUGGESTIONS'],
  },
  {
    id: 'calculator',
    number: '10',
    title: 'Calculator',
    subtitle: 'Vanilla web fundamentals',
    category: 'Web',
    accent: '#94a3b8',
    github: gh('Calculator'),
    description: 'A simple calculator with number and operator keys, a clear button and a display — built with plain HTML, CSS and JavaScript.',
    overview: 'An early fundamentals project: a calculator built with plain HTML, CSS and JavaScript, with number and operator keys, clear and a display screen.',
    features: ['Number and operator keys', 'Clear and evaluate', 'Display screen', 'No frameworks'],
    tech: ['HTML', 'CSS', 'JavaScript'],
    architecture: ['KEYPAD', 'EXPRESSION', 'DISPLAY'],
  },
]
