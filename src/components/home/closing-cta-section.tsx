import Link from 'next/link';
import { ArrowRightIcon } from '@/components/icons/icons';
import { site } from '@/config/site';
import { cn } from '@/lib/cn';
import { HOME_EYEBROW_CLASS, HOME_HEADING_CLASS, HOME_TEXT_CLASS } from '@/components/home/home-section-styles';

/**
 * The closing call to action, with the scope-of-service line directly beneath
 * it. The disclaimer sits here rather than only in the footer because this is
 * the last thing read before someone follows a link out to a supplier.
 */
export function ClosingCtaSection({ className }: { className?: string }) {
  return (
    <section
      aria-labelledby="closing-cta-heading"
      className={cn(
        'relative overflow-hidden rounded-panel border border-accent/25 bg-accent-tint p-6 shadow-card sm:p-8',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 hidden h-56 w-56 rounded-full bg-accent/15 blur-3xl"
      />
      <div className="relative grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-10">
        <div>
          <span className={HOME_EYEBROW_CLASS}>One place</span>
          <h2 id="closing-cta-heading" className={HOME_HEADING_CLASS}>
            Compare research peptide prices in <span className="text-accent">one place</span>
          </h2>
        </div>
        <div className="space-y-5 lg:col-span-2">
          <p className={HOME_TEXT_CLASS}>
            Spend less time working through separate supplier catalogues. Compare the prices that are listed
            today, read the supplier profiles behind them, check the published certificates and pick up any code
            that is running.
          </p>
          <Link
            href="#compare"
            className="inline-flex items-center gap-2 rounded-pill bg-brand px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-white shadow-card transition-colors hover:bg-brand-strong"
          >
            Start comparing prices
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
          <p className="border-t border-accent/20 pt-5 text-xs leading-6 text-muted">
            {site.name} provides informational research tools and supplier listings. It does not give medical
            advice, endorse any product for human use, or independently guarantee supplier claims, laboratory
            results, prices or availability. Listed compounds are for laboratory research only.
          </p>
        </div>
      </div>
    </section>
  );
}
