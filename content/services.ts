export type Service = {
  title: string;
  body: string;
};

export const SERVICES: Service[] = [
  {
    title: "AI integration",
    body: "Claude API work: multi-stage pipelines, RAG, evaluation harnesses, and production-grade prompt design.",
  },
  {
    title: "Full-stack product build",
    body: "End-to-end SaaS in Next.js, TypeScript, Supabase, and Stripe — from first sketch to billed customers.",
  },
  {
    title: "Technical leadership",
    body: "Architecture, code review, mentoring, and stakeholder communication — bringing senior judgement to teams that need it.",
  },
  {
    title: "Data & integrations",
    body: "Pipelines, complex schema work, and third-party auth (MSAL, OAuth) — the unglamorous wiring that everything else depends on.",
  },
];
