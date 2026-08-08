export const profile = {
  name: 'Sumaiya Mahmud',
  title: 'Computer Science @ Georgia Tech',
  location: 'Atlanta, GA',
  email: 'sumaiya.yana@gmail.com',
  linkedin: 'https://linkedin.com/in/sumaiyamahmud',
  github: 'https://github.com/missberry04',
  blurb:
    "CS student at Georgia Tech building full-stack apps and automation pipelines, currently interested in AI tooling and developer infrastructure.",
}

export const education = {
  school: 'Georgia Institute of Technology',
  location: 'Atlanta, GA',
  degree: 'B.S. in Computer Science',
  gpa: '3.41 / 4.00',
  timeframe: 'Expected May 2028',
  coursework: [
    'Data Structures and Algorithms',
    'Object-Oriented Programming',
    'Computer Organization',
    'Human-Centered Cybersecurity',
  ],
}

export type ExperienceItem = {
  role: string
  org: string
  location: string
  timeframe: string
  bullets: string[]
}

export const experience: ExperienceItem[] = [
  {
    role: 'Software Engineering & AI Research Intern',
    org: 'Bizzed Labs Inc.',
    location: 'Remote',
    timeframe: 'May 2026 – Aug 2026',
    bullets: [
      'Rebuilt and redeployed the company marketing site (bizzed.ai) from scratch after the prior vendor lost source access, using Astro, Tailwind CSS, and Vercel.',
      'Built a multi-section application form and serverless API endpoint that routes submissions to an n8n automation webhook in a custom JSON payload format.',
      'Resolved a production build failure by upgrading the project from Astro 4 to Astro 6 and updating the Vercel adapter to a supported serverless runtime.',
      'Evaluated AI models, APIs, and third-party tools alongside engineers and designers to inform automation and product roadmap decisions.',
    ],
  },
  {
    role: 'Freelance Software Developer',
    org: 'Ummah1',
    location: 'Remote',
    timeframe: 'May 2026',
    bullets: [
      'Authored technical documentation and system design specs for a Connector Platform routing startups to investors, mentors, and partners through a multi-step matching and compatibility-scoring process.',
      'Documented database schema and data models for the matching engine to support platform scalability.',
      'Contributed to feature planning by translating product requirements into structured technical specifications.',
    ],
  },
]

export type Project = {
  name: string
  timeframe: string
  stack: string[]
  bullets: string[]
  links: { label: string; href: string }[]
  note?: string
}

export const projects: Project[] = [
  {
    name: 'GeoGuesser Legends',
    timeframe: 'Aug 2025 – Dec 2025',
    stack: ['Python', 'Django', 'HTML', 'CSS', 'PostgreSQL'],
    bullets: [
      'Built a full-stack location-guessing web application using Python, Django, HTML, CSS, and PostgreSQL.',
      'Implemented backend game logic, user sessions, scoring workflows, and server-side input validation.',
      'Developed responsive interfaces using Django templates and custom CSS.',
      'Managed application data with the Django ORM and collaborated through Git, GitHub, and peer code reviews.',
    ],
    links: [
      { label: 'Live demo', href: 'https://geoguesser-legends.onrender.com/' },
      { label: 'GitHub', href: 'https://github.com/missberry04/GeoGuesserLegends' },
    ],
  },
  {
    name: 'Internet Outage Detection & Analysis (IODA)',
    timeframe: 'Jan 2026 – May 2026',
    stack: ['Python', 'Streamlit', 'Docker', 'Google Sheets API', 'Notion API'],
    bullets: [
      "Engineered a modular Python pipeline polling Georgia Tech's IODA API every 60 minutes to ingest, match, consolidate, and deduplicate live internet outage data.",
      'Diagnosed and fixed a Streamlit dashboard bug causing outage scores to sort alphabetically instead of numerically.',
      'Containerized the monitor and dashboard as separate Docker services sharing a persistent volume, enabling one-command deployment for the team.',
      'Configured automated Google Sheets sync via a Google Cloud service account for real-time dataset publishing.',
    ],
    links: [{ label: "Georgia Tech's IODA platform", href: 'https://ioda.inetintel.cc.gatech.edu/' }],
    note: 'Built on top of the IODA platform (link is to the underlying Georgia Tech project, not this repo).',
  },
  {
    name: 'PathwayCS',
    timeframe: '',
    stack: ['React', 'TypeScript', 'Vercel'],
    bullets: [
      'A roadmap generator for breaking into tech: pick a field (software engineering, cybersecurity, data science, AI/ML, cloud/DevOps, data engineering) and get a phased, resource-linked plan with real course and prep links, current job-market stats, and interview prep.',
      'A short quiz can recommend a pathway based on degree, experience, and available time. No account needed; progress is tracked in the browser by default.',
    ],
    links: [
      { label: 'Live demo', href: 'https://cs-pathway-finder.vercel.app/' },
      { label: 'GitHub', href: 'https://github.com/missberry04/cs-pathway-finder' },
    ],
  },
  {
    name: 'Weekly Meal Plan',
    timeframe: '',
    stack: ['JavaScript', 'Vercel'],
    bullets: [
      'An AI-generated weekly meal planner. Set a budget, calorie goal, dietary restrictions, and medical conditions (all optional), and it generates a day-by-day plan with full recipes.',
    ],
    links: [
      { label: 'Live demo', href: 'https://meal-planner-for-life.vercel.app/' },
      { label: 'GitHub', href: 'https://github.com/missberry04/meal-planner' },
    ],
  },
]

export const skills = {
  Languages: ['Python', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'HTML/CSS'],
  'Frameworks & Libraries': ['React', 'Django', 'Node.js', 'Tailwind CSS'],
  Databases: ['PostgreSQL', 'MySQL'],
  'Tools & Technologies': ['Git', 'GitHub', 'Docker', 'REST APIs', 'Vercel'],
}
