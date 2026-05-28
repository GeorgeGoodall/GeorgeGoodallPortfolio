export type Experience = {
  dates: string;
  role: string;
  client: string;
  url: string;
  summary: string;
  tags: string[];
};

export const EXPERIENCE: Experience[] = [
  {
    dates: "Apr 2025 - Jan 2026",
    role: "Senior Developer",
    client: "Axpo Energy Trading Platform (via Scott Logic)",
    url: "https://www.axpo.com",
    summary:
      "Built advanced trading widgets, architected data pipelines, and led MSAL/interop.io auth flows for Switzerland's largest energy company. Owned Azure DevOps CI/CD and Swiss stakeholder demos.",
    tags: ["TypeScript", "React", "Node", "Python", "AWS", "Azure", "PostgreSQL", "Snowflake"],
  },
  {
    dates: "Apr 2023 - Apr 2025",
    role: "Senior Developer",
    client: "Planning Data Platform - UK Government (via Scott Logic)",
    url: "https://www.planning.data.gov.uk",
    summary:
      "Redeveloped the map component for the DLUHC planning data platform, built a validation service in Node, and led cross-team workflow improvements with designers and user researchers.",
    tags: ["TypeScript", "React", "Node", "Python", "Flask", "FastAPI", "GitHub Actions"],
  },
  {
    dates: "Jan 2023 - Apr 2023",
    role: "Back-End Developer",
    client: "DWP Welfare Data Aggregation Pipeline (via Scott Logic)",
    url: "https://www.gov.uk/government/organisations/department-for-work-pensions",
    summary:
      "Built a prototype microservice pipeline for anonymising and ingesting large welfare datasets into MongoDB, using AWS EC2 and SQS.",
    tags: ["Node", "MongoDB", "AWS EC2", "SQS", "microservices"],
  },
  {
    dates: "Apr 2022 - Present",
    role: "Project Mentor",
    client: "Scott Logic Grad Project",
    url: "https://www.scottlogic.com",
    summary:
      "Mentor for graduates building a networking platform for artists from disadvantaged backgrounds. Stood in as interim tech lead, ran code reviews, and provided architectural guidance.",
    tags: ["React", "Java", "Spring Boot", "mentoring"],
  },
  {
    dates: "Nov 2018 - Nov 2022",
    role: "Full-Stack Developer",
    client: "Cardiff University (multiple departments)",
    url: "https://www.cardiff.ac.uk",
    summary:
      "Sole developer across the Psychology Department resource database (GDPR-compliant placement system in Yii/PHP), the MyJourney platform, and the NDAU emotion-recognition training tools.",
    tags: ["PHP", "Yii", "React", "Node", "C#", "Unity", "SQL"],
  },
];
