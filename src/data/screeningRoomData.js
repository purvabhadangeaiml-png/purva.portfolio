export const SCREENING_ROOM_LOBBY_PATH = '/skills';

export const SCREENING_ROOM_BACKDROP = '/assets/screening-room/lobby-backdrop.jpg';

export const SCREENING_ROOM_POSTERS = [
  {
    id: 'experience',
    slug: 'experience',
    href: '/skills/experience',
    title: 'Experience',
    subtitle: 'Industry & Leadership',
    eyebrow: 'SCREENING 01 — EXPERIENCE',
    hasBakedTitle: true,
    artwork: '/assets/screening-room/poster-experience.jpg',
    detailSummary:
      'Applied AI/ML engineering in production environments paired with campus technical leadership at PES Modern College of Engineering.',
    items: [
      {
        title: 'Blue Planet InfoSolutions India Pvt. Ltd.',
        role: 'AI/ML Intern',
        period: 'Nov 2026 – May 2027 (Currently Working)',
        location: 'Remote',
        description:
          'Building and evaluating applied machine learning and generative AI workflows in production.',
        tags: ['AI / ML', 'Python', 'Production Systems'],
      },
      {
        title: 'App Club — PES Modern College of Engineering',
        role: 'Secretary',
        period: 'Leadership Tenure',
        location: 'Pune, India',
        description:
          'Leading engineering initiatives, technical workshops, and builder culture; previously served as a Technical Team Member.',
        tags: ['Technical Leadership', 'Workshops', 'App Club'],
      },
      {
        title: 'PES Modern College of Engineering',
        role: 'B.Tech in Artificial Intelligence & Machine Learning',
        period: 'Aug 2024 – Jul 2028',
        location: 'Pune, India · CGPA 9.31 / 10',
        description:
          'Undergraduate specialization in machine learning, data science, algorithms, and intelligent software systems.',
        tags: ['CGPA 9.31/10', 'AI & ML', 'Core CS'],
      },
    ],
  },
  {
    id: 'tech-stack',
    slug: 'tech-stack',
    href: '/skills/tech-stack',
    title: 'Tech Stack & Subjects',
    subtitle: 'Systems, ML & Core CS',
    eyebrow: 'SCREENING 02 — TECH STACK & SUBJECTS',
    hasBakedTitle: false,
    artwork: '/assets/screening-room/poster-techstack-raw.jpg',
    layers: [
      '/assets/screening-room/silicon-layer-1.png',
      '/assets/screening-room/silicon-layer-2.png',
      '/assets/screening-room/silicon-layer-3.png',
      '/assets/screening-room/silicon-layer-4.png',
    ],
    detailSummary:
      'The languages, ML pipelines, generative AI frameworks, full-stack tooling, and core computer science foundations behind DEVFLEX.',
    items: [
      {
        title: 'Languages',
        role: 'Core Programming',
        items: ['Python', 'C++', 'C', 'Java', 'SQL'],
      },
      {
        title: 'Machine Learning & Data Science',
        role: 'Predictive & Statistical Modeling',
        items: [
          'Supervised & Unsupervised Learning',
          'Scikit-learn',
          'XGBoost',
          'Pandas',
          'NumPy',
          'EDA',
          'Feature Engineering',
          'Model Evaluation',
          'Matplotlib & Seaborn',
        ],
      },
      {
        title: 'Generative AI',
        role: 'Agentic & Retrieval Systems',
        items: [
          'LLMs',
          'RAG',
          'LangChain',
          'Embeddings',
          'Vector Search (FAISS)',
          'Prompt Engineering',
          'AI Agents',
        ],
      },
      {
        title: 'Backend, Web & Databases',
        role: 'Application Architecture',
        items: [
          'FastAPI',
          'Pydantic',
          'Node.js',
          'React',
          'Next.js',
          'Tailwind CSS',
          'MySQL',
          'MongoDB',
          'FalkorDB',
          'Git',
          'Docker',
          'Vercel',
        ],
      },
      {
        title: 'Core CS Subjects',
        role: 'Academic & Problem Solving',
        items: [
          'Data Structures & Algorithms',
          'Object-Oriented Programming',
          'Artificial Intelligence & Machine Learning',
          'Linear Algebra & Probability',
        ],
      },
    ],
  },
  {
    id: 'hackathons',
    slug: 'hackathons',
    href: '/skills/hackathons',
    title: 'Hackathons',
    subtitle: '48-Hour Builds & Ship Logs',
    eyebrow: 'SCREENING 03 — HACKATHONS',
    hasBakedTitle: true,
    artwork: '/assets/screening-room/poster-hackathons.jpg',
    detailSummary:
      'National and global hackathons building under pressure — from graph-backed AI agents to enterprise innovation.',
    items: [
      {
        title: 'Adobe University Hackathon',
        organizer: 'Organised by Adobe · Unstop',
        date: '9th August 2026',
        detail: 'PES Modern College of Engineering (PES, Pune)',
        certificateUrl: '/assets/certificates/adobe-university-hackathon.pdf',
      },
      {
        title: 'VIT CODE APEX 3.0',
        organizer: 'Organised by Vishwakarma Institute of Technology, Pune',
        date: 'Team Caraxes',
        detail: 'PES Modern College of Engineering (PES, Pune)',
        certificateUrl: '/assets/certificates/vit-code-apex-3.0.pdf',
      },
      {
        title: 'Ideathon 2026',
        organizer: 'Organised by Indian Institute of Technology Bhubaneswar',
        date: '2026',
        detail: 'PES Modern College of Engineering (PES, Pune)',
        certificateUrl: '/assets/certificates/ideathon-2026.pdf',
      },
      {
        title: 'Graph Hacks: Context for AI Agents',
        organizer: 'WeMakeDevs · Powered by FalkorDB',
        date: '15–18 October 2026',
        detail: 'Online Worldwide · Certificate ID: YQKE4HAR9M',
        certificateUrl: '/assets/certificates/graph-hacks-context-for-ai-agents.pdf',
      },
    ],
  },
  {
    id: 'achievements',
    slug: 'achievements',
    href: '/skills/achievements',
    title: 'Achievement and Certifications',
    subtitle: 'Certifications & Milestones',
    eyebrow: 'SCREENING 04 — ACHIEVEMENT AND CERTIFICATIONS',
    hasBakedTitle: true,
    artwork: '/assets/screening-room/poster-achievements.jpg',
    detailSummary:
      'Verified industry certifications, algorithmic consistency on LeetCode, academic excellence, and student engineering leadership.',
    items: [
      {
        title: '200+ LeetCode Problems Solved',
        issuer: 'LeetCode · Data Structures & Algorithms',
        period: 'Ongoing',
        meta: 'Consistent DSA & algorithmic problem solving',
        linkUrl: 'https://leetcode.com/u/purva_bhadange/',
        linkLabel: 'View LeetCode profile',
      },
      {
        title: 'Google AI Professional Certificate',
        issuer: 'Google Career Certificates · Coursera',
        period: 'Jul 2026',
        meta: '7-Course Professional Specialization · ID: IJRSLBMV8SZA',
        image: '/assets/cert_google_ai.png',
        linkUrl: 'https://coursera.org/verify/professional-cert/IJRSLBMV8SZA',
        linkLabel: 'Verify credential',
      },
      {
        title: 'NPTEL Online Certification — Data Science for Engineers',
        issuer: 'NPTEL / IIT Madras',
        period: 'Jan–Mar 2026',
        meta: 'Elite Certification · Score: 65% · ID: NPTEL26CS65S366203204',
        image: '/assets/cert_nptel.png',
        linkUrl: 'https://nptel.ac.in/noc',
        linkLabel: 'View NPTEL portal',
      },
      {
        title: 'The Ultimate Job Ready Data Science Course',
        issuer: 'Code With Harry',
        period: 'Jun 2026',
        meta: 'Certified Masterclass Graduate · ID: CWH-THE-ULTIMATE-JOB-READY-DATA-SCIENCE-COURSE-9KCJ68IA',
        image: '/assets/cert_cwh.png',
        linkUrl: 'https://codewithharry.com',
        linkLabel: 'View issuer',
      },
      {
        title: 'App Club Secretary & 9.31 CGPA',
        issuer: 'PES Modern College of Engineering',
        period: '2024 – 2028',
        meta: 'B.Tech AI & ML · Technical Team Member → Secretary',
      },
    ],
  },
];

export function getScreeningPosterBySlug(slug) {
  if (!slug) return null;
  const normalized = slug.replace(/^\/+|\/+$/g, '').toLowerCase();
  return SCREENING_ROOM_POSTERS.find((p) => p.slug === normalized) || null;
}

export function getScreeningRouteFromPathname(pathname) {
  if (!pathname) return null;
  const cleaned = pathname.replace(/\/+$/, '').toLowerCase();
  if (cleaned === '/skills') {
    return { mode: 'lobby', poster: null };
  }
  if (cleaned.startsWith('/skills/')) {
    const slug = cleaned.slice('/skills/'.length);
    const poster = getScreeningPosterBySlug(slug);
    if (poster) {
      return { mode: 'detail', poster };
    }
  }
  return null;
}
