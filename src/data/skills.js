const skills = [
{
  id: 'languages',
  name: 'Languages',
  icon: 'Braces',
  description: 'The foundation of everything I build.',
  skills: [
  {
    name: 'JavaScript',
    description: 'Primary language for full-stack development. Used across React, Node.js, and browser APIs.',
    usedIn: ['Resume Analyzer', 'Career Platform', 'Student Dashboard']
  },
  {
    name: 'Python',
    description: 'Used for data-driven backends, ML workflows, and rapid prototyping.',
    usedIn: ['Career Platform (Flask)', 'Student Dashboard (Streamlit)']
  },
  {
    name: 'SQL',
    description: 'Relational database queries, schema design, and data manipulation.',
    usedIn: ['Career Platform (SQLite)', 'PostgreSQL projects']
  },
  {
    name: 'C++',
    description: 'Data structures, algorithms, and competitive programming.',
    usedIn: ['LeetCode', 'DSA practice']
  }]

},
{
  id: 'frontend',
  name: 'Frontend',
  icon: 'Monitor',
  description: 'I build interfaces that feel like products, not pages.',
  skills: [
  {
    name: 'React.js',
    description: 'I use React to build reusable component-driven interfaces that remain maintainable as applications grow.',
    usedIn: ['Resume Analyzer', 'This portfolio']
  },
  {
    name: 'Vite',
    description: 'Fast build tooling for modern React applications.',
    usedIn: ['Resume Analyzer', 'This portfolio']
  },
  {
    name: 'Tailwind CSS',
    description: 'Utility-first CSS for rapid, consistent UI development without the overhead of custom CSS.',
    usedIn: ['Resume Analyzer', 'This portfolio']
  },
  {
    name: 'HTML5 / CSS3',
    description: 'Semantic markup and modern CSS for accessible, well-structured interfaces.',
    usedIn: ['All projects']
  },
  {
    name: 'SCSS',
    description: 'Advanced CSS with variables, nesting, and mixins for complex design systems.',
    usedIn: ['Design-heavy projects']
  }]

},
{
  id: 'backend',
  name: 'Backend',
  icon: 'Server',
  description: 'Scalable APIs and server-side logic that power real products.',
  skills: [
  {
    name: 'Node.js',
    description: 'JavaScript runtime for building fast, scalable server-side applications and REST APIs.',
    usedIn: ['Resume Analyzer']
  },
  {
    name: 'Express.js',
    description: 'Minimal web framework for Node.js. Used to structure REST APIs with clean routing and middleware.',
    usedIn: ['Resume Analyzer']
  },
  {
    name: 'Flask',
    description: 'Python micro-framework. Chosen for its simplicity when building AI-integrated Python backends.',
    usedIn: ['Career Recommendation Platform']
  },
  {
    name: 'REST APIs',
    description: 'Designed and consumed RESTful APIs across multiple projects. Familiar with authentication, validation, and error handling.',
    usedIn: ['All backend projects']
  }]

},
{
  id: 'ai',
  name: 'AI & LLMs',
  icon: 'Sparkles',
  description: 'Integrating AI meaningfully — not as a feature, but as core product logic.',
  skills: [
  {
    name: 'Gemini AI',
    description: 'Used Google\'s Gemini API for structured output generation, prompt engineering, and AI-driven analysis pipelines.',
    usedIn: ['Resume Analyzer', 'Career Platform']
  },
  {
    name: 'Prompt Engineering',
    description: 'Designed prompts that produce reliable, structured JSON output. Used schema-based prompting with Zod validation.',
    usedIn: ['Resume Analyzer', 'Career Platform']
  },
  {
    name: 'LLM Integration',
    description: 'Experience integrating Gemini, Claude, and ChatGPT APIs into production workflows with fallback handling.',
    usedIn: ['Resume Analyzer', 'Career Platform']
  }]

},
{
  id: 'databases',
  name: 'Databases',
  icon: 'Database',
  description: 'Choosing the right database for the right problem.',
  skills: [
  {
    name: 'MongoDB',
    description: 'Document-based NoSQL database. Chosen for flexible schema design in AI-driven applications where output structure evolves.',
    usedIn: ['Resume Analyzer']
  },
  {
    name: 'PostgreSQL',
    description: 'Relational database for structured, transactional data. Familiar with joins, indexes, and migrations.',
    usedIn: ['Relational projects']
  },
  {
    name: 'SQLite',
    description: 'Lightweight embedded database used in the Career Platform for rapid development without external dependencies.',
    usedIn: ['Career Recommendation Platform']
  },
  {
    name: 'MySQL',
    description: 'Standard relational database for web applications.',
    usedIn: ['Academic projects']
  }]

},
{
  id: 'tools',
  name: 'Tools & Platforms',
  icon: 'Wrench',
  description: 'The engineering workflow behind every product.',
  skills: [
  {
    name: 'Git & GitHub',
    description: 'Version control with meaningful commits, feature branches, and professional repository documentation.',
    usedIn: ['All projects']
  },
  {
    name: 'JWT',
    description: 'Stateless authentication implemented in multiple backends. Chosen for scalability over session-based auth.',
    usedIn: ['Resume Analyzer', 'Career Platform']
  },
  {
    name: 'Puppeteer',
    description: 'Headless Chrome automation used to convert AI-generated HTML resumes into downloadable PDFs.',
    usedIn: ['Resume Analyzer']
  },
  {
    name: 'Postman',
    description: 'API testing and documentation during backend development.',
    usedIn: ['All API projects']
  },
  {
    name: 'VS Code',
    description: 'Primary development environment with custom workspace configuration.',
    usedIn: ['All projects']
  }]

}];


export default skills;