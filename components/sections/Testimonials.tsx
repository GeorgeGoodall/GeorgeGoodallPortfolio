import { SectionHeader } from "@/components/ui/SectionHeader";
import { TESTIMONIALS } from "@/content/testimonials";

export function Testimonials() {
  if (!TESTIMONIALS.length) return null;
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="scroll-mt-24">
      <SectionHeader
        id="testimonials-title"
        label="Testimonials"
        title="What people say"
      />
      <div className="space-y-6">
        {TESTIMONIALS.map((t, i) => (
          <figure
            key={i}
            className="rounded-lg border border-border bg-transparent p-6 md:p-8"
          >
            <span
              aria-hidden="true"
              className="font-serif text-5xl text-accent leading-none block -mb-3"
            >
              &ldquo;
            </span>
            <blockquote>
              <p className="font-serif italic text-lg text-text leading-relaxed">{t.quote}</p>
            </blockquote>
            <figcaption className="mt-4 font-mono text-xs uppercase tracking-widest text-text-muted">
              {t.name}, {t.role}, {t.company}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
