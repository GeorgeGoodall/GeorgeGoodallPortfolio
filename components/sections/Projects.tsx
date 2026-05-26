import { SectionHeader } from "@/components/ui/SectionHeader";
import { Tag } from "@/components/ui/Tag";
import { PROJECTS } from "@/content/projects";

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-24">
      <SectionHeader id="projects-title" label="Projects" title="What I've shipped" />
      <div className="space-y-4">
        {PROJECTS.map((project) => {
          const inner = (
            <article className="group rounded-lg border border-border p-6 transition-colors duration-200 hover:bg-bg-elev">
              <header className="flex items-baseline justify-between gap-4">
                <h3 className="font-serif text-2xl text-text group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                {project.status && (
                  <span className="font-mono text-xs uppercase tracking-widest text-text-muted">
                    {project.status}
                  </span>
                )}
                {project.href && (
                  <span
                    aria-hidden="true"
                    className="font-mono text-text-muted group-hover:text-accent transition-colors"
                  >
                    ↗
                  </span>
                )}
              </header>
              {project.role && (
                <p className="mt-1 font-mono text-xs uppercase tracking-widest text-text-muted">
                  {project.role}
                </p>
              )}
              <p className="mt-3 text-sm text-text-muted leading-relaxed">{project.body}</p>
              {project.roleDetail && (
                <p className="mt-3 border-l-2 border-border pl-3 text-sm text-text-muted leading-relaxed">
                  {project.roleDetail}
                </p>
              )}
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </div>
            </article>
          );

          return project.href ? (
            <a
              key={project.title}
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded-lg"
            >
              {inner}
            </a>
          ) : (
            <div key={project.title}>{inner}</div>
          );
        })}
      </div>
    </section>
  );
}
