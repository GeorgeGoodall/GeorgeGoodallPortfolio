import { SectionHeader } from "@/components/ui/SectionHeader";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-24">
      <SectionHeader id="about-title" label="About" title="What I do" />
      <div className="space-y-5 text-text-muted leading-relaxed max-w-2xl">
        <p>
          I&apos;m a senior full-stack developer who builds AI-powered products end to end. For the
          last three years I&apos;ve been a consultant at <span className="text-text">Scott Logic</span>,
          deployed onto high-stakes work for clients like the largest energy company in
          Switzerland and the UK government — building trading widgets, data pipelines, and
          public-facing planning tools.
        </p>
        <p>
          Alongside client work I build my own SaaS products (currently{" "}
          <span className="text-text">FunderReady</span>, an AI bid-review platform) and mentor
          graduate engineers. I take ownership of complex problems, communicate clearly with
          stakeholders, and consistently leave teams in a better state than I found them.
        </p>
      </div>
    </section>
  );
}
