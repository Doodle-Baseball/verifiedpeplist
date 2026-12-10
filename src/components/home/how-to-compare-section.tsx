import { cn } from '@/lib/cn';
import {
  HOME_EYEBROW_CLASS,
  HOME_HEADING_CLASS,
  HOME_PANEL_CLASS,
  HOME_TEXT_CLASS,
} from '@/components/home/home-section-styles';

/** The four steps, in the order a visitor actually takes them. */
const STEPS: readonly { title: string; detail: string }[] = [
  {
    title: 'Choose a compound',
    detail: 'Start with what you are researching and open its comparison page to see the live listings.',
  },
  {
    title: 'Review the prices',
    detail: 'Compare listed prices and vial sizes, and read cost per mg to see what the size difference is worth.',
  },
  {
    title: 'Check what backs it',
    detail: 'Open the supplier profile, look for a published certificate, and check for an active code.',
  },
  {
    title: 'Confirm at the supplier',
    detail: 'Follow the link to check the current price, stock, documentation and terms before you order.',
  },
];

/**
 * How to use the site, as four steps. Numbered with an ordered list so the
 * sequence survives without the styling, and the count is not written twice.
 */
export function HowToCompareSection({ className }: { className?: string }) {
  return (
    <section aria-labelledby="how-to-compare-heading" className={cn(HOME_PANEL_CLASS, className)}>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-10">
        <div>
          <span className={HOME_EYEBROW_CLASS}>How it works</span>
          <h2 id="how-to-compare-heading" className={HOME_HEADING_CLASS}>
            How to compare peptide prices <span className="text-accent">here</span>
          </h2>
          <p className={cn('mt-4', HOME_TEXT_CLASS)}>
            The site organises the research. The supplier remains responsible for its own product information and
            for any transaction you make with it.
          </p>
        </div>
        <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-2">
          {STEPS.map((step, index) => (
            <li key={step.title} className="flex gap-4 rounded-card border border-line bg-surface p-4 sm:p-5">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-chip border-2 border-coupon bg-gradient-to-b from-accent to-accent-strong font-mono text-sm font-black text-white shadow-card"
              >
                {index + 1}
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-black text-content">{step.title}</span>
                <span className="mt-1.5 block text-sm leading-relaxed text-muted">{step.detail}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
