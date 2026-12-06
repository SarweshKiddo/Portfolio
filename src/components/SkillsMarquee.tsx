import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useReducedMotion } from 'motion/react';

interface SkillsMarqueeProps {
  skills: string[];
}

export function SkillsMarquee({ skills }: SkillsMarqueeProps) {
  const [paused, setPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  if (skills.length === 0) return null;

  const isShortList = skills.length <= 4;
  const staticMode = Boolean(prefersReducedMotion) || isShortList;

  return (
    <section
      aria-label="Core competencies"
      className="relative border-y border-border bg-background py-5"
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-6 pb-3 md:px-10">
        <span className="editorial-label">Core Competencies</span>

        {!staticMode && (
          <button
            type="button"
            onClick={() => setPaused((prev) => !prev)}
            aria-pressed={paused}
            aria-label={paused ? 'Resume skills marquee' : 'Pause skills marquee'}
            className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:border-primary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {paused ? <Play className="h-3 w-3 text-primary" /> : <Pause className="h-3 w-3 text-primary" />}
            <span>{paused ? 'Play' : 'Pause'}</span>
          </button>
        )}
      </div>

      {staticMode ? (
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-x-8 gap-y-3 px-6 md:px-10">
          {skills.map((skill) => (
            <span
              key={skill}
              className="font-display text-lg font-semibold uppercase tracking-[0.04em] text-foreground/55 transition-opacity duration-200 hover:text-foreground md:text-2xl"
            >
              {skill}
            </span>
          ))}
        </div>
      ) : (
        <div className="overflow-hidden">
          <div className={`marquee-track items-center ${paused ? 'is-paused' : ''}`}>
            {[0, 1].map((dupIndex) => (
              <div
                key={dupIndex}
                aria-hidden={dupIndex === 1}
                className="flex shrink-0 items-center"
              >
                {skills.map((skill) => (
                  <span
                    key={`${dupIndex}-${skill}`}
                    className="mx-7 whitespace-nowrap font-display text-xl font-semibold uppercase tracking-[0.04em] text-foreground/55 transition-opacity duration-200 hover:text-foreground md:mx-10 md:text-2xl"
                  >
                    {skill}
                    <span className="ml-7 text-primary/60 md:ml-10" aria-hidden="true">
                      /
                    </span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
