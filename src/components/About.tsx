import { FocusArea } from '../data/portfolio';

interface AboutProps {
  preferredName: string;
  paragraphs: string[];
  focusAreas: FocusArea[];
  portraitSrc?: string;
  portraitAlt?: string;
}

export function About({
  preferredName,
  paragraphs,
  focusAreas,
  portraitSrc,
  portraitAlt,
}: AboutProps) {
  return (
    <section id="about" className="mx-auto max-w-[1280px] px-6 py-24 md:px-10 md:py-32">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
        <div className={portraitSrc ? 'lg:col-span-7' : 'lg:col-span-12'}>
          <p className="editorial-label mb-4">Profile & Direction</p>
          <h2 className="section-heading text-foreground">About {preferredName}.</h2>

          <div className="mt-8 space-y-6 text-foreground/85">
            {paragraphs.map((paragraph, idx) => (
              <p key={idx} className="max-w-2xl leading-[1.75]">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {portraitSrc && (
          <div className="lg:col-span-5">
            <figure className="overflow-hidden border border-border bg-card">
              <img
                src={portraitSrc}
                alt={portraitAlt ?? `Portrait of ${preferredName}`}
                loading="lazy"
                className="aspect-[4/4.3] w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
              />
              <figcaption className="flex items-center justify-between border-t border-border px-5 py-3.5 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                <span>{preferredName}</span>
                <span className="text-primary">Accounts · SAP · Ops</span>
              </figcaption>
            </figure>
          </div>
        )}
      </div>

      {focusAreas.length > 0 && (
        <div className="mt-16 grid gap-8 border-t border-border pt-12 md:grid-cols-3 md:gap-10">
          {focusAreas.slice(0, 3).map((area) => (
            <article key={area.index} className="space-y-3">
              <p className="editorial-label">{area.index}</p>
              <h3 className="font-display text-xl font-semibold tracking-tight text-foreground">
                {area.title}
              </h3>
              <p className="text-base font-light leading-relaxed text-muted-foreground">
                {area.description}
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
