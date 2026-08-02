export const profile = {
  name: 'Pavan Mali',
  title: 'Full Stack Developer',
  email: 'pavanmali0281@gmail.com',
  phone: '+91-7249830281',
  github: 'https://github.com/PAVAN2627',
  githubLabel: 'GitHub',
  linkedin: 'https://www.linkedin.com/in/pavan-mali-1808b6273/',
  linkedinLabel: 'LinkedIn',
  portfolio: 'https://pavanmaliportfolio.vercel.app/',
  resumeUrl: '/Pavan_Mali_Resume_.pdf',
  portraitUrl: '/mybackphoto.png',
};

const si = 'https://cdn.simpleicons.org';

export const skillCategories = [
  {
    title: 'Languages',
    icon: 'code',
    skills: [
      { name: 'JavaScript', logo: `${si}/javascript/F7DF1E` },
      { name: 'TypeScript', logo: `${si}/typescript/3178C6` },
      { name: 'Python', logo: `${si}/python/3776AB` },
      { name: 'Java', logo: `${si}/openjdk/ED8B00` },
      { name: 'C++', logo: `${si}/cplusplus/00599C` },
      { name: 'HTML5', logo: `${si}/html5/E34F26` },
      { name: 'CSS3', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
      { name: 'PHP', logo: `${si}/php/777BB4` },
    ],
  },
  {
    title: 'Frontend',
    icon: 'palette',
    skills: [
      { name: 'React 18', logo: `${si}/react/61DAFB` },
      { name: 'Tailwind CSS', logo: `${si}/tailwindcss/06B6D4` },
      { name: 'Vite', logo: `${si}/vite/646CFF` },
      { name: 'Redux Toolkit', logo: `${si}/redux/764ABC` },
    ],
  },
  {
    title: 'Backend',
    icon: 'dns',
    skills: [
      { name: 'Node.js', logo: `${si}/nodedotjs/339933` },
      { name: 'Express.js', logo: `${si}/express/000000` },
      { name: 'FastAPI', logo: `${si}/fastapi/009688` },
      { name: 'Flask', logo: `${si}/flask/000000` },
    ],
  },
  {
    title: 'Databases',
    icon: 'database',
    skills: [
      { name: 'MongoDB', logo: `${si}/mongodb/47A248` },
      { name: 'PostgreSQL', logo: `${si}/postgresql/4169E1` },
      { name: 'MySQL', logo: `${si}/mysql/4479A1` },
      { name: 'Firebase', logo: `${si}/firebase/FFCA28` },
      { name: 'Supabase', logo: `${si}/supabase/3ECF8E` },
    ],
  },
  {
    title: 'AI & Cloud',
    icon: 'cloud',
    skills: [
      { name: 'Gemini AI', logo: `${si}/googlegemini/8E75B2` },
      { name: 'Vertex AI', logo: `${si}/googlecloud/4285F4` },
      { name: 'AWS', logo: '/aws.svg' },
      { name: 'Docker', logo: `${si}/docker/2496ED` },
      { name: 'Git', logo: `${si}/git/F05032` },
      { name: 'GitHub Actions', logo: `${si}/githubactions/2088FF` },
    ],
  },
  {
    title: 'Analytics',
    icon: 'analytics',
    skills: [
      { name: 'Power BI', logo: 'https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg' },
      { name: 'Excel', logo: '/excel.svg' },
      { name: 'Pandas', logo: `${si}/pandas/150458` },
    ],
  },
] as const;

export const stats = [
  { value: '10+', label: 'Projects Completed' },
  { value: '450+', label: 'GitHub Contributions' },
  { value: '15+', label: 'Certifications' },
  { value: '4+', label: 'Hackathon Wins' },
] as const;

export const experiences = [
  {
    role: 'Frontend Developer Intern',
    company: 'Athenura',
    period: 'Feb 2026 — May 2026',
    location: 'Remote',
    stack: 'React 18, TypeScript, Node.js, Tailwind CSS',
    bullets: [
      'Engineered 25+ reusable React.js and TypeScript components with Tailwind CSS, reducing duplicate boilerplate code by 30% and accelerating feature delivery.',
      'Integrated 15+ REST APIs with Node.js backend services, optimizing asynchronous data fetching and reducing API response latency by 20%.',
      'Developed responsive, cross-browser compatible UIs optimized for Chrome, Edge, and mobile viewports, ensuring smooth UX across 5+ device profiles.',
      'Collaborated within an Agile sprint team using Git, feature branching, and pull requests to ship production-ready code on schedule.',
    ],
  },
] as const;

export const projects = [
  {
    title: 'RoomBridge',
    subtitle: 'Smart Roommate Matching',
    image: '/RoomBridgeProject.png',
    tags: ['React 18', 'TypeScript', 'Firebase', 'Tailwind', 'Gemini AI'],
    description:
      'Full-stack roommate matching platform with AI compatibility scoring and real-time chat.',
    overlay:
      'AI-powered compatibility scoring using Google Gemini. Firebase Authentication and Firestore for real-time chat and secure session handling. Responsive UI with Tailwind CSS.',
    repo: 'https://github.com/PAVAN2627/RoomBridge',
  },
  {
    title: 'HackMates',
    subtitle: 'Hackathon Platform',
    image: '/hackmatesproject.png',
    tags: ['React 18', 'TypeScript', 'Firebase', 'Tailwind', 'Gemini AI'],
    description: 'AI-powered hackathon discovery and team formation platform.',
    overlay:
      'Gemini AI teammate recommendation models based on trust scores and tech stack compatibility. Firebase Auth + Firestore for sub-second live sync. Docker + GitHub Actions CI/CD.',
    repo: 'https://github.com/PAVAN2627/HackMates',
  },
  {
    title: 'Devnovate X',
    subtitle: 'HackWithIndia',
    image: '/DevnovateHackwithindiaPrpject.png',
    tags: ['React', 'Supabase', 'PostgreSQL', 'Tailwind'],
    description: 'Real-time hackathon collaboration platform.',
    overlay:
      'Built for HackWithIndia hackathon. Real-time collaboration tools powered by Supabase and PostgreSQL. Seamless team coordination with live updates.',
    repo: 'https://github.com/PAVAN2627/DevnovateXHackWithIndia',
  },
  {
    title: 'CareerMitra',
    subtitle: 'AI-Powered Career Development Platform',
    image: '/Careermitra.png',
    tags: ['React 18', 'TypeScript', 'Firebase', 'Azure OpenAI GPT-4', 'Tailwind', 'Vite'],
    description:
      'Comprehensive platform bridging students/graduates and recruiters through AI-powered career guidance, resume optimization, and interview preparation.',
    overlay:
      'Enhanced ATS Resume Analyzer with 100+ technical skill extraction and role matching. Voice-based mock interviews with AI interviewer and speech-to-text evaluation. Smart Learning Path Generation with 500+ curated courses. Azure OpenAI GPT-4 for analysis and generation. Recruiter module with verified company accounts, advanced candidate search, and real-time messaging. Admin panel for user management and platform analytics. Firebase Authentication + Firestore for real-time data. Mobile-first design with bottom navigation.',
    repo: 'https://github.com/PAVAN2627/AI-Powered-Career-Development-Hiring-Platform',
  },
  {
    title: 'PharmaGenAI',
    subtitle: 'Pharmacogenomics AI',
    image: '/PharmaGenAIProject.png',
    tags: ['React 18', 'Node.js', 'Express.js', 'Gemini 2.0 Flash', 'AWS'],
    description: 'AI-powered pharmacogenomics app parsing genomic VCF files for drug-gene interactions.',
    overlay:
      'Clinical risk scoring engine (0–100) adhering to CPIC guidelines. Gemini 2.0 Flash classifies medications into Safe, Toxic, and Dose Adjustment. Backend REST microservices on AWS EC2.',
    repo: 'https://github.com/PAVAN2627/PharmaGen-AI',
  },
  {
    title: 'MSMEBoost',
    subtitle: 'AI-Powered Business Management Platform for Indian MSMEs',
    image: '/MSMEBoostproject.png',
    tags: ['React 18', 'TypeScript', 'Firebase', 'Gemini AI', 'Tailwind', 'Recharts'],
    description:
      'Comprehensive real-time business management platform for Indian MSMEs with AI-powered insights, operations tracking, sustainability metrics, and government scheme discovery.',
    overlay:
      'Google Gemini AI business advisor with context-aware recommendations based on live business data. Real-time dashboards with Recharts for financial metrics, production efficiency, and machine utilization. Full CRUD operations management with order tracking and capacity planning. Infrastructure assessment with equipment health monitoring and maintenance alerts. Innovation tracker for R&D projects and technology adoption. Sustainability module tracking energy, water, waste, and carbon footprint. AI-powered Government Schemes Finder with 100+ schemes filtered by business type and location. Firebase Authentication + Firestore for real-time data. Framer Motion animations and shadcn/ui components.',
    repo: 'https://github.com/PAVAN2627/MSMEBoost',
  },
] as const;

export const certificates = [
  {
    title: 'Hackathon Winner',
    org: 'Tutedude Web Hackathon 2025',
    detail: 'Won 1st place for building an innovative web application.',
    image: '/tutedude-winner.png',
    icon: 'emoji_events',
  },
  {
    title: 'Hackathon Winner',
    org: 'SkillSprint 2025',
    detail: 'Top performer among 200+ participants.',
    image: '/skillsprint-winner.png',
    icon: 'military_tech',
  },
  {
    title: 'Open Source Contributor',
    org: 'GirlScript Summer of Code 2025',
    detail: 'Contributed to open-source projects in GSSoC program.',
    image: '/gssoc-2025.jpg',
    icon: 'diversity_3',
  },
  {
    title: 'NVIDIA Certification',
    org: 'Building LLM Applications',
    detail: 'Certified in Building LLM Applications with Prompt Engineering.',
    image: '/nvidia-llm.png',
    icon: 'verified',
  },
  {
    title: 'AWS Summit India 2024',
    org: 'Amazon Web Services',
    detail: 'Attended AWS Summit and gained insights into cloud technologies.',
    image: '/awssummit.jpg',
    icon: 'cloud',
  },
  {
    title: 'Microsoft Learn AI Skills Challenge',
    org: 'Microsoft',
    detail: 'Completed Microsoft Learn AI Skills Challenge program.',
    image: '/mslearn.jpg',
    icon: 'school',
  },
  {
    title: 'GenAI Program Certification',
    org: 'Generative AI Training',
    detail: 'Completed comprehensive Generative AI training program.',
    image: '/genai program.jpg',
    icon: 'auto_awesome',
  },
  {
    title: 'Algoverse Hackathon',
    org: 'Algorithmic Challenge',
    detail: 'Competed in Algoverse algorithmic hackathon challenge.',
    image: '/algoverse.jpg',
    icon: 'hub',
  },
  {
    title: 'EventEye Hackathon',
    org: 'Event Management',
    detail: 'Built innovative event management solution.',
    image: '/eventeyehack.jpg',
    icon: 'event',
  },
] as const;

export const education = [
  {
    period: '2024 — 2027',
    degree: 'Bachelor of Engineering in Information Technology',
    school: "Marathwada Mitra Mandal's College of Engineering",
    location: 'Pune, Maharashtra',
    detail: 'CGPA: 8.57',
    active: true,
  },
  {
    period: '2021 — 2024',
    degree: 'Diploma in Information Technology',
    school: 'Abhaysinhraje Bhonsle Institute of Technology',
    location: 'Shendre, Maharashtra',
    detail: 'Percentage: 91.88%',
    active: false,
  },
] as const;
