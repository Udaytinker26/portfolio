export type Project = {
  id: string
  title: string
  subtitle: string
  description: string
  overview: string
  features: string[]
  tech: string[]
  architecture: string[]
  /** Steps that act as safety gates, highlighted in the diagram. */
  gates?: string[]
  facts?: { value: string; label: string }[]
  image?: string
  github?: string
}

const gh = (repo: string) => `https://github.com/Udaytinker26/${repo}`

/* ---------- Machine learning ---------- */

export const cropModel: Project = {
  id: 'crop-model',
  title: 'Crop recommendation model',
  subtitle: 'The model behind Fasal Mitra, a Hindi crop advisory app',
  description:
    'A Random Forest that reads soil and weather and recommends what to grow. This is the real model, running in your browser. Move a slider and watch its 200 trees vote again.',
  overview:
    'Fasal Mitra helps farmers decide what to plant. A Random Forest trained on 2,200 soil and weather samples ranks 22 crops, a Flask API serves the ranking with confidence scores, and a Flutter app adds a Hindi voice chatbot and camera-based disease detection.',
  features: [
    'Random Forest of 200 trees over 7 soil and weather features',
    '99.6% mean accuracy in 5-fold cross-validation on the benchmark dataset',
    'Rainfall and humidity turned out to be the two strongest features',
    'Flask API returns ranked crops with confidence',
    'Fertiliser advice from nitrogen, phosphorus and potassium levels',
    'Hindi voice chatbot powered by a Groq-hosted LLM',
  ],
  facts: [
    { value: '99.6%', label: 'cross-validated accuracy' },
    { value: '2,200', label: 'training samples' },
    { value: '22', label: 'crops' },
  ],
  tech: ['Python', 'scikit-learn', 'Pandas', 'Flask', 'Flutter', 'Groq'],
  architecture: ['Soil and weather', 'Flask API', 'Random Forest', '200 votes', 'Ranked crops'],
  image: '/images/projects/fasal-mitra.webp',
  github: gh('crop-recommendation-backend'),
}

/* ---------- LLMs and agents ---------- */

export const desktopAgent: Project = {
  id: 'desktop-agent',
  title: 'Desktop AI agent',
  subtitle: 'Controls a Windows PC and its browser',
  description:
    'Ask it about your own computer and it tells you where a file is and what it does. Ask it to do something and it takes over the browser: sending an email, finding someone on LinkedIn or ordering from Amazon or Flipkart.',
  overview:
    'An AI agent that runs on a Windows desktop. It answers questions about the files on the machine, and it turns plain instructions into actions, on the desktop and inside the browser. The language model runs locally through Ollama.',
  features: [
    'Answers questions about files: where they are and what they do',
    'Controls the Windows desktop from plain-language instructions',
    'Writes and sends email through the browser',
    'Searches for people on LinkedIn',
    'Finds and orders products on sites like Amazon and Flipkart',
    'Runs on a local model through Ollama',
  ],
  tech: ['Python', 'Ollama', 'LLM tool calling', 'Desktop automation', 'Browser automation', 'Prompt engineering'],
  architecture: ['Your request', 'Local LLM on Ollama', 'Plan the steps', 'Desktop or browser', 'Act on screen', 'Report back'],
}

export const knowledgeBot: Project = {
  id: 'knowledge-bot',
  title: 'Chat with any knowledge base',
  subtitle: 'RAG chatbot',
  description:
    'Give it a PDF, a document or a database and start asking. It searches what you added and answers from that.',
  overview:
    'A retrieval-augmented chatbot that is not tied to one topic. Whatever you load becomes its knowledge base. Each question is matched against that content, and the best matches are handed to the LLM to write the answer.',
  features: [
    'Works with PDFs, documents and databases',
    'Switch the knowledge base and the same bot covers a new subject',
    'Semantic search finds the relevant content for each question',
    'Answers are based on the content you added',
  ],
  tech: ['Python', 'RAG', 'Embeddings', 'Vector search', 'LLMs', 'Prompt engineering'],
  architecture: ['PDFs, documents, databases', 'Split into chunks', 'Embeddings', 'Vector search', 'LLM', 'Answer'],
}

export const rag: Project = {
  id: 'rag',
  title: 'Enterprise RAG assistant',
  subtitle: 'Built at iSkylar Technologies',
  description:
    'Answers questions from company documents. It finds the passages that matter first, then lets the LLM answer only from those.',
  overview:
    'An end-to-end retrieval-augmented generation pipeline. Documents are ingested, split into chunks, embedded with OpenAI and indexed in Pinecone. LangChain retrieves the best context and Claude writes an answer grounded in it.',
  features: [
    'Document ingestion and chunking',
    'OpenAI embeddings indexed in Pinecone',
    'Semantic search for context retrieval',
    'Claude for context-grounded answers',
    '28 automated tests over retrieval and integration paths',
  ],
  facts: [{ value: '28', label: 'automated tests on retrieval and integration' }],
  tech: ['Python', 'LangChain', 'OpenAI', 'Pinecone', 'Claude', 'FastAPI'],
  architecture: ['Documents', 'Chunking', 'OpenAI embeddings', 'Pinecone', 'Semantic retrieval', 'Claude', 'Grounded answer'],
}

