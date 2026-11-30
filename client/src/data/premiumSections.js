export const STATS = [
  {
    id: 's1',
    numericValue: 500,
    suffix: '+',
    label: 'DSA Problems Solved',
    sub: 'Data structures and algorithms'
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
    tagline: 'Heat and flood early warning for Delhi\'s 290 wards, built for Hackathon 2026',
    problem: 'Urban flood and extreme heat events endanger vulnerable populations across Delhi\'s 290 municipal wards without timely localized warnings.',
    categories: ['Full Stack', 'AI', 'Backend'],
    outcomes: [
      'Turns live weather, satellite land cover, terrain and citizen reports into warnings for each of Delhi\'s 290 wards, refreshed every 15 minutes.',
      'Checks forecasts against IMD thresholds and NDMA\'s official feed; 3+ waterlogging reports within 400 m in 2 hours raise an alert.',
      'Officer console with AI-drafted alerts in English and Hindi (Amazon Bedrock), photo checks with Rekognition, an MCP server and Web Push alerts that reach a closed app.',
      'Deployed on AWS (Elastic Beanstalk, RDS, S3, CloudFront) with 35 end-to-end tests.'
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
      'Reads scanned land records with TrOCR, then a LangChain verifier agent cross-checks the extracted fields before saving.',
      '92% field extraction accuracy on degraded vernacular records.',
      'Cut processing time from about 15 minutes to under 1 minute per record.'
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
    github: null,
    featured: true
  },
  {
    id: 'doctor',
    title: 'QuicMed: Doctor Appointment System',
    tagline: 'Booking platform with patient, doctor and admin apps',
    problem: 'Patients need to find the right doctor and book a time that is really free, even when many people book at once.',
    categories: ['Full Stack', 'Backend'],
    outcomes: [
      'Race-free booking: one atomic MongoDB update plus a unique index, so two patients can never get the same slot. A test fires 50 simultaneous bookings at one slot and checks that exactly one succeeds.',
      'Live slot availability over Server-Sent Events, and a symptom checker that flags emergencies before suggesting a specialist (Gemini, with a rule-based fallback).',
      'Found and fixed a cancel endpoint that let any user cancel anyone\'s appointment and a broken admin auth header; added token expiry, login rate limits and security headers.',
      'Doctors-near-you map: a MongoDB $geoNear + $facet query returns the nearest doctors and how many of each specialist are inside the chosen radius, plus a heatmap of when each doctor is usually busy.',
      'Redesigned the patient app around one question, who can I see soonest, and rebuilt the doctor and admin panel (7,400 lines of template code down to about 1,900): today\'s schedule, earnings, bookings per day and a needs-attention list. Plus reviews, Razorpay payments, JWT roles, and tests and CI on GitHub Actions.'
    ],
    techStack: [
      'React',
      'Node.js',
      'Express',
      'MongoDB',
      'Server-Sent Events',
      'Leaflet',
      'JWT',
      'Razorpay',
      'Vitest',
      'GitHub Actions'
    ],
    image: '/projects/quicmed.png',
    live: 'https://full-stack-project-1-vau7.onrender.com/',
    github: 'https://github.com/Prm01/Full-Stack-Project-',
    featured: true
  }
];

export const MORE_PROJECTS = [
  {
    name: 'AIR_Q',
    blurb: 'Urban air-quality platform: 7-day AQI forecasts with XGBoost, SHAP source attribution, spike detection and a what-if simulator across 10 Indian cities.',
    tech: ['Python', 'XGBoost', 'SHAP', 'Streamlit'],
    url: 'https://github.com/Prm01/AIR_Q'
  },
  {
    name: 'AgenticCommerce Pro',
    blurb: 'Multi-agent shopping assistant for Razorpay merchants. Every money action goes through a bounded, human-gated and audited pipeline.',
    tech: ['Node.js', 'Agents', 'Razorpay'],
    url: 'https://github.com/Prm01/-AgenticCommerce-Pro'
  },
  {
    name: 'Support Intelligence',
    blurb: 'Support-ticket pipeline on 200 real Apple Support threads: intent classifier, retrieval-grounded reply drafts, escalation rules and an evaluation harness.',
    tech: ['Python', 'scikit-learn', 'LLM'],
    url: 'https://github.com/Prm01/--Apple-Support-Intelligenc'
  },
  {
    name: 'AQI Prediction',
    blurb: 'Random-forest model that predicts AQI from pollutant readings, with a Colab notebook and an Android app.',
    tech: ['Python', 'Random Forest', 'Android'],
    url: 'https://github.com/Prm01/aqi-prediction-python'
  },
  {
    name: 'Neutralino API Explorer',
    blurb: 'Small desktop toolkit showing Neutralinojs native APIs: dialogs, notifications, system info and file access.',
    tech: ['Neutralinojs', 'JavaScript'],
    url: 'https://github.com/Prm01/neutralino-native-api-explorer'
  },
  {
    name: 'Finance Dashboard',
    blurb: 'Responsive finance analytics UI with charts, KPI summaries and a transaction log.',
    tech: ['React', 'Tailwind', 'Vite'],
    url: 'https://github.com/Prm01/Finance-Dashboard-UI'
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
      'RGIPT Merit-cum-Means Scholarship.',
      'Coursework in discrete mathematics, linear algebra, numerical methods, algorithms, systems programming and machine learning.',
      'Design Executive at Google Developer Student Clubs (GDSC RGIPT): designed for and helped run student tech events.'
    ],
    tags: ['Mathematics', 'Algorithms', 'Data Structures', 'Linear Algebra', 'Machine Learning']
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

export const ACHIEVEMENTS_DATA = [
  {
    id: 'paytm',
    title: 'Paytm Hackathon Finalist',
    description: 'Led team send_me_location to the finale in Bengaluru with Munim, an AI teammate for merchant support.',
    badge: 'Hackathon',
    href: '#hackathons',
    featured: true
  },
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

// Hackathons, newest first. `reached` is how far the team got in `rounds`;
// `live: true` means that round is still running.
export const HACKATHONS_DATA = [
  {
    id: 'paytm',
    event: 'Paytm Hackathon',
    result: 'Finalist',
    where: 'Finale in Bengaluru',
    track: 'Track 3: Autonomous AI Teammates',
    team: 'send_me_location',
    role: 'Team leader',
    project: 'Munim',
    summary:
      'An AI teammate for Paytm merchant support and sales. It hears a shopkeeper in Hindi or English, checks the ledger, KYC and device health, and fixes the problem with real tools. Risky actions wait for a person.',
    rounds: ['Round 1', 'Round 2', 'Finale'],
    reached: 3,
    stats: [
      ['31 s', 'held payout found and released, start to finish'],
      ['31 / 31', 'test cases pass on every change'],
      ['26', 'typed tools: payouts, refunds, KYC, Soundbox'],
      ['₹2,000', 'above this a person approves'],
    ],
    built: [
      'Agent loop on Sarvam-105B tool calling, with a free fast path for simple asks',
      'Policy gateway with risk tiers; every step goes into an action ledger with a 30-minute Undo',
      'Voice sign-up for new shops and fraud alerts shared across shops in one area',
    ],
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'SQLite'],
    video: 'z53AXIJC10k',
    poster: '/hackathons/munim-case.webp',
    slides: ['/hackathons/munim-slide-08.webp', '/hackathons/munim-slide-04.webp', '/hackathons/munim-slide-02.webp'],
    links: [
      ['Code', 'https://github.com/abhinandansharma11/munim'],
      ['Finale deck (PDF)', '/hackathons/munim-paytm-finale-deck.pdf'],
    ],
  },
  {
    id: 'gobrics',
    event: 'GoBRICS Energy-O-Thon',
    result: 'Round 2',
    where: 'Still running',
    team: 'Team 9015',
    project: 'AI Dispatcher',
    summary:
      'Plans for a sudden power shortfall when renewables drop in a storm. It forecasts the gap 15 minutes ahead, then picks the cheapest mix of diesel and load shedding, counting fuel, carbon and downtime.',
    rounds: ['Round 1', 'Round 2', 'Finale'],
    reached: 2,
    live: true,
    built: [
      'Forecasting with LSTM, plus Kalman filtering for noisy sensors',
      'Linear-programming optimizer with an adjustable carbon weight',
      'In a 90 MW shortfall case, the plan costs 43% less than diesel alone',
    ],
    proposal: true,
  },
  {
    id: 'ey',
    event: 'EY Hackathon',
    result: 'Round 2',
    where: 'Detailed presentation round',
    team: 'dont_know_either',
    project: 'AI Loan Approval',
    summary:
      'A chat assistant that takes a loan request from start to sanction letter, with separate agents for sales, verification, underwriting and the sanction.',
    rounds: ['Round 1', 'Round 2', 'Finale'],
    reached: 2,
    built: [
      'FastAPI backend with one agent per step and a credit-score rules check',
      'Generates the sanction letter as a PDF; React chat front end',
    ],
    stack: ['Python', 'FastAPI', 'React'],
    links: [['Code', 'https://github.com/Prm01/AI_loanApprove']],
  },
];
