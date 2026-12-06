import { ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '../data/portfolio';

interface ProjectsProps {
  items: ProjectItem[];
}

export function Projects({ items }: ProjectsProps) {
  if (items.length === 0) return null;

  return (
    <section id="projects" className="mx-auto max-w-[1280px] border-t border-border px-6 py-24 md:px-10 md:py-32">
      <div className="mb-14">
        <p className="editorial-label mb-4">Selected Work</p>
        <h2 className="section-heading text-foreground">Projects.</h2>
      </div>

      <div className="grid gap-10 md:grid-cols-2">
        {items.map((project) => {
          const hasLink = Boolean(project.linkUrl);

          return (
            <article
              key={project.id}
              data-cursor={hasLink ? 'view' : undefined}
              data-cursor-label={hasLink ? 'View' : undefined}
              className="group flex flex-col justify-between border border-border bg-card p-8"
            >
              <div>
                {project.image && (
                  <div className="mb-6 overflow-hidden border border-border">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
                    />
                  </div>
                )}

                <h3 className="font-display text-2xl font-semibold tracking-tight text-foreground">
                  {project.title}
                </h3>

                <p className="mt-3 text-base font-light text-muted-foreground">{project.problem}</p>
                <p className="mt-3 text-base font-light text-foreground/85">{project.contribution}</p>

                {project.outcome && (
                  <p className="mt-3 text-sm font-normal text-primary">{project.outcome}</p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="border border-border px-2.5 py-1 text-[11px] uppercase tracking-[0.16em] text-muted-foreground"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                {hasLink && project.linkUrl && (
                  <a
                    href={project.linkUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.18em] text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <span>{project.linkLabel ?? 'See project'}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
