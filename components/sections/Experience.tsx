import { SectionHeader } from "@/components/ui/SectionHeader";
import { Tag } from "@/components/ui/Tag";
import { EXPERIENCE } from "@/content/experience";

export function Experience() {
  if (!EXPERIENCE.length) return null;
  return (
    <section id="experience" aria-labelledby="experience-title" className="scroll-mt-24">
      <SectionHeader id="experience-title" label="Experience" title="Where I've worked" />
      <ol className="space-y-2">
        {EXPERIENCE.map((entry) => {
          const card = (
            <article className="group grid grid-cols-1 md:grid-cols-[10rem_1fr] gap-3 md:gap-6 rounded-lg p-4 -mx-4 transition-colors duration-200 hover:bg-bg-elev">
              <p className="font-mono text-xs uppercase tracking-widest text-text-muted md:pt-1">
                {entry.dates}
              </p>
              <div>
                <h3 className="font-serif text-lg text-text group-hover:text-accent transition-colors">
                  {entry.role}{" "}
                  <span className="text-text-muted font-sans text-sm">· {entry.client}</span>
                </h3>
                <p className="mt-2 text-sm text-text-muted leading-relaxed">{entry.summary}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {entry.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>
              </div>
            </article>
          );
          return (
            <li key={`${entry.dates}-${entry.role}`}>
              {entry.url ? (
                <a href={entry.url} target="_blank" rel="noopener noreferrer" className="block">
                  {card}
                </a>
              ) : (
                card
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
