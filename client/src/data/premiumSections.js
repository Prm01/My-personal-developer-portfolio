export const STATS = [
  {
    id: 's1',
    numericValue: 500,
    suffix: '+',
    label: 'DSA Problems Solved',
    sub: 'CodeChef · Codeforces · GeeksforGeeks'
  },
  {
    id: 's2',
    numericValue: 3,
    suffix: ' PRs',
    label: 'Merged in Open Source',
    sub: 'Learning Unlimited & Neutralinojs'
  },
  {
    id: 's3',
    numericValue: 4,
    suffix: '',
    label: 'Shipped Projects',
    sub: 'Recura, Rahat, BhoomiAI & more'
  },
  {
    id: 's4',
    numericValue: 70,
    suffix: '%',
    label: 'Calls Served From Cache',
    sub: 'Recura benchmark, 0 wrong answers'
  }
];

export const PROJECTS = [
  {
    id: 'recura',
    title: 'Recura: Open-Source LLM Gateway',
    tagline: 'Semantic caching, request coalescing and provider fallback in one Go binary',
    problem: 'Apps that call LLMs pay again and again for questions that mean the same thing, wait seconds per reply, and go down when one provider has an outage.',
    categories: ['AI', 'Backend'],
    outcomes: [
      'Built an OpenAI-compatible gateway in Go with a semantic cache: on a 2,000-request labelled benchmark, 70.5% of requests were served from cache with 0 wrong answers.',
      'Picked the 0.85 similarity threshold with a threshold sweep: at 0.50 the cache hit more often but gave 1 in 8 users a wrong answer.',
      'Added request coalescing (200 concurrent requests on an empty cache: model calls cut from 268 to 134), circuit-breaker fallback across OpenAI, Claude and Gemini, and Redis token-bucket rate limits.',
      'Released under MIT with CI (race-detector tests on real Redis), Docker images and docs; partitioned the cache per tenant and skip it for OTPs, card numbers and UPI IDs.'
    ],
    techStack: [
      'Go',
      'Redis',
      'Embeddings',
      'OpenAI-compatible API',
      'Prometheus',
      'Grafana',
      'Docker',
      'GitHub Actions',
      'MIT License'
    ],
    image: '/projects/recura.svg',
    liveLabel: 'Releases',
    live: 'https://github.com/Prm01/recura/releases/latest',
    github: 'https://github.com/Prm01/recura',
    featured: true
  },
  {
    id: 'rahat',
    title: 'Rahat: Urban Flood & Heat Early Warning',
    tagline: 'Heat and flood early warning system for Delhi\'s 290 municipal wards',
    problem: 'Urban flood and extreme heat events endanger vulnerable populations across Delhi\'s 290 municipal wards without timely localized warnings.',
    categories: ['Full Stack', 'AI', 'Backend'],
    outcomes: [
      'Built real-time heat and flood early warning pipeline covering Delhi\'s 290 wards using FastAPI and PostgreSQL.',
      'Orchestrated cloud architecture with AWS Bedrock, Rekognition, S3, RDS, CloudFront, MCP server protocols, and Web Push notifications.',
      'Covered the alert pipeline with 35 end-to-end integration tests.'
    ],
    techStack: [
      'FastAPI',
      'PostgreSQL',
      'AWS Bedrock',
      'AWS Rekognition',
      'AWS S3',
      'AWS RDS',
      'CloudFront',
      'MCP',
      'Web Push',
      '35 e2e tests'
    ],
    image: '/projects/rahat.svg',
    live: 'https://d17rx6mkixl5iz.cloudfront.net/',
    github: 'https://github.com/Prm01/Rahat',
    featured: true
  },
  {
    id: 'bhoomi',
    title: 'BhoomiAI: Land Record Digitization',
    tagline: 'Land record digitization and agentic validation platform',
    problem: 'Manual land record digitization is slow, error-prone, and susceptible to title fraud and archival misinterpretation.',
    categories: ['AI', 'Full Stack'],
    outcomes: [
      'Automated archival document digitization utilizing TrOCR models paired with LangChain agentic verification pipelines.',
      'Achieved 92% field extraction accuracy across complex, degraded vernacular land record documents.',
      'Slashed document processing turnaround time from 15 minutes to under 1 minute per record (>93% latency reduction).'
    ],
    techStack: [
      'TrOCR',
      'LangChain',
      'Agentic AI',
      'Python',
      'FastAPI',
      'React',
      'Computer Vision'
    ],
    image: '/projects/bhoomi.svg',
    live: 'https://smart-land-digitization.vercel.app/',
    github: 'https://github.com/Prm01',
    featured: true
  },
  {
    id: 'doctor',
    title: 'Doctor Appointment System',
    tagline: 'Full-stack healthcare booking platform with role dashboards',
    problem: 'Healthcare scheduling bottlenecks and inaccessible interfaces limit timely patient care and doctor availability management.',
    categories: ['Full Stack', 'Backend'],
    outcomes: [
      'Built a full-stack MERN booking platform featuring 3 role-based dashboards (Patient, Doctor, Admin) with JWT security.',
      'Raised the Lighthouse accessibility score from 79 to 100 with WCAG compliant UI patterns.',
      'Implemented secure REST APIs, payment workflows, and automated cloud deployment on Render with CI/CD.'
    ],
    techStack: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT',
      'Tailwind CSS',
      'Render'
    ],
    image: '/projects/doctor.png',
    live: 'https://full-stack-project-1-vau7.onrender.com/',
    github: 'https://github.com/Prm01',
    featured: true
  }
];

