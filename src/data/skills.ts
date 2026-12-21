export type SkillGroup = {
  category: string
  blurb: string
  skills: string[]
}

// Mirrors the SKILLS section of the resume.
export const skillGroups: SkillGroup[] = [
  {
    category: 'Generative AI',
    blurb: 'Retrieval, agents and the context around them',
    skills: ['LLMs', 'RAG', 'AI Agents', 'LangChain', 'LangGraph', 'Prompt Engineering', 'Embeddings', 'Semantic Search', 'Vector Search', 'Context Management'],
  },
  {
    category: 'LLM APIs & Models',
    blurb: 'Providers I build against',
    skills: ['OpenAI', 'Claude', 'Gemini', 'Groq', 'Ollama', 'Sentence-Transformers'],
  },
  {
    category: 'Backend',
    blurb: 'APIs, realtime and auth',
    skills: ['FastAPI', 'Flask', 'Node.js', 'Express.js', 'REST APIs', 'WebSockets', 'JWT Authentication'],
  },
  {
    category: 'Languages',
    blurb: 'Day-to-day and foundations',
    skills: ['Python', 'JavaScript', 'TypeScript', 'Java', 'SQL', 'C++'],
  },
  {
    category: 'Databases',
    blurb: 'Relational, document and vector stores',
    skills: ['MongoDB', 'PostgreSQL', 'MySQL', 'Pinecone', 'ChromaDB', 'Firebase'],
  },
  {
    category: 'Frontend & Mobile',
    blurb: 'Interfaces on web and phone',
    skills: ['React', 'Next.js', 'Flutter'],
  },
  {
    category: 'Machine Learning',
    blurb: 'Classical models and data work',
    skills: ['scikit-learn', 'Pandas', 'NumPy', 'Random Forest', 'Feature Engineering'],
  },
  {
    category: 'Tools & Testing',
    blurb: 'Shipping and verifying',
    skills: ['Git', 'GitHub', 'Docker', 'Render', 'Postman', 'Unit Testing', 'API Testing', 'Logging'],
  },
]

export const toolboxTools = ['Git', 'GitHub', 'Docker', 'Render', 'Postman', 'VS Code', 'Unit Testing', 'API Testing', 'Logging']

export const toolboxStages = ['CODE', 'BUILD', 'TEST', 'DEBUG', 'DEPLOY']
