import { SectionHeader } from "@/components/ui/SectionHeader";
import { ABOUT } from "@/content/about";

function highlight(text: string) {
  return text.split(/\*\*(.+?)\*\*/).map((part, i) =>
    i % 2 === 1 ? <span key={i} className="text-text">{part}</span> : part
  );
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-24">
      <SectionHeader id="about-title" label="About" title="What I do" />
      <div className="space-y-5 text-text-muted leading-relaxed max-w-2xl">
        {ABOUT.map((para, i) => (
          <p key={i}>{highlight(para)}</p>
        ))}
      </div>
    </section>
  );
}
