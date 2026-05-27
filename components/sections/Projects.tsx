import { SectionHeader } from "@/components/ui/SectionHeader";
import { Tag } from "@/components/ui/Tag";
import { PROJECTS } from "@/content/projects";

const GitHubIcon = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 16 16"
    width="16"
    height="16"
    fill="currentColor"
  >
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38
      0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13
      -.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87
      2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95
      0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12
      0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27
      .68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82
      .44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15
      0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48
      0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
  </svg>
);

export function Projects() {
  if (!PROJECTS.length) return null;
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
                <div className="flex items-center gap-3 shrink-0">
                  {project.status && (
                    <span className="font-mono text-xs uppercase tracking-widest text-text-muted">
                      {project.status}
                    </span>
                  )}
                  {project.href && (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} live site`}
                      className="font-mono text-text-muted hover:text-accent transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      ↗
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      className="text-text-muted hover:text-accent transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <GitHubIcon />
                    </a>
                  )}
                </div>
              </header>
              <p className="mt-1 font-mono text-xs uppercase tracking-widest text-text-muted">
                {project.role}
              </p>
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

          return (
            <div key={project.title}>
              {inner}
            </div>
          );
        })}
      </div>
    </section>
  );
}