export const TIMELINE_DATA = [
  {
    id: 'polluxa',
    type: 'Experience',
    role: 'Software Engineer Intern',
    org: 'Polluxa',
    period: 'May 2026 – Jul 2026',
    location: 'Remote',
    summary: 'Chrome extension development, Playwright test automation, and Apollo.io API lead workflows.',
    bullets: [
      'Built a Chrome extension (JavaScript, service worker) that captures a LinkedIn profile and writes the lead to the Polluxa CRM via REST API in one click, with token handling, retry logic and duplicate detection.',
      'Developed Python and JavaScript Playwright scripts that retrieve verified emails from Apollo.io, completing a LinkedIn-to-email workflow with no manual step.',
      'Wrote an end-to-end Playwright regression suite that replaced manual pre-release checks and produced a PDF report per run.',
      'Built an email deliverability checker that ran tests against seed inboxes across Gmail, Outlook, MS365, Yahoo and Zoho and generated per-run reports.',
      'Improved reliability with retry and fallback selectors and duplicate checks; used Git for version control throughout.'
    ],
    tags: ['Python', 'JavaScript', 'Node.js', 'Playwright', 'REST APIs', 'Chrome Extension', 'Git']
  },
  {
    id: 'rgipt',
    type: 'Education',
    role: 'B.Tech in Mathematics & Computing',
    org: 'Rajiv Gandhi Institute of Petroleum Technology (RGIPT)',
    period: '2023 – 2027',
    location: 'Jais, Amethi, UP',
    summary: 'Coursework across mathematics, algorithms, systems programming and machine learning.',
    bullets: [
      'Awarded RGIPT Merit-cum-Means Scholarship for outstanding academic achievement in Mathematics & Computing.',
      'Deep academic grounding in discrete algorithms, linear algebra, numerical methods, systems programming, and modern machine learning.',
      'Served as Design Executive at Google Developer Student Clubs (GDSC RGIPT); organized student technical events and peer labs.'
    ],
    tags: ['Mathematics', 'Computing', 'Algorithms', 'Distributed Systems', 'Data Structures', 'RGIPT']
  }
];

export const EXPERIENCE_DATA = TIMELINE_DATA.filter((item) => item.type === 'Experience');

export const SKILL_GROUPS = [
  {
    id: 'frontend',
    category: 'Frontend',
    iconName: 'Layout',
    skills: ['React.js', 'Vite', 'Tailwind CSS', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Responsive Design']
  },
  {
    id: 'backend',
    category: 'Backend',
    iconName: 'Server',
    skills: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'PostgreSQL', 'MongoDB', 'JWT Auth']
  },
  {
    id: 'cloud',
    category: 'Cloud & DevOps',
    iconName: 'Cloud',
    skills: ['AWS Bedrock', 'AWS Rekognition', 'AWS S3', 'AWS RDS', 'CloudFront', 'Docker', 'Git & GitHub', 'GitHub Actions', 'CI/CD', 'Render', 'Vercel']
  },
  {
    id: 'ai',
    category: 'AI-ML',
    iconName: 'Cpu',
    skills: ['TrOCR', 'LangChain', 'Model Context Protocol (MCP)', 'Python', 'Computer Vision', 'Hugging Face', 'Gemini API', 'scikit-learn']
  },
  {
    id: 'languages',
    category: 'Languages',
    iconName: 'Code2',
    skills: ['C++', 'Python', 'JavaScript', 'SQL', 'HTML / CSS']
  }
];

