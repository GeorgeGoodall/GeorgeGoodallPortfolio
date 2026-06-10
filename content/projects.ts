export type Project = {
  title: string;
  body: string;
  tags: string[];
  href?: string;
  githubUrl?: string;
  status?: string;
  role: string;
  roleDetail?: string;
};

export const PROJECTS: Project[] = [
  {
    title: "MyJourney",
    body: "Multi-language web platform helping users process unfulfilled wishes for children. Auth, progress tracking, data anonymisation, and email workflows. In production for 4+ years, still serving real users. Built solo for the Cardiff University Psychology department; contract extended twice.",
    tags: ["React", "Node", "SQL"],
    href: "https://myjourney.pt",
    role: "Solo Developer",
  },
  {
    title: "FunderReady",
    body: "Full-stack SaaS I'm building solo to prepare and review funding applications against fund criteria. Multi-stage Claude pipeline for criteria extraction, fund matching, and scored feedback. Stripe billing, Inngest background jobs, and community fund sharing with admin approval.",
    tags: ["Next.js", "TypeScript", "Supabase", "Stripe", "Inngest", "Claude API"],
    status: "Work in progress",
    githubUrl: "https://github.com/GeorgeGoodall/FunderReady",
    role: "Solo Developer",
  },
  {
    title: "MLUHC - Planning data platform",
    body: "Redeveloped the map component and built a validation service for the UK government's planning data platform. Led workflow improvements across design and tech teams. Two years on the project; live at planning.data.gov.uk.",
    tags: ["Python", "Django", "PostgreSQL"],
    href: "https://www.planning.data.gov.uk/",
    githubUrl: "https://github.com/digital-land",
    role: "Backend Developer",
  },
  {
    title: "Trader cockpit - energy trading platform",
    body: "Built trading widgets and data pipelines for one of Europe's largest energy companies. Architected MSAL/interop.io auth with token refresh and 2FA, maintained Azure DevOps CI/CD, and led technical planning with international stakeholders.",
    tags: ["React", "Node.js", "WebSocket"],
    href: "",
    role: "Frontend Developer",
    status: "Private project - limited details available",
  },
  {
    title: "Lucaid - AI-powered lucid dream trainer",
    body: "Mobile app to help users achieve lucid dreaming. Dream journaling, reality check reminders, and AI-generated training plans. Built in Flutter.",
    tags: ["Flutter", "OpenAI API"],
    href: "https://lucaid.co.uk/",
    githubUrl: "https://github.com/GeorgeGoodall/LucAId",
    role: "Solo Developer",
  },
    {
    title: "Festival Finder - Event discovery platform",
    body: "Full-stack platform I'm building solo for discovering music festivals. Claude-powered recommendations, Festival lineup scraping, Inngest background jobs, and Supabase for the backend.",
    tags: ["Next.js", "TypeScript", "Supabase", "Inngest", "Claude API"],
    status: "Work in progress", 
    githubUrl: "https://github.com/GeorgeGoodall/festivalFinder",
    role: "Solo Developer",
  },
  {
    title: "Grounded - Short form content blocker",
    body: "Android app I built to block short-form content on social media, while still allowing other content. Customisable filters and scheduling.",
    tags: ["Flask", "Flutter"],
    href: "",
    githubUrl: "https://github.com/GeorgeGoodall/Grounded",
    role: "Solo Developer",
  },
  {
    title: "DWP - Welfare data pipeline",
    body: "Microservice pipeline for anonymizing and ingesting large welfare datasets into MongoDB. Built using Node.js, AWS EC2, and SQS for scalable data processing.",
    tags: ["Node.js", "MongoDB", "AWS EC2", "SQS"],
    href: "",
    role: "Backend Developer",
    status: "Private project - limited details available",
  },
  {
    title: "Cardiff emotional recognition training",
    body: "",
    tags: ['PHP', 'MySQL', 'Unity', 'C#'],
    href: "https://emotionrecognition.cardiff.ac.uk/",
    role: "Solo Developer",
    roleDetail: "Maintained and extended an emotion recognition training platform for Cardiff University's Neuro Development Assessment Unit. Auth, progress tracking, data anonymisation, and email workflows. Contract grew to include the NDAU department website and a Unity/C# frustration-management game.",
  },

];
