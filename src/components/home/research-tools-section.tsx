import Link from 'next/link';
import { ArrowRightIcon } from '@/components/icons/icons';
import { cn } from '@/lib/cn';
import {
  HOME_CTA_CLASS,
  HOME_EYEBROW_CLASS,
  HOME_HEADING_CLASS,
  HOME_PANEL_CLASS,
  HOME_TEXT_CLASS,
} from '@/components/home/home-section-styles';

/**
 * The four calculators, each described by what it computes. None of them
 * recommends anything, and the wording keeps that distinction: they convert
 * figures, which is a different claim from advising on them.
 */
const TOOLS: readonly { href: string; name: string; detail: string }[] = [
  {
    href: '/tools/price-per-mg',
    name: 'Price per mg calculator',
    detail: 'Enter a price and a total milligram amount to get cost per mg, and compare listings of any size.',
  },
  {
    href: '/tools/calculator',
    name: 'Reconstitution calculator',
    detail:
      'Work out the concentration relationships between a vial, the water added and the units on a syringe.',
  },
  {
    href: '/tools/intranasal',
    name: 'Intranasal calculator',
    detail: 'Concentration, amount per actuation, actuations per bottle and the cost of each one.',
  },
  {
    href: '/tools/coa-reader',
    name: 'COA reader',
    detail: 'A field guide to the sections of a certificate and the terms a laboratory reports them in.',
  },
];

/**
 * The tools rail. Hover changes each card's edge and shadow only, never its
 * position: a transform drags the link out from under a stationary pointer and
 * the click is lost between mousedown and mouseup.
 */
export function ResearchToolsSection({ className }: { className?: string }) {
  return (
    <section aria-labelledby="research-tools-heading" className={cn(HOME_PANEL_CLASS, className)}>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-10">
        <div>
          <span className={HOME_EYEBROW_CLASS}>Free tools</span>
          <h2 id="research-tools-heading" className={HOME_HEADING_CLASS}>
            Peptide research <span className="text-accent">calculators</span>
          </h2>
          <p className={cn('mt-4', HOME_TEXT_CLASS)}>
            Four calculators for the arithmetic that comes up when comparing listings. Each one converts the
            figures you enter; none of them recommends an amount, a schedule or a route.
          </p>
          <Link href="/tools" className={cn('mt-6', HOME_CTA_CLASS)}>
            Explore all tools
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-2">
          {TOOLS.map((tool) => (
            <li key={tool.href}>
              <Link
                href={tool.href}
                className="group flex h-full flex-col rounded-card border border-line bg-surface p-4 shadow-card transition-[border-color,box-shadow] duration-200 hover:border-accent/50 hover:shadow-lift sm:p-5"
              >
                <span className="flex items-center gap-2 text-sm font-black text-content">
                  {tool.name}
                  <ArrowRightIcon className="h-3.5 w-3.5 shrink-0 text-accent opacity-0 transition-opacity group-hover:opacity-100" />
                </span>
                <span className="mt-2 text-sm leading-relaxed text-muted">{tool.detail}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
