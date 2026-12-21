export type Experience = {
  id: string
  role: string
  company: string
  location: string
  period: string
  current: boolean
  summary: string
  points: string[]
  tech: string[]
}

export const experiences: Experience[] = [
  {
    id: 'iskylar',
    role: 'Software Developer',
    company: 'iSkylar Technologies',
    location: 'Jaipur, India',
    period: 'Jan 2026 — Present',
    current: true,
    summary:
      'Building LLM applications and backend services — an enterprise RAG pipeline, a customer-facing AI chatbot, an email outreach system and productivity analytics — with Python, FastAPI, Node.js and MongoDB.',
    points: [
      'Built an enterprise knowledge retrieval (RAG) pipeline with document ingestion, OpenAI embeddings, Pinecone vector search, LangChain, and Claude for context-grounded responses.',
      'Developed and maintained a 28-test automated suite for retrieval workflows, investigating failures across retrieval and integration paths.',
      'Develop backend services, REST APIs, and data-processing workflows using Python, FastAPI, Node.js, and MongoDB.',
      'Contribute to a customer-facing AI chatbot: visitor session management, context handling, WebSocket live chat, logging, and reduction of unintended information exposure.',
      'Build an email outreach system with sequences, mailboxes, contacts, templates, open tracking, and unsubscribe handling.',
      'Implement authenticated API workflows with Express.js, MongoDB, and JWT to control data access.',
      'Contribute to WorkTrack, a productivity analytics platform covering activity telemetry, attendance, session management, and backend analytics.',
    ],
    tech: ['Python', 'FastAPI', 'LangChain', 'OpenAI', 'Pinecone', 'Claude', 'Node.js', 'Express.js', 'MongoDB', 'WebSockets', 'JWT'],
  },
  {
    id: 'techno-particles',
    role: 'Software Developer Intern',
    company: 'Techno Particles',
    location: 'Jaipur, India',
    period: 'Jul 2024 — Sep 2024',
    current: false,
    summary:
      'Designed and integrated REST APIs in Java and Dart, applying OOP and MVC principles, then validated them with Postman and fixed integration defects.',
    points: [
      'Designed and integrated 5+ REST APIs using Java and Dart, applying object-oriented programming and MVC principles.',
      'Validated APIs with Postman, fixed integration defects, and managed code with Git and GitHub.',
    ],
    tech: ['Java', 'Dart', 'OOP', 'MVC', 'Postman', 'Git/GitHub'],
  },
]
