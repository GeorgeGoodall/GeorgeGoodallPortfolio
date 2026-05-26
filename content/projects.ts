export type Project = {
  title: string;
  body: string;
  tags: string[];
  href?: string;
  status?: string;
  role: string;
  roleDetail?: string;
};

export const PROJECTS: Project[] = [
  {
    title: "FunderReady",
    body: "Full-stack SaaS that prepares and reviews funding applications against fund criteria. Multi-stage Claude pipeline for criteria extraction, fund matching, and scored feedback. Stripe billing, Inngest background jobs, and community fund sharing with admin approval.",
    tags: ["Next.js", "TypeScript", "Supabase", "Stripe", "Inngest", "Claude API"],
    status: "Work in progress",
    role: "Solo Developer",
  },
  {
    title: "MyJourney",
    body: "Multi-language web platform helping users process unfulfilled wishes for children. Auth, progress tracking, data anonymisation, and email workflows. Built for the Cardiff University Psychology department; contract extended twice.",
    tags: ["React", "Node", "SQL"],
    href: "https://myjourney.pt",
    role: "Solo Developer",
  },
];
