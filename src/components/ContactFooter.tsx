import { ArrowUpRight, Mail, Phone, Download } from 'lucide-react';

interface ContactFooterProps {
  displayName: string;
  heading: string;
  invitation: string;
  email: string;
  phone: string;
  location: string;
  resumePdfUrl?: string;
  profiles: Array<{ label: string; href: string }>;
}

export function ContactFooter({
  displayName,
  heading,
  invitation,
  email,
  phone,
  location,
  resumePdfUrl,
  profiles,
}: ContactFooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <section id="contact" className="w-full bg-primary text-primary-foreground">
        <div className="mx-auto max-w-[1280px] px-6 py-24 md:px-10 md:py-32">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-primary-foreground/75">
            Contact & Availability · {location}
          </p>

          <h2 className="mt-5 max-w-4xl font-display text-[clamp(34px,5vw,72px)] font-extrabold leading-[0.98] tracking-[-0.03em]">
            {heading}
          </h2>

          <p className="mt-6 max-w-2xl text-lg font-normal leading-relaxed text-primary-foreground/85">
            {invitation}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${email}`}
              className="group inline-flex max-w-full items-center gap-2.5 rounded-full bg-primary-foreground px-5 py-3.5 text-[11px] font-medium uppercase tracking-[0.12em] text-foreground transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary sm:gap-3 sm:px-7 sm:py-4 sm:text-xs sm:tracking-[0.18em]"
            >
              <Mail className="h-4 w-4 shrink-0 text-primary" />
              <span className="min-w-0 break-all">{email}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={`tel:${phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-2.5 rounded-full border border-primary-foreground/35 px-6 py-4 text-xs font-medium uppercase tracking-[0.18em] text-primary-foreground transition-colors hover:border-primary-foreground hover:bg-primary-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground"
            >
              <Phone className="h-4 w-4" />
              <span>{phone}</span>
            </a>

            {resumePdfUrl && (
              <a
                href={resumePdfUrl}
                download="Sarweshwaran_R_Resume.pdf"
                className="inline-flex items-center gap-2.5 rounded-full border border-primary-foreground/35 px-6 py-4 text-xs font-medium uppercase tracking-[0.18em] text-primary-foreground transition-colors hover:border-primary-foreground hover:bg-primary-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground"
              >
                <Download className="h-4 w-4" />
                <span>Download résumé</span>
              </a>
            )}
          </div>
        </div>
      </section>

      <footer className="w-full border-t border-border bg-background py-10 text-foreground">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 px-6 md:flex-row md:items-center md:px-10">
          <div>
            <p className="font-display text-base font-semibold uppercase tracking-[0.12em]">
              {displayName}
            </p>
            <p className="mt-1 text-xs font-light text-muted-foreground">
              © {currentYear} {displayName}. All rights reserved.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            <a
              href={`mailto:${email}`}
              className="transition-colors hover:text-primary focus-visible:outline-none focus-visible:text-primary"
            >
              Email
            </a>
            <a
              href={`tel:${phone.replace(/\s+/g, '')}`}
              className="transition-colors hover:text-primary focus-visible:outline-none focus-visible:text-primary"
            >
              Phone
            </a>
            {profiles.map((profile) => (
              <a
                key={profile.href}
                href={profile.href}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-primary focus-visible:outline-none focus-visible:text-primary"
              >
                {profile.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
