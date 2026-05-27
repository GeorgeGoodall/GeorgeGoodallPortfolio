import { SectionHeader } from "@/components/ui/SectionHeader";
import { ABOUT } from "@/content/about";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-24">
      <SectionHeader id="about-title" label="About" title="What I do" />
      <div className="space-y-5 text-text-muted leading-relaxed max-w-2xl">
        {ABOUT.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
    </section>
  );
}
