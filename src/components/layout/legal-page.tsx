import type { ReactNode } from 'react';
import Link from 'next/link';
import { site } from '@/config/site';
import { ArrowRightIcon, MailIcon, ShieldCheckIcon } from '@/components/icons/icons';
import { cn } from '@/lib/cn';
import { LegalContentsLink } from '@/components/layout/legal-contents-link';

export interface LegalSection {
  /** Anchor target, also used by the contents list. */
  id: string;
  heading: string;
  body: ReactNode;
}

/** Entrance delay per card, capped so a long page does not animate for seconds. */
const DELAY_CLASSES = ['', 'animate-delay-100', 'animate-delay-200', 'animate-delay-300'] as const;

function delayFor(index: number): string {
  return DELAY_CLASSES[Math.min(index, DELAY_CLASSES.length - 1)] ?? '';
}

export function LegalPage({
  eyebrow,
  title,
  titleAccent,
  updated,
  intro,
  sections,
  structuredData,
}: {
  eyebrow: string;
  title: string;
  /** Rendered after the title in the accent colour, e.g. a trailing word. */
  titleAccent?: string;
  updated: string;
  intro: ReactNode;
  sections: LegalSection[];
  /** The page's JSON-LD, from <PageSeo>. */
  structuredData?: ReactNode;
}) {
  return (
    <div className="relative overflow-hidden">

      <div className="mx-auto max-w-3xl px-4 py-14">
        {structuredData}
        <header className="animate-fade-up">
          {/* Same gold-edged green pill the rest of the site uses for a badge. */}
          <span className="inline-flex items-center gap-1.5 rounded-pill border-2 border-coupon bg-gradient-to-b from-accent to-accent-strong px-3.5 py-1.5 text-micro font-black uppercase tracking-wider text-white shadow-card">
            <ShieldCheckIcon className="h-3.5 w-3.5 shrink-0 text-coupon drop-shadow-sm" />
            {eyebrow}
          </span>

          <h1 className="mt-4 text-3xl font-black leading-none tracking-tight text-content sm:text-4xl">
            {title}
            {titleAccent ? <span className="text-brand"> {titleAccent}</span> : null}
          </h1>

          <p className="mt-4 inline-flex items-center gap-2 rounded-pill border border-line bg-surface-raised px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-muted">
            Last updated {updated}
          </p>

          <div className="mt-5 max-w-2xl space-y-2.5 text-sm leading-relaxed text-muted">{intro}</div>
        </header>

        <nav aria-label="On this page" className="animate-fade-up animate-delay-100 mt-8 rounded-card border border-line bg-surface-raised p-5 shadow-card sm:p-6">
          <h2 className="eyebrow">On this page</h2>
          <ol className="mt-3 grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-2">
            {sections.map((section, index) => (
              <li key={section.id}>
                <LegalContentsLink
                  targetId={section.id}
                  className="group flex items-baseline gap-2 rounded-chip py-1.5 text-sm font-semibold text-muted transition-colors hover:text-accent-strong"
                >
                  <span className="text-xs font-black tabular-nums text-faint transition-colors group-hover:text-accent">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {section.heading}
                </LegalContentsLink>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-8 space-y-4">
          {sections.map((section, index) => (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-heading`}
              // Focusable so a contents link can move focus here. Without a
              // fragment in the URL the browser will not do it for us, and a
              // keyboard user would otherwise stay at the top of the page.
              tabIndex={-1}
              // Border and shadow only on hover, never a transform: lifting a
              // card moves its own hover target and flickers under a resting
              // cursor, the same bug that was fixed on .btn-3d.
              className={cn(
                'animate-fade-up scroll-mt-24 rounded-card border border-line bg-surface-raised p-5 shadow-card sm:p-6',
                'transition-[border-color,box-shadow] duration-200 hover:border-accent/40 hover:shadow-lift',
                delayFor(index + 2),
              )}
            >
              <div className="flex items-start gap-3.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-chip bg-gradient-to-b from-accent to-accent-strong text-xs font-black tabular-nums text-white shadow-card">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0 flex-1">
                  <h2 id={`${section.id}-heading`} className="text-base font-black tracking-tight text-content sm:text-lg">
                    {section.heading}
                  </h2>
                  {/* Hairline between the heading and the prose: the sections
                      are long, and the eye needs a place to land. */}
                  <span aria-hidden="true" className="mt-3 block h-px w-full bg-line" />
                  {/* 14px is the floor for this page. Legal prose is the last
                      thing that should be hard to read, and anything smaller
                      fails ordinary readability on a long block of text. */}
                  <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted">
                    {section.body}
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>

        <section className="mt-10 rounded-card border border-brand/20 bg-brand-tint p-6 text-center sm:p-8">
          <h2 className="text-xl font-black text-content">Questions about this page?</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted">
            We read every message. Reach the {site.name} team and we will get back to you.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact"
              className="btn-3d inline-flex items-center gap-2 rounded-pill bg-brand px-5 py-2.5 text-sm font-bold text-surface transition-colors hover:bg-brand-strong"
            >
              Contact us
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <a
              href={`mailto:${site.contactEmail}`}
              className="inline-flex items-center gap-2 rounded-pill border border-line bg-surface-raised px-5 py-2.5 text-sm font-bold text-content transition-colors hover:border-accent hover:text-accent-strong"
            >
              <MailIcon className="h-4 w-4" />
              {site.contactEmail}
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
