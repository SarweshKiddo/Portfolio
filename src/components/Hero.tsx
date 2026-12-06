import { ArrowDownRight, Download } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

interface HeroProps {
  displayName: string;
  nameLines: [string, string];
  headline: string;
  careerDirection: string;
  location: string;
  heroSummary: string;
  portraitSrc: string;
  portraitAlt: string;
  resumePdfUrl?: string;
  primaryHref: string;
  primaryLabel: string;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function Hero({
  displayName,
  nameLines,
  headline,
  careerDirection,
  location,
  heroSummary,
  portraitSrc,
  portraitAlt,
  resumePdfUrl,
  primaryHref,
  primaryLabel,
}: HeroProps) {
  const prefersReducedMotion = useReducedMotion();

  const renderAnimatedLines = (isDecorative: boolean, clipLowerOnly: boolean) =>
    nameLines.map((line, index) => {
      const hiddenUpper = clipLowerOnly && index === 0;
      const delay = prefersReducedMotion ? 0 : index * 0.12;

      return (
        <span
          key={`${isDecorative ? 'fg' : 'bg'}-${line}`}
          className={`block overflow-hidden ${hiddenUpper ? 'select-none opacity-0' : ''}`}
        >
          <motion.span
            className={`block whitespace-nowrap ${
              isDecorative && index === 1
                ? '[text-shadow:0_4px_28px_rgba(10,10,10,0.9),0_1px_6px_rgba(10,10,10,0.95)]'
                : ''
            }`}
            initial={prefersReducedMotion ? { y: 0 } : { y: 120 }}
            animate={{ y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 1,
              delay,
              ease: EASE_EDITORIAL,
            }}
          >
            {line}
          </motion.span>
        </span>
      );
    });

  return (
    <section
      id="top"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden pt-[88px] pb-12 md:min-h-[760px] md:max-h-[1080px] md:pt-[96px] md:pb-14"
    >
      {/* Top editorial metadata bar */}
      <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-4 px-6 md:px-10">
        <p className="editorial-label">{headline}</p>
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
          {careerDirection} · {location}
        </p>
      </div>

      {/* Layered Name + Cut-Out Portrait Composition */}
      <div className="relative mx-auto my-auto flex w-full max-w-[1280px] flex-col items-center justify-center px-6 pt-8 md:px-10 md:pt-2">
        <div className="relative flex w-full flex-col items-start md:items-center">
          {/* Single semantic H1: stacked on mobile, z-0 behind portrait shoulders on tablet/desktop */}
          <h1
            aria-label={displayName}
            className="hero-display-text relative z-0 w-full text-left text-foreground md:absolute md:inset-x-0 md:top-[44%] md:text-center"
          >
            {renderAnimatedLines(false, false)}
          </h1>

          {/* z-10: Cut-out transparent portrait centered between lines on desktop, beneath name on mobile */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 1.2,
              delay: prefersReducedMotion ? 0 : 0.3,
              ease: EASE_EDITORIAL,
            }}
            className="pointer-events-none relative z-10 mt-6 flex w-full justify-center md:mt-0"
          >
            <img
              src={portraitSrc}
              alt={portraitAlt}
              className="h-[360px] w-auto max-w-none select-none object-contain object-bottom brightness-[0.84] contrast-[1.1] md:h-[clamp(440px,62vh,620px)]"
            />
          </motion.div>

          {/* z-20: Decorative copy clipped strictly to the lower line crossing in front of the chest */}
          <div
            aria-hidden="true"
            className="hero-display-text pointer-events-none hidden w-full text-center text-foreground md:absolute md:inset-x-0 md:top-[44%] md:z-20 md:block"
          >
            {renderAnimatedLines(true, true)}
          </div>
        </div>
      </div>

      {/* Bottom Summary + Primary Action + Résumé Download */}
      <div className="mx-auto mt-6 flex w-full max-w-[1280px] flex-col items-start justify-between gap-8 border-t border-border/80 px-6 pt-8 lg:flex-row lg:items-end md:px-10">
        <p className="max-w-2xl text-base font-light leading-relaxed text-foreground/90 md:text-[18px]">
          {heroSummary}
        </p>

        <div className="flex shrink-0 flex-wrap items-center gap-4">
          <a
            href={primaryHref}
            className="group inline-flex items-center gap-2.5 whitespace-nowrap rounded-full bg-primary px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-primary-foreground transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <span>{primaryLabel}</span>
            <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </a>

          {resumePdfUrl && (
            <a
              href={resumePdfUrl}
              download="Sarweshwaran_R_Resume.pdf"
              className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-border px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <Download className="h-4 w-4 text-primary" />
              <span>Download résumé</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
