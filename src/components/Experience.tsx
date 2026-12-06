import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ExperienceItem } from '../data/portfolio';

interface ExperienceProps {
  items: ExperienceItem[];
}

export function Experience({ items }: ExperienceProps) {
  const [hoveredPreview, setHoveredPreview] = useState<{
    src: string;
    alt: string;
    x: number;
    y: number;
  } | null>(null);

  if (items.length === 0) return null;

  return (
    <section id="experience" className="mx-auto max-w-[1280px] border-t border-border px-6 py-24 md:px-10 md:py-32">
      <div className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="editorial-label mb-4">Career History</p>
          <h2 className="section-heading text-foreground">Experience.</h2>
        </div>
        <p className="max-w-md text-sm font-light text-muted-foreground">
          Reverse-chronological record of SAP system operations, stock reconciliation, and inventory control.
        </p>
      </div>

      <div className="divide-y divide-border border-y border-border">
        {items.map((item) => {
          const isLinked = Boolean(item.projectUrl);

          const rowContent = (
            <div className="py-10 md:py-12">
              <div className="flex flex-col justify-between gap-3 md:flex-row md:items-baseline md:gap-8">
                <div className="flex items-center gap-3">
                  <h3
                    className={`font-display text-2xl font-semibold tracking-tight text-foreground transition-transform duration-300 md:text-3xl ${
                      isLinked ? 'group-hover:translate-x-[6px]' : ''
                    }`}
                  >
                    {item.role}
                  </h3>
                  {isLinked && (
                    <ArrowUpRight className="h-6 w-6 shrink-0 text-primary transition-transform duration-300 group-hover:translate-x-[10px]" />
                  )}
                </div>

                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-sm md:text-right">
                  <span className="font-normal text-foreground/90">
                    {item.organisation} · {item.location}
                  </span>
                  <span className="text-xs font-medium uppercase tracking-[0.18em] text-primary">
                    {item.dates}
                  </span>
                </div>
              </div>

              <ul className="mt-6 max-w-3xl space-y-3 text-base font-light leading-relaxed text-muted-foreground">
                {item.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex gap-3.5">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          );

          if (isLinked && item.projectUrl) {
            return (
              <a
                key={item.id}
                href={item.projectUrl}
                target={item.projectUrl.startsWith('#') ? undefined : '_blank'}
                rel={item.projectUrl.startsWith('#') ? undefined : 'noreferrer'}
                className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                onMouseMove={(event) => {
                  if (!item.previewImage) return;
                  setHoveredPreview({
                    src: item.previewImage,
                    alt: `${item.role} preview`,
                    x: event.clientX,
                    y: event.clientY,
                  });
                }}
                onMouseLeave={() => setHoveredPreview(null)}
              >
                {rowContent}
              </a>
            );
          }

          return <article key={item.id}>{rowContent}</article>;
        })}
      </div>

      {hoveredPreview && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed z-40 hidden w-56 overflow-hidden border border-border bg-card shadow-2xl md:block"
          style={{
            left: hoveredPreview.x + 20,
            top: hoveredPreview.y + 20,
          }}
        >
          <img src={hoveredPreview.src} alt={hoveredPreview.alt} className="h-36 w-full object-cover" />
        </div>
      )}
    </section>
  );
}
