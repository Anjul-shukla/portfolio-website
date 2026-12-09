export const personal = {
  name: 'Anjul Shukla',
  title: 'Java Backend Developer',
  focus: 'Generative AI & RAG',
  location: 'Greater Noida, Uttar Pradesh, India',
  email: 'anjulshukla593@gmail.com',
  phone: '+91 8303547947',
  github: 'https://github.com/Anjul-shukla',
  linkedin: 'https://www.linkedin.com/in/anjul-shukla-00832935a/',
  codolio: 'https://codolio.com/profile/anjulshukla121',
  officePhoto: '/images/anjul-office.png',
  formalPhoto: '/images/anjul-formal.png',
  resume: '/resume/Anjul-Shukla-Resume.pdf',
} as const

export const skillGroups = [
  {
    title: 'Programming',
    icon: 'code',
    skills: ['Java', 'SQL'],
  },
  {
    title: 'Java & Backend',
    icon: 'server',
    skills: [
      'Core Java',
      'Object-Oriented Programming',
      'Collections Framework',
      'Multithreading',
      'JDBC',
      'Hibernate / JPA',
      'Spring Boot',
      'Spring MVC',
      'Spring Security',
      'JWT Authentication',
      'REST APIs',
      'Maven',
    ],
  },
  {
    title: 'Database',
    icon: 'database',
    skills: ['MySQL', 'DBMS'],
  },
  {
    title: 'Generative AI',
    icon: 'sparkles',
    skills: ['Large Language Models', 'Prompt Engineering', 'Gemini API', 'Ollama', 'Qwen', 'AI API Integration'],
  },
  {
    title: 'RAG',
    icon: 'layers',
    skills: ['Retrieval-Augmented Generation', 'Embeddings', 'Vector Databases', 'Semantic Search', 'Chunking', 'Retrieval Pipeline'],
  },
  {
    title: 'Tools',
    icon: 'wrench',
    skills: ['Git', 'GitHub', 'Postman', 'IntelliJ IDEA', 'Docker'],
  },
] as const

export const projects = [
  {
    slug: 'stockmate',
    number: '01',
    title: 'StockMate',
    subtitle: 'AI-powered inventory & business management',
    cover: '/projects/stockmate-cover.png',
    description:
      'An AI-powered inventory and business management application designed to help shopkeepers manage products, monitor stock, record sales, and get business insights.',
    stack: ['Java', 'Spring Boot', 'MySQL', 'Ollama', 'Qwen', 'RAG'],
    overview:
      'StockMate is designed to help shopkeepers manage products, monitor stock, record sales, and explore business information through an AI assistant.',
    problem:
      'Small businesses need a simple way to keep inventory information organized and make that information easy to query without manually searching through records.',
    solution:
      'A Spring Boot REST API organizes inventory and sales workflows, with an Ollama/Qwen integration intended to answer natural-language questions using relevant business context.',
    features: [
      'Product inventory workflows for adding, updating, and managing products',
      'Low-stock and out-of-stock monitoring',
      'Sales recording with inventory quantity updates',
      'Natural-language questions about business information',
      'RAG-oriented retrieval for context-aware assistant responses',
      'Spring Security and JWT authentication',
      'Business analytics and insights',
    ],
    learning:
      'The project explores how to keep structured backend workflows distinct from AI-generated responses, and how retrieval can ground answers in relevant business data.',
    repository: '',
  },
  {
    slug: 'customerfirst',
    number: '02',
    title: 'CustomerFirst',
    subtitle: 'AI-powered customer complaint & resolution',
    cover: '/projects/customerfirst-cover.png',
    description:
      'An AI-powered complaint management platform designed to help teams analyze, categorize, prioritize, and respond to customer issues.',
    stack: ['Java', 'Spring Boot', 'MySQL', 'Gemini API', 'Spring Security', 'RAG'],
    overview:
      'CustomerFirst is designed to help organizations manage incoming customer complaints and support consistent, timely resolution.',
    problem:
      'When complaints arrive across channels, teams can struggle to categorize, prioritize, assign, and track each issue consistently.',
    solution:
      'A secure backend workflow organizes complaints and uses a Gemini API integration concept to assist with analysis and suggested responses.',
    features: [
      'Complaint registration and tracking',
      'AI-assisted categorization and sentiment analysis',
      'Priority detection and response suggestions',
      'Complaint assignment and resolution management',
      'Admin dashboard workflows',
      'Secure authentication and role-based authorization',
      'REST API development',
    ],
    learning:
      'The project explores the boundary between AI-assisted decision support and human-led customer service, alongside secure role-based workflows.',
    repository: '',
  },
] as const

export const achievements = [
  {
    date: 'Jul – Sep 2025',
    title: 'Java Developer Virtual Internship',
    organization: 'AICTE EduSkills',
    description: 'Learning-focused virtual internship covering Java development concepts and backend technologies.',
    icon: 'briefcase',
  },
  {
    date: 'Hackathon',
    title: 'Forge Hackathon — Round 2',
    organization: 'NMG Labs',
    description: 'Advanced to Round 2 of the Forge Hackathon.',
    icon: 'trophy',
  },
  {
    date: 'Ongoing',
    title: 'Problem solving',
    organization: 'LeetCode',
    description: '750+ coding challenges completed and a 200+ day streak.',
    icon: 'code',
  },
  {
    date: 'Certification',
    title: 'Java',
    organization: 'CodeChef',
    description: 'CodeChef Java certification.',
    icon: 'award',
  },
] as const

export const education = {
  degree: 'B.Tech in Computer Science and Engineering',
  institution: 'Galgotias University',
  period: '2023 — 2027',
  graduation: 'May 2027',
  cgpa: '7.87',
} as const

export const schooling = {
  classes: 'Class 10 & Class 12',
  institution: 'Heliger Borden Education Center',
  location: 'Panki, Kanpur',
} as const

export const ragSteps = [
  { title: 'Documents', detail: 'Business data', icon: 'files', description: 'Business documents and records provide the information the system can reference.' },
  { title: 'Processing', detail: 'Clean and prepare', icon: 'scan', description: 'Input data is prepared and normalized before retrieval.' },
  { title: 'Chunking', detail: 'Split into passages', icon: 'scissors', description: 'Long content is divided into smaller passages that can be retrieved individually.' },
  { title: 'Embeddings', detail: 'Represent the text', icon: 'binary', description: 'Text passages are converted into vector representations for similarity search.' },
  { title: 'Vector database', detail: 'Store vectors', icon: 'database', description: 'Embeddings and their source references are stored for later retrieval.' },
  { title: 'User query', detail: 'Question arrives', icon: 'message', description: 'A user asks a question in natural language.' },
  { title: 'Retrieval', detail: 'Semantic search', icon: 'search', description: 'The query is used to find the most relevant stored passages.' },
  { title: 'Relevant context', detail: 'Retrieved passages', icon: 'layers', description: 'Selected passages are assembled into context for the language model.' },
  { title: 'LLM', detail: 'Context augmentation', icon: 'sparkles', description: 'The model receives the user question together with retrieved context.' },
  { title: 'Response', detail: 'Context-aware answer', icon: 'message', description: 'The model generates an answer grounded in the supplied context.' },
] as const
