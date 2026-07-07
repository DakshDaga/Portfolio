const projects = [
{
  id: 'resume-analyzer',
  slug: 'resume-analyzer',
  title: 'AI Resume Analysis & Interview Preparation Platform',
  tagline:
  'AI-powered platform that transforms resumes into actionable interview preparation — from upload to personalized roadmap in seconds.',
  description:
  'Architected a full-stack AI platform that evaluates candidate-job fit by analyzing resumes, self-descriptions, and target job descriptions. Serves 50+ active users with 100+ AI-generated interview preparation reports.',
  category: ['AI', 'Full Stack'],
  status: 'live',
  year: '2025',
  image: '/Resume_Analyzer.png',
  stack: [
  { name: 'React', category: 'Frontend' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'Express.js', category: 'Backend' },
  { name: 'MongoDB', category: 'Database' },
  { name: 'Gemini AI', category: 'AI' },
  { name: 'Multer', category: 'Backend' },
  { name: 'pdf-parse', category: 'Backend' },
  { name: 'Puppeteer', category: 'Backend' },
  { name: 'JWT', category: 'Backend' },
  { name: 'Vercel', category: 'Deployment' }],

  links: {
    live: 'https://resume-analyzer-pro-mu.vercel.app/',
    github: 'https://github.com/DakshDaga/Resume-Analyzer'
  },
  problem:
  'Job seekers spend hours tailoring resumes without knowing whether they actually match a role. The feedback loop is broken — candidates submit and wait, with no actionable insight into their gaps or how to prepare for the interview. The result is wasted applications and missed opportunities.',
  research:
  'I analyzed the interview preparation gap: most tools either generate generic advice or require expensive career coaches. The opportunity was to use AI to provide structured, specific, personalized preparation — treating each candidate-job combination as unique. I explored PDF parsing approaches, Gemini AI\'s structured output capabilities, and how to make AI output reliable enough for a production application.',
  solution:
  'A full-stack platform where users upload their resume and paste a job description. The backend parses the PDF, sends structured context to Gemini AI, and returns a validated skill-gap analysis, tailored interview questions with model answers, and a preparation roadmap. An ATS-friendly resume can then be generated and downloaded as a PDF.',
  architecture: [
  {
    id: 'react-frontend',
    name: 'React Frontend',
    description: 'Component-driven UI with Tailwind CSS, file upload, and report display.',
    why: 'React enables reusable components for the complex multi-step report UI.',
    tradeoffs: 'SPA means slightly slower first load; offset by Vercel CDN.',
    color: '#61DAFB'
  },
  {
    id: 'express-api',
    name: 'Express.js API',
    description: 'REST API handling file uploads, auth, AI orchestration, and report storage.',
    why: 'Express gives precise control over middleware and routing without framework overhead.',
    tradeoffs: 'Manual setup required vs NestJS, but more flexibility for this use case.',
    color: '#68A063'
  },
  {
    id: 'jwt-auth',
    name: 'JWT Authentication',
    description: 'Stateless authentication with role-based route protection.',
    why: 'JWT enables stateless auth that scales without server-side session storage.',
    tradeoffs: 'Token revocation is manual; mitigated with short expiry + refresh pattern.',
    color: '#FB015B'
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    description: 'Document storage for users, reports, and AI-generated content.',
    why: 'Flexible schema is ideal for evolving AI output structure that changes as prompts improve.',
    tradeoffs: 'Complex aggregations are harder than SQL; not needed for this use case.',
    color: '#47A248'
  },
  {
    id: 'gemini-ai',
    name: 'Gemini AI',
    description: 'AI engine for skill-gap analysis, interview questions, and roadmap generation.',
    why: 'Gemini\'s structured output with JSON Schema produces reliable, parseable responses.',
    tradeoffs: 'API costs per request; mitigated by caching repeated similar analyses.',
    color: '#4285F4'
  },
  {
    id: 'puppeteer',
    name: 'Puppeteer',
    description: 'Headless Chrome for converting AI-generated HTML resumes into downloadable PDFs.',
    why: 'Puppeteer produces pixel-perfect PDFs from HTML/CSS — ideal for ATS-friendly formatting.',
    tradeoffs: 'Resource-heavy process; runs in isolated subprocess to avoid blocking the main server.',
    color: '#40B5A4'
  }],

  engineeringDecisions: [
  {
    decision: 'Gemini AI with JSON Schema + Zod Validation',
    reason: 'Structured output makes AI responses reliable and parseable without post-processing.',
    alternative: 'Free-text prompts with manual parsing',
    tradeoff: 'More complex prompt design, but dramatically more consistent output quality.'
  },
  {
    decision: 'MongoDB over PostgreSQL',
    reason: 'AI-generated content structure evolves as prompts improve — a flexible schema prevents migrations.',
    alternative: 'PostgreSQL with JSONB columns',
    tradeoff: 'Slightly harder to query, but eliminated friction during rapid product iteration.'
  },
  {
    decision: 'JWT over Session-based Auth',
    reason: 'Stateless authentication scales horizontally without shared session storage.',
    alternative: 'Express sessions with Redis store',
    tradeoff: 'Manual token revocation, but simpler infrastructure and no Redis dependency for MVP.'
  },
  {
    decision: 'Puppeteer for PDF Generation',
    reason: 'HTML/CSS → PDF produces ATS-compatible, visually consistent documents.',
    alternative: 'PDFKit or jsPDF',
    tradeoff: 'Higher memory usage, but the output quality justifies the cost for ATS formatting.'
  }],

  features: [
  {
    icon: 'FileSearch',
    title: 'AI Resume Analysis',
    description: 'Upload any PDF resume. The platform extracts content and sends it through an AI pipeline that identifies skills, gaps, and strengths relative to the target role.'
  },
  {
    icon: 'MessageSquare',
    title: 'Personalized Interview Questions',
    description: 'AI generates role-specific interview questions with model answers tailored to the candidate\'s actual experience — not generic templates.'
  },
  {
    icon: 'Map',
    title: 'Preparation Roadmap',
    description: 'A structured, actionable preparation plan that tells candidates exactly what to study, practice, and emphasize before the interview.'
  },
  {
    icon: 'FileOutput',
    title: 'ATS-Ready Resume Generation',
    description: 'AI generates an improved, ATS-friendly resume from the analysis. Puppeteer converts it to a polished, downloadable PDF.'
  },
  {
    icon: 'Shield',
    title: 'Secure Authentication',
    description: 'JWT-based auth with role-based route protection. Reports are private and tied to user accounts.'
  }],

  challenges: [
  {
    title: 'Making AI Output Reliable',
    problem: 'Early versions of the AI integration produced inconsistent JSON structures that broke the frontend.',
    solution: 'Implemented JSON Schema in the Gemini prompt combined with Zod validation on the response. If validation fails, the system retries with a corrected prompt.',
    outcome: 'Reduced AI output errors by making the schema the contract between AI and application.',
    lesson: 'AI in production needs validation layers. Never trust raw LLM output as reliable data.'
  },
  {
    title: 'PDF Processing Pipeline',
    problem: 'pdf-parse struggled with complex multi-column resume layouts, producing garbled text.',
    solution: 'Added a text normalization step that cleans encoding issues and restructures extracted content before AI processing.',
    outcome: 'Consistent, clean text input regardless of PDF source format.',
    lesson: 'Data quality at the input stage determines output quality more than prompt quality.'
  },
  {
    title: 'Puppeteer in Production',
    problem: 'Puppeteer launches a full Chrome instance, causing memory spikes that crashed the server.',
    solution: 'Moved PDF generation to an isolated subprocess with a pool of reusable browser instances and request queuing.',
    outcome: 'Stable server performance with concurrent PDF generation requests.',
    lesson: 'Resource-heavy operations need isolation from the main request-response cycle.'
  }],

  results: [
  {
    metric: 'Active Users',
    value: '50+',
    context: 'Real users using the platform for actual job applications.'
  },
  {
    metric: 'AI Reports Generated',
    value: '100+',
    context: 'Personalized interview preparation reports produced.'
  },
  {
    metric: 'Deployment',
    value: 'Production',
    context: 'Live on Vercel with stable uptime and real user sessions.'
  },
  {
    metric: 'Authentication',
    value: 'Secure',
    context: 'JWT-based auth with role-based access control protecting all report data.'
  }],

  lessonsLearned: [
  'AI reliability in production requires schema-based prompting and validation layers — raw LLM output is not trustworthy without contracts.',
  'PDF parsing is messier than expected. Always normalize and clean text before sending it to AI.',
  'Resource-heavy operations (Puppeteer) must be isolated from the main server thread to prevent cascading failures.',
  'Flexible database schemas (MongoDB) are genuinely valuable when the output structure of AI responses evolves rapidly during development.'],

  futureScope: [
  'Redis caching for repeated similar resume-job combinations to reduce AI API costs.',
  'Real-time interview simulation with voice input and AI feedback.',
  'Admin analytics dashboard to understand usage patterns and report quality.',
  'CI/CD pipeline with automated testing and zero-downtime deployments.',
  'Docker containerization for consistent deployment across environments.'],

  gallery: [],
  featured: true,
  order: 1
},
{
  id: 'career-platform',
  slug: 'career-platform',
  title: 'AI Career Recommendation Platform',
  tagline:
  'Adaptive career guidance platform that combines TF-IDF matching with Gemini AI to deliver personalized role recommendations based on skills and interests.',
  description:
  'A hybrid recommendation engine that uses adaptive questionnaires with branching logic, TF-IDF similarity scoring, rule-based filtering, and Gemini AI to match users with careers that fit their skills, interests, and goals.',
  category: ['AI', 'Full Stack', 'Backend'],
  status: 'completed',
  year: '2025',
  image: '/Job_Recommendation_System.png',
  stack: [
  { name: 'Flask', category: 'Backend' },
  { name: 'Python', category: 'Backend' },
  { name: 'JavaScript', category: 'Frontend' },
  { name: 'SQLite', category: 'Database' },
  { name: 'Gemini AI', category: 'AI' },
  { name: 'TF-IDF', category: 'AI' }],

  links: {
    github: 'https://github.com/DakshDaga/Job-Recommendation-System'
  },
  problem:
  'Career guidance is either too generic ("follow your passion") or too expensive (career coaches). Students and early professionals lack a tool that understands their specific combination of skills, interests, and goals, then provides structured, actionable guidance rather than a list of jobs.',
  research:
  'I explored recommendation system approaches: pure collaborative filtering requires large user datasets; content-based filtering on skills alone misses interest signals. A hybrid approach — TF-IDF for skill-role matching + rule-based filtering for hard constraints + AI for nuanced guidance — provided the most reliable results without requiring training data.',
  solution:
  'An adaptive questionnaire that uses branching logic to generate relevant follow-up questions based on previous answers. Responses feed into a TF-IDF + rule-based hybrid engine. Gemini AI then enriches recommendations with personalized guidance specific to each user\'s profile.',
  architecture: [
  {
    id: 'flask-backend',
    name: 'Flask Backend',
    description: 'Python backend handling questionnaire flow, recommendation engine, and AI integration.',
    why: 'Flask\'s simplicity and Python ecosystem make it ideal for ML-adjacent backends.',
    tradeoffs: 'Less structure than Django or FastAPI, but appropriate for this project scope.',
    color: '#000000'
  },
  {
    id: 'recommendation-engine',
    name: 'Hybrid Recommendation Engine',
    description: 'TF-IDF similarity scoring combined with rule-based filters for accurate career matching.',
    why: 'Pure AI recommendations hallucinate; pure keyword matching lacks nuance. Hybrid gives accuracy + flexibility.',
    tradeoffs: 'More complex to maintain than a single approach, but significantly more accurate.',
    color: '#FF6B35'
  },
  {
    id: 'sqlite',
    name: 'SQLite Database',
    description: 'Structured career domain datasets and user session storage.',
    why: 'SQLite requires no external database server — appropriate for the scale of this project.',
    tradeoffs: 'Not suitable for concurrent write-heavy production scale; acceptable for this use case.',
    color: '#003B57'
  },
  {
    id: 'gemini-guidance',
    name: 'Gemini AI Career Guidance',
    description: 'AI layer providing personalized narrative guidance on top of algorithmic recommendations.',
    why: 'Algorithms give you matches; AI gives you reasons and actionable next steps.',
    tradeoffs: 'API cost per request; mitigated by generating guidance only on final recommendations.',
    color: '#4285F4'
  }],

  engineeringDecisions: [
  {
    decision: 'Hybrid TF-IDF + Rule-Based + AI Architecture',
    reason: 'No single approach solves career matching well. Hybrid systems outperform pure approaches.',
    alternative: 'Pure AI recommendations',
    tradeoff: 'More complex implementation, but dramatically more reliable and explainable results.'
  },
  {
    decision: 'Adaptive Questionnaire with Branching Logic',
    reason: 'Linear questionnaires collect irrelevant data. Branching ensures every question adds signal value.',
    alternative: 'Static fixed-question survey',
    tradeoff: 'More complex session state management, but more relevant responses and better recommendations.'
  },
  {
    decision: 'SQLite over PostgreSQL',
    reason: 'No external database dependency simplifies setup and deployment for this project scale.',
    alternative: 'PostgreSQL',
    tradeoff: 'Limited concurrent writes, but this was never a bottleneck at project scale.'
  }],

  features: [
  {
    icon: 'GitBranch',
    title: 'Adaptive Questionnaire',
    description: 'Branching logic generates relevant follow-up questions based on previous answers, ensuring every question adds meaningful signal to the recommendation.'
  },
  {
    icon: 'Target',
    title: 'Hybrid Recommendation Engine',
    description: 'TF-IDF similarity scoring identifies skill-role matches while rule-based filters apply hard constraints. More accurate than pure AI or pure algorithmic approaches.'
  },
  {
    icon: 'Sparkles',
    title: 'AI Career Guidance',
    description: 'Gemini AI enriches recommendations with personalized narrative guidance — explaining why a role fits and what to do next.'
  },
  {
    icon: 'Search',
    title: 'Job Search & Career Explorer',
    description: 'Browse careers, filter by domain, and explore role requirements beyond the recommendation results.'
  },
  {
    icon: 'Shield',
    title: 'Secure Authentication & Admin Dashboard',
    description: 'User accounts with secure auth. Admin panel for managing the career database and monitoring recommendations.'
  }],

  challenges: [
  {
    title: 'TF-IDF on Small Domain Datasets',
    problem: 'TF-IDF similarity degrades when career domain datasets are small, producing poor matches for niche roles.',
    solution: 'Expanded and curated datasets across career domains and added rule-based post-filters to catch edge cases TF-IDF misses.',
    outcome: 'Significantly improved recommendation accuracy, especially for technical roles.',
    lesson: 'Data quality and curation matters as much as algorithm choice in recommendation systems.'
  },
  {
    title: 'Session State in Branching Logic',
    problem: 'Flask\'s stateless nature made maintaining questionnaire session state across branching paths complex.',
    solution: 'Stored questionnaire state in SQLite with session IDs, allowing resumption and back-navigation.',
    outcome: 'Smooth user experience through multi-step questionnaire flow without state loss.',
    lesson: 'Stateless backends need explicit session strategy for multi-step user flows.'
  }],

  results: [
  {
    metric: 'Recommendation Engine',
    value: 'Hybrid',
    context: 'TF-IDF + rule-based + AI — three layers of intelligence for accuracy.'
  },
  {
    metric: 'Career Domains',
    value: 'Multiple',
    context: 'Structured datasets across tech, business, design, and more.'
  },
  {
    metric: 'Features',
    value: 'Full',
    context: 'Auth, admin dashboard, job search, career explorer, and AI guidance all implemented.'
  }],

  lessonsLearned: [
  'Hybrid recommendation systems outperform single-approach systems for complex matching problems.',
  'Data quality matters more than algorithm sophistication — bad input data produces bad recommendations regardless of the model.',
  'Branching questionnaire logic requires explicit session state management in stateless backends.',
  'Separating the recommendation engine from the AI guidance layer makes both more testable and maintainable.'],

  futureScope: [
  'User feedback loop to improve recommendations over time based on career outcomes.',
  'Collaborative filtering component once sufficient user data is available.',
  'Real-time job market integration to align recommendations with actual hiring trends.',
  'Mobile-first redesign for accessibility on smaller screens.'],

  gallery: [],
  featured: true,
  order: 2
},
{
  id: 'student-dashboard',
  slug: 'student-dashboard',
  title: 'Student Analytics & Finance Dashboard',
  tagline:
  'Interactive dashboard that unifies academic performance and personal finance tracking with real-time Plotly visualizations.',
  description:
  'A Streamlit-based dashboard built to solve a real personal problem: no unified place to monitor grades and expenses together. Uses Plotly for interactive data visualization and provides analytics views for better academic and financial decision-making.',
  category: ['Data Science', 'Full Stack', 'Frontend'],
  status: 'completed',
  year: '2024',
  image: '/Trackmate.png',
  stack: [
  { name: 'Python', category: 'Backend' },
  { name: 'Streamlit', category: 'Frontend' },
  { name: 'Plotly', category: 'Frontend' }],

  links: {
    live: 'https://trackmate-student-companion.streamlit.app/',
    github: 'https://github.com/DakshDaga/TrackMate-Student-Companion'
  },
  problem:
  'Students track grades and expenses in separate places — or not at all. Without seeing both together, it\'s impossible to understand trade-offs: does a part-time job affect academic performance? Does exam season affect spending? This dashboard was built to answer those questions.',
  research:
  'I explored Streamlit for rapid Python-native dashboards versus building a full React frontend. For a data-heavy application with primarily Python data processing, Streamlit offered the fastest path to a polished interactive product without duplicating logic across frontend and backend.',
  solution:
  'A Python + Streamlit application with Plotly visualizations that displays grade trends, spending behavior, and their relationships in one unified interface. Real-time analytics views help students make better academic and financial decisions.',
  architecture: [
  {
    id: 'streamlit',
    name: 'Streamlit',
    description: 'Python-native web framework that renders interactive UI from pure Python code.',
    why: 'Eliminates the need for a separate frontend when the entire data pipeline is in Python.',
    tradeoffs: 'Less UI flexibility than React, but dramatically faster development for data-heavy applications.',
    color: '#FF4B4B'
  },
  {
    id: 'plotly',
    name: 'Plotly',
    description: 'Interactive charting library for grade trends, spending breakdowns, and comparative analytics.',
    why: 'Plotly charts are interactive by default — hover, zoom, filter — without additional code.',
    tradeoffs: 'Heavier than static chart libraries like Matplotlib, but the interactivity is worth it.',
    color: '#3D4E8A'
  }],

  engineeringDecisions: [
  {
    decision: 'Streamlit over React + Flask',
    reason: 'For a data visualization dashboard with a Python data pipeline, Streamlit eliminates the client-server split.',
    alternative: 'React frontend + Flask API',
    tradeoff: 'Less UI customization, but 10x faster development and no API design overhead for this use case.'
  },
  {
    decision: 'Plotly over Matplotlib',
    reason: 'Interactive visualizations let users explore their data — zoom, hover, filter — without additional code.',
    alternative: 'Matplotlib / Seaborn for static charts',
    tradeoff: 'Larger bundle size, but student engagement with interactive charts is significantly higher.'
  }],

  features: [
  {
    icon: 'TrendingUp',
    title: 'Academic Performance Tracking',
    description: 'Visualize grade trends across subjects and semesters with interactive Plotly charts.'
  },
  {
    icon: 'DollarSign',
    title: 'Personal Finance Analytics',
    description: 'Track and categorize expenses over time. Identify spending patterns and budget against targets.'
  },
  {
    icon: 'BarChart2',
    title: 'Unified Analytics View',
    description: 'See grades and finances together to understand how they interact — exam seasons, part-time work effects, and more.'
  },
  {
    icon: 'Layout',
    title: 'Intuitive Interface',
    description: 'Clean, student-focused UI designed for daily use, not just occasional reporting.'
  }],

  challenges: [
  {
    title: 'Real-Time Data Updates in Streamlit',
    problem: 'Streamlit reruns the entire script on every interaction, causing performance issues with large datasets.',
    solution: 'Used @st.cache_data decorators to cache expensive data processing operations and only recompute when inputs change.',
    outcome: 'Smooth, responsive interactions even with growing datasets.',
    lesson: 'Understanding the execution model of your framework is critical before optimizing performance.'
  }],

  results: [
  {
    metric: 'Visualization',
    value: 'Interactive',
    context: 'Plotly charts with hover, zoom, and filter capabilities.'
  },
  {
    metric: 'Analytics Views',
    value: 'Unified',
    context: 'Academic and financial data in a single dashboard.'
  },
  {
    metric: 'Development Speed',
    value: 'Rapid',
    context: 'Python-native stack eliminated client-server complexity for this use case.'
  }],

  lessonsLearned: [
  'Choosing the right tool for the problem is more valuable than using the most powerful tool. Streamlit was the right choice here.',
  'Understanding your framework\'s execution model early prevents performance surprises later (Streamlit re-runs on every interaction).',
  'Solving a problem you personally experience produces better product decisions than building for a hypothetical user.'],

  futureScope: [
  'Backend API to support multiple users and cloud-synced data.',
  'Notification system for grade alerts and budget thresholds.',
  'AI-powered insights: "Your grades drop 0.5 points when monthly expenses exceed ₹5,000" pattern detection.',
  'Mobile-responsive redesign or React Native companion app.'],

  gallery: [],
  featured: true,
  order: 3
}];


export default projects;