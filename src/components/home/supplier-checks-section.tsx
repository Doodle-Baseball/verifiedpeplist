import Link from 'next/link';
import { ArrowRightIcon } from '@/components/icons/icons';
import { cn } from '@/lib/cn';
import {
  HOME_CARD_CLASS,
  HOME_CARD_TEXT_CLASS,
  HOME_CARD_TITLE_CLASS,
  HOME_CTA_CLASS,
  HOME_EYEBROW_CLASS,
  HOME_HEADING_CLASS,
  HOME_PANEL_CLASS,
  HOME_TEXT_CLASS,
} from '@/components/home/home-section-styles';

/** The four things a supplier profile lets you check, each stated as what it answers. */
const CHECKS: readonly { title: string; detail: string }[] = [
  {
    title: 'Listings and prices',
    detail:
      'The compounds and vial sizes listed for each supplier, so the same compound can be compared across vendors.',
  },
  {
    title: 'Certificates of analysis',
    detail: 'Available COA references, and the laboratory information reported in those documents.',
  },
  {
    title: 'Coupons and discounts',
    detail: 'Published codes and promotional offers, with eligibility and expiry to confirm at the supplier.',
  },
  {
    title: 'Supplier information',
    detail: 'The profile itself, and a link through to the supplier’s own site for anything it does not cover.',
  },
];

/**
 * The supplier directory, framed as the questions it answers rather than as a
 * feature list. Sits below the compound grid, where a visitor who has found a
 * price starts asking who is selling it.
 */
export function SupplierChecksSection({ className }: { className?: string }) {
  return (
    <section aria-labelledby="supplier-checks-heading" className={cn(HOME_PANEL_CLASS, className)}>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-10">
        <div>
          <span className={HOME_EYEBROW_CLASS}>Suppliers</span>
          <h2 id="supplier-checks-heading" className={HOME_HEADING_CLASS}>
            Compare research peptide <span className="text-accent">suppliers</span>
          </h2>
          <p className={cn('mt-4', HOME_TEXT_CLASS)}>
            Choosing a supplier takes more than comparing prices. Which compounds it lists, what product detail it
            gives, and whether it publishes laboratory documents all count, so the directory gathers them in one
            place.
          </p>
          <Link href="/supplier" className={cn('mt-6', HOME_CTA_CLASS)}>
            Explore suppliers
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
        <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-2">
          {CHECKS.map((check) => (
            <div key={check.title} className={HOME_CARD_CLASS}>
              <dt className={HOME_CARD_TITLE_CLASS}>{check.title}</dt>
              <dd className={HOME_CARD_TEXT_CLASS}>{check.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
