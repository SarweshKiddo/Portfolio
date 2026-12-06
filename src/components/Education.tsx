import { EducationItem, LanguageItem } from '../data/portfolio';

interface EducationProps {
  education: EducationItem[];
  languages: LanguageItem[];
}

export function Education({ education, languages }: EducationProps) {
  if (education.length === 0 && languages.length === 0) return null;

  return (
    <section id="education" className="mx-auto max-w-[1280px] border-t border-border px-6 py-24 md:px-10 md:py-32">
      <div className="mb-14">
        <p className="editorial-label mb-4">Academic Background</p>
        <h2 className="section-heading text-foreground">Education.</h2>
      </div>

      {education.length > 0 && (
        <div className="divide-y divide-border border-y border-border">
          {education.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between gap-2 py-8 md:flex-row md:items-baseline md:gap-8"
            >
              <div>
                <h3 className="font-display text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                  {item.qualification}
                </h3>
                <p className="mt-1 text-base font-light text-muted-foreground">{item.institution}</p>
                {item.details && (
                  <p className="mt-2 text-sm font-light text-foreground/75">{item.details}</p>
                )}
              </div>
              <p className="shrink-0 text-xs font-medium uppercase tracking-[0.2em] text-primary">
                {item.dates}
              </p>
            </article>
          ))}
        </div>
      )}

      {languages.length > 0 && (
        <div className="mt-16">
          <p className="editorial-label mb-6">Languages</p>
          <div className="grid gap-6 border-y border-border py-6 sm:grid-cols-3">
            {languages.map((lang) => (
              <div key={lang.language} className="space-y-1">
                <p className="font-display text-lg font-semibold text-foreground">{lang.language}</p>
                <p className="text-sm font-light text-muted-foreground">{lang.proficiency}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