export const OPEN_SOURCE_DATA = {
  headline: 'contributed to two organizations, Learning Unlimited and Neutralinojs',
  statement: 'Merged pull requests in Learning Unlimited (Django) and Neutralinojs, plus my own open-source project, Recura.',
  contributions: [
    {
      id: 'esp-website',
      name: 'ESP-Website (Learning Unlimited)',
      type: 'Educational Logistics Platform',
      repoUrl: 'https://github.com/learning-unlimited/ESP-Website',
      prUrl: 'https://github.com/search?q=org%3Alearning-unlimited+author%3APrm01&type=pullrequests',
      tech: ['Python', 'Django', 'PostgreSQL', 'Docker'],
      pullRequests: [
        {
          number: '4968',
          title: 'Fixed indefinite hangs in custom form schema operations by adding PostgreSQL lock timeouts with graceful error handling.',
          status: 'Merged',
          url: 'https://github.com/learning-unlimited/ESP-Website/pull/4968'
        },
        {
          number: '5052',
          title: 'Replaced redundant count() + get() queries with a single .first() query in context processors.',
          status: 'Merged',
          url: 'https://github.com/learning-unlimited/ESP-Website/pull/5052'
        },
        {
          number: '5691',
          title: 'Query builder feature to wrap an existing query with an AND/OR condition.',
          status: 'Open',
          note: 'under review',
          url: 'https://github.com/learning-unlimited/ESP-Website/pull/5691'
        }
      ]
    },
    {
      id: 'neutralinojs',
      name: 'Neutralinojs CLI',
      type: 'Desktop Application Framework',
      repoUrl: 'https://github.com/neutralinojs/neutralinojs-cli',
      prUrl: 'https://github.com/search?q=org%3Aneutralinojs+author%3APrm01&type=pullrequests',
      tech: ['JavaScript'],
      pullRequests: [
        {
          number: '376',
          title: 'Improved the installation instructions in the README.',
          status: 'Merged',
          url: 'https://github.com/neutralinojs/neutralinojs-cli/pull/376'
        }
      ]
    }
  ],
  highlightNote: {
    badge: 'Open Source Contributor',
    title: 'Contributor and maintainer',
    text: 'In Learning Unlimited I fixed PostgreSQL lock hangs and removed redundant queries; in Neutralinojs I improved the CLI install docs. I also maintain Recura, where I review issues and pull requests from other developers.'
  }
};

export const CODING_PROFILES = [
  {
    id: 'codechef',
    platform: 'CodeChef',
    handle: 'pramod_yadav',
    url: 'https://www.codechef.com/users/pramod_yadav',
    description: 'Active competitive programmer solving algorithmic challenges in division contests.',
    accent: '#64748b'
  },
  {
    id: 'codeforces',
    platform: 'Codeforces',
    handle: 'Prm01',
    url: 'https://codeforces.com/profile/Prm01',
    description: 'Regular participant in rated rounds focusing on graph theory, trees, and dynamic programming.',
    accent: '#047857'
  },
  {
    id: 'geeksforgeeks',
    platform: 'GeeksforGeeks',
    handle: 'pramodyadav2948',
    url: 'https://www.geeksforgeeks.org/user/pramodyadav2948/',
    description: 'Extensive problem solving in data structures, algorithms, and core computing fundamentals.',
    accent: '#16a34a'
  }
];

export const ACHIEVEMENTS_DATA = [
  {
    id: 'jee',
    title: 'JEE Main & Advanced Qualified',
    description: 'Qualified JEE Main and JEE Advanced, India\'s national engineering entrance exams.',
    badge: 'National Rank'
  },
  {
    id: 'scholarship',
    title: 'RGIPT Merit-cum-Means Scholarship',
    description: 'Awarded to top academic performers in B.Tech Mathematics & Computing at Rajiv Gandhi Institute of Petroleum Technology.',
    badge: 'Academic Merit'
  },
  {
    id: 'gdsc',
    title: 'Design Executive at GDSC RGIPT',
    description: 'Led design for GDSC RGIPT events and helped run peer learning sessions for students.',
    badge: 'Leadership'
  }
];
