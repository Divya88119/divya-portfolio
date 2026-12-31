// Edit this file to update your portfolio. No need to touch the components.
export const profile = {
  name: 'Divya Raman',
  role: '.NET Full Stack Developer & Data Analyst',
  availability: 'Open to .NET Developer (5 Yrs Exp.) & Data Analyst (Fresher)',
  intro: '5 years of experience building and supporting web applications with C#, ASP.NET Core, ReactJS and SQL Server, plus a completed Masters in Data Analytics certification preparing me for Data Analyst fresher roles using Python, SQL, Power BI and Excel.',
  email: 'divyavsriya@gmail.com',
  phones: ['9087170650', '8825477153'],
  linkedin: 'https://linkedin.com/in/divya-raman-sde',
  github: 'https://github.com/divya88119',
}

export const targetRoles = [
  {
    id: 'dotnet',
    title: '.NET Full Stack Developer',
    badge: '5 Years Experience',
    tone: 'experience',
    summary: 'Hands-on experience developing, maintaining, and supporting enterprise web applications, REST APIs, SQL Server databases, and ReactJS frontends, plus AI document workflows.',
    skills: ['C#', 'ASP.NET Core', 'Entity Framework', 'ReactJS', 'SQL Server', 'JWT', 'BCrypt', 'Role-based access'],
    filter: '.NET',
    cta: 'View .NET projects',
  },
  {
    id: 'data',
    title: 'Data Analyst',
    badge: 'Fresher · Certified',
    tone: 'fresher',
    summary: 'Completed Masters in Data Analytics (Career Ladder, Aug–Dec 2026). Eligible for entry-level Data Analyst roles with practical projects in data cleaning, ETL, SQL analytics, and dashboards.',
    skills: ['Python', 'MySQL', 'Power BI', 'Excel', 'R Programming'],
    filter: 'Data',
    cta: 'View Data projects',
  },
]

export const skills = {
  Backend: ['C#', '.NET Core', 'ASP.NET Core Web API', 'ASP.NET MVC', 'Entity Framework', 'REST APIs', 'Python'],
  Frontend: ['ReactJS', 'HTML5', 'CSS'],
  Database: ['SQL Server', 'Database design', 'Query optimization', 'Data integration'],
  'Security and tools': ['JWT', 'BCrypt', 'Role-based access', 'Visual Studio', 'VS Code', 'Git', 'GitHub', 'Postman'],
}

export const projects = [
  { title: 'AI Document Intelligence Platform', tags: ['.NET'],
    summary: 'Secure ingestion, extraction and analytics for documents in multiple formats.',
    points: ['Async pipelines for classification, key-value extraction and summaries using Gemini and OpenAI', 'RAG chat with source citations and conversation history', 'JWT, BCrypt and role-based access control'],
    stack: ['ASP.NET Core 8', 'EF Core', 'SQL Server', 'ReactJS'] },
  { title: 'Candidate Profile Management', tags: ['.NET'],
    summary: 'Full-stack app that supports recruitment workflows.',
    points: ['REST APIs and Entity Framework models', 'React components to capture and manage candidate details'],
    stack: ['C#', '.NET', 'ReactJS', 'SQL Server'] },
  { title: 'DataForge', tags: ['Python', 'Data'],
    summary: 'Data cleaning and analytics for CSV, Excel, JSON, PDF, Word and image files.',
    points: ['Detects missing values, duplicates and outliers', 'Approval-based transformations with audit logs', 'Dashboards with quality scores and Power BI export'],
    stack: [ 'ReactJS', 'Pandas', 'SQLite'] },
  { title: 'Marketing Campaign Analysis', tags: ['Python', 'Data'],
    summary: 'Preprocessing pipeline and multi-page campaign dashboard.',
    points: ['Star-like SQLite schema with ETL scripts and window functions', 'Read-only SQL explorer with keyword allow list'],
    stack: ['Python', 'SQL', 'Streamlit', 'ECharts'] },
]

export const experience = [
  { role: 'Full Stack Developer Program', org: 'AJR Institute (training)', when: 'Feb 2024 – Aug 2024', text: 'Intensive training in .NET Core APIs, Entity Framework and SQL Server.' },
  { role: 'Software Engineer', org: 'Trigent Software Solutions (Accenture Solutions)', when: 'Jul 2021 – May 2022', text: 'Maintained enterprise .NET applications, optimized SQL Server queries and resolved critical issues.' },
  { role: 'Online Instructor', org: 'Fazo Software Solutions', when: 'Jun 2020 – Dec 2020', text: 'Taught C# and .NET with hands-on exercises, code reviews and mentoring.' },
  { role: 'Technical Support Engineer', org: 'Lacara Intercorp', when: 'Sep 2018 – Jun 2019', text: 'Diagnosed application and environment issues and documented fixes.' },
  { role: 'Software Engineer', org: 'Vertace Consultant', when: 'May 2016 – Aug 2018', text: 'Built .NET and SQL Server solutions, tuned performance, tested, deployed and supported releases.' },
  { role: 'Associate', org: 'Data Tracks Technology', when: 'Feb 2014 – Oct 2014', text: '' },
  { role: 'Associate Project', org: 'Wuephoria', when: 'May 2013 – Jan 2014', text: '' },
]

export const education = [
  { degree: 'Master of Computer Applications', school: 'Mepco, Anna University', when: '2010 – 2013', score: '77%' },
  { degree: 'B.Sc. Computer Science', school: 'SFR, Madurai Kamaraj University', when: '2007 – 2010', score: '85%' },
]

export const certifications = [
  {
    title: 'Masters in Data Analytics',
    issuer: 'Career Ladder',
    location: 'Coimbatore (Sundarapuram Branch)',
    duration: 'Aug 2026 – Dec 2026',
    issued: '29 Dec 2026',
    topics: ['Python', 'MySQL', 'Power BI', 'Excel', 'R Programming', 'Cloud Computing', 'Service Models'],
    preview: './certificates/data-analytics-career-ladder.jpg',
    file: './certificates/data-analytics-career-ladder.pdf',
    fileLabel: 'Open PDF',
  },
  {
    title: '.NET Full Stack Developer',
    issuer: 'AJR Institute',
    location: 'Chennai',
    duration: '01 Mar 2024 – 05 Aug 2024',
    issued: '05 Aug 2024',
    credentialId: 'FS10007',
    topics: ['C#', '.NET Core', 'ASP.NET Core', 'Entity Framework', 'SQL Server', 'ReactJS'],
    preview: './certificates/dotnet-fullstack-ajr.jpg',
    file: './certificates/dotnet-fullstack-ajr.jpg',
    fileLabel: 'Open Image',
  },
]
