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
    body: "Multi-language web platform helping users process unfulfilled wishes for children. Auth, progress tracking, data anonymisation, and email workflows. Built for the Cardiff University Psychology department; contract extended twice.",
    tags: ["React", "Node", "SQL"],
    href: "https://myjourney.pt",
    role: "Solo Developer",
  },
  {
    title: "FunderReady",
    body: "Full-stack SaaS that prepares and reviews funding applications against fund criteria. Multi-stage Claude pipeline for criteria extraction, fund matching, and scored feedback. Stripe billing, Inngest background jobs, and community fund sharing with admin approval.",
    tags: ["Next.js", "TypeScript", "Supabase", "Stripe", "Inngest", "Claude API"],
    status: "Work in progress",
    githubUrl: "https://github.com/GeorgeGoodall/FunderReady",
    role: "Solo Developer",
  },
  {
    title: "MLUHC - Planning data platform",
    body: "Data platform for the Ministry of Levelling Up, Housing and Communities to manage and analyze planning data. Features include data ingestion, storage, and visualization tools. Built with Python, Django, and PostgreSQL.",
    tags: ["Python", "Django", "PostgreSQL"],
    href: "https://www.planning.data.gov.uk/",
    githubUrl: "https://github.com/digital-land",
    role: "Backend Developer",
  },
  {
    title: "Axpo - trader cockpit",
    body: "Internal web application for energy traders to monitor and manage their portfolios. Real-time data visualization, trade execution, and risk management features. Built with React, Node.js, and WebSocket for live updates.",
    tags: ["React", "Node.js", "WebSocket"],
    href: "",
    role: "Frontend Developer",
  },
  {
    title: "Lucaid - AI-powered lucid dream trainer",
    body: "Mobile app that uses AI to help users achieve lucid dreaming. Features include dream journaling, reality check reminders, and personalized training plans. Built with React Native and integrated with OpenAI's GPT-3 for personalized content.",
    tags: ["React Native", "OpenAI GPT-3"],
    href: "https://lucaid.com/",
    githubUrl: "https://github.com/GeorgeGoodall/LucAId",
    role: "Full-stack Developer",
  },
    {
    title: "Festival Finder - Event discovery platform",
    body: "Web platform that helps users discover music festivals based on their preferences. Features include personalized recommendations, ticket purchasing, and social sharing. Built with Next.js, TypeScript, Supabase for backend, Stripe for payments, Inngest for background jobs, and Claude API for recommendation engine.",
    tags: ["Next.js", "TypeScript", "Supabase", "Stripe", "Inngest", "Claude API"],
    status: "Work in progress",
    role: "Solo Developer",
  },
  {
    title: "Grounded - Short form content blocker",
    body: "android app that blocks short-form content on social media platforms to promote healthier online habits. Customizable filters and scheduling features. Built with JavaScript and the WebExtensions API.",
    tags: ["flask"],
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
  },
  {
    title: "Cardiff emotional recognition training",
    body: "",
    tags: [],
    href: "",
    role: "Solo Developer",
    roleDetail: "Built a web-based emotional recognition training tool for Cardiff University Psychology department. The tool features user authentication, progress tracking, and data anonymisation. It also includes email workflows to support user engagement and retention. The project was successful, leading to two contract extensions.",
  },

];