export const agent: Project = {
  id: 'agent',
  title: 'Browser automation agent',
  subtitle: 'Controlled tool use with LangGraph',
  description: 'An LLM agent that plans browser tasks and acts on them, but only after passing policy checks and asking first.',
  overview:
    'A LangGraph agent for browser tasks. It plans, picks structured actions and executes tools through guard rails: policy checks, capability validation, confirmations tied to each request, and hard limits on actions and retries.',
  features: [
    'Task planning with agent workflows',
    'Structured action selection',
    'Policy checks and capability validation',
    'Request-bound confirmation for sensitive steps',
    'Action and retry limits',
  ],
  tech: ['Python', 'LangGraph', 'LLMs', 'Tool calling'],
  architecture: ['User task', 'Planner', 'Action selection', 'Policy check', 'Confirmation', 'Tool execution', 'Result'],
  gates: ['Policy check', 'Confirmation'],
}

export const chatbot: Project = {
  id: 'chatbot',
  title: 'AI sales chatbot',
  subtitle: 'Built at iSkylar Technologies',
  description: 'Answers visitors from an approved knowledge base, and goes silent the moment a person joins the chat.',
  overview:
    'A website chatbot that answers company questions and captures enquiries. Screening runs before any LLM call, answers use only approved articles, and lead capture follows fixed logic, so nothing is lost if the model is down. A teammate can take over any conversation live.',
  features: [
    'Works with a self-hosted Ollama model or Claude',
    'Prompt-injection screening before any tokens are spent',
    'Personal details masked before the model sees a message',
    'Retrieval over approved articles only',
    'Live human takeover over WebSockets',
    'Leads and follow-up jobs saved in one transaction',
  ],
  tech: ['Node.js', 'Express', 'MongoDB', 'Ollama', 'Claude', 'WebSockets'],
  architecture: ['Visitor message', 'Screening', 'PII masking', 'Knowledge search', 'LLM answer', 'Human takeover'],
  gates: ['Screening', 'PII masking'],
}

export const recommender: Project = {
  id: 'recommender',
  title: 'Assessment recommender',
  subtitle: 'Conversational API',
  description: 'Turns a hiring conversation into a shortlist from a 305-item catalog. It can only recommend tests that exist.',
  overview:
    'A stateless FastAPI service. Each request carries the whole conversation, and the service decides whether to clarify, refine, compare or refuse. An early version leaned on a remote LLM for those decisions. Moving them into tested code made the behaviour predictable.',
  features: [
    'Clarify, refine, compare and refuse intents',
    'Ranking over a validated 305-item catalog',
    'Refuses prompt injection and off-topic requests',
    'Exact response schema, covered by pytest',
    'Packaged with Docker',
  ],
  tech: ['Python', 'FastAPI', 'Pydantic', 'pytest', 'Docker'],
  architecture: ['Conversation', 'Intent detection', 'Catalog retrieval', 'Ranking', 'Validated response'],
  image: '/images/projects/shl-assessment-recommender.webp',
  github: gh('shl-assessment-recommender'),
}

export const assistant: Project = {
  id: 'assistant',
  title: 'Flutter AI assistant',
  subtitle: 'VS Code extension',
  description: 'A coding assistant that reads the file you have open and streams its answer beside your code.',
  overview:
    'A VS Code extension for Flutter developers. It adds the active file to the prompt and streams answers from the Groq API into a chat panel inside the editor.',
  features: ['Streaming chat inside VS Code', 'Active file used as context', 'Fast responses from the Groq API', 'Made for Flutter and Dart'],
  tech: ['TypeScript', 'VS Code API', 'Groq API'],
  architecture: ['Active file', 'Prompt assembly', 'Groq API', 'Streamed answer'],
}

/* ---------- Data ---------- */

export const worktrack: Project = {
  id: 'worktrack',
  title: 'WorkTrack telemetry pipeline',
  subtitle: 'Data engineering at iSkylar Technologies',
  description:
    'Desktop apps go offline, retry and send the same minute twice. This pipeline turns that stream into one correct record per minute, whatever order it arrives in.',
  overview:
    'WorkTrack is a productivity analytics platform. I work on the backend that ingests activity telemetry from desktop apps, reconciles it and builds the daily figures shown on dashboards.',
  features: [
    'Validates each telemetry window against a versioned contract',
    'Same result for any arrival order or duplicate delivery',
    'Raw reports are never changed; corrections are added beside them',
    'Daily rollups rebuild only when their inputs change',
    'Missing data is marked as missing, never scored as inactivity',
  ],
  tech: ['Python', 'FastAPI', 'MongoDB', 'Redis', 'pytest'],
  architecture: ['Desktop telemetry', 'Contract check', 'Immutable reports', 'Reconciliation', 'Daily rollups', 'Dashboards'],
  gates: ['Contract check'],
}

export const mandi: Project = {
  id: 'mandi',
  title: 'What 25 years of mandi prices show',
  subtitle: 'Data analysis for Fasal Mitra',
  description:
    'Guar sold for about ₹2,700 a quintal in Jaipur’s markets in 2011. A year later the median was ₹10,000, and by 2016 it was back near ₹3,000.',
  overview:
    'Fasal Mitra shows farmers market prices beside its crop advice. The data behind it is 286,155 price records from 29 markets in Jaipur district, 2001 to 2026. Crop names in the app and in the market data rarely match, so a cleaning step maps between them.',
  features: [
    '286,155 records, 113 commodities, 29 markets',
    'Names cleaned and matched, such as pigeonpeas to arhar',
    'Falls back from exact to partial name matches',
    'Served through the same Flask API as the model',
  ],
  facts: [
    { value: '286,155', label: 'price records' },
    { value: '113', label: 'commodities' },
    { value: '29', label: 'markets' },
  ],
  tech: ['Python', 'Pandas', 'Flask'],
  architecture: ['Raw price CSV', 'Type and name cleaning', 'Name matching', 'Price per crop', 'Flask API'],
  github: gh('Fasal_mitra_backend'),
}
