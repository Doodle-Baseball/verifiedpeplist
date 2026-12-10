import Link from 'next/link';
import { moreThanFloor, type CatalogueStats } from '@/lib/catalogue-stats';
import { cn } from '@/lib/cn';
import {
  HOME_EYEBROW_CLASS,
  HOME_HEADING_CLASS,
  HOME_LINK_CLASS,
  HOME_PANEL_CLASS,
  HOME_TEXT_CLASS,
} from '@/components/home/home-section-styles';

const number = new Intl.NumberFormat('en-US');

/** What the comparison lets you do, in the order a visitor works through it. */
const USES: readonly string[] = [
  'Compare research peptide prices across multiple suppliers.',
  'Check vial sizes and listed prices.',
  'Review the cost per milligram when product information allows.',
  'Explore supplier profiles and available COA references.',
  'Find listed coupon codes and supplier offers.',
  'Visit supplier websites to confirm current product information.',
];

/** "more than 1,900" rather than a figure that goes stale between crawls. */
function listingsLabel(listingCount: number): string {
  const floor = moreThanFloor(listingCount);
  return floor === null ? number.format(listingCount) : `${number.format(floor)}+`;
}

/**
 * Why a price comparison needs a common unit, with the live catalogue counts
 * beside it. A Server Component, so the copy is in the initial HTML, and the
 * counts are read from the catalogue rather than written into the page.
 */
export function ComparisonIntroSection({ stats, className }: { stats: CatalogueStats; className?: string }) {
  const figures: readonly { value: string; label: string }[] = [
    { value: number.format(stats.supplierCount), label: 'Suppliers compared' },
    { value: listingsLabel(stats.listingCount), label: 'Listings tracked' },
    { value: number.format(stats.compoundCount), label: 'Research compounds' },
  ];

  return (
    <section aria-labelledby="comparison-intro-heading" className={cn(HOME_PANEL_CLASS, className)}>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-10">
        <div>
          <span className={HOME_EYEBROW_CLASS}>Why per mg</span>
          <h2 id="comparison-intro-heading" className={HOME_HEADING_CLASS}>
            Research peptide price comparison, made <span className="text-accent">simple</span>
          </h2>
          <dl className="mt-6 grid grid-cols-3 gap-3 lg:grid-cols-1">
            {figures.map((figure) => (
              <div key={figure.label} className="rounded-card border border-line bg-surface p-3 text-center lg:text-left">
                <dt className="font-mono text-micro font-black uppercase tracking-wider text-faint">{figure.label}</dt>
                <dd className="mt-1 text-xl font-black text-content">{figure.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="space-y-4 lg:col-span-2">
          <p className={HOME_TEXT_CLASS}>
            Peptide prices vary by supplier, compound and vial size. Two listings may show different prices even
            when they contain the same amount of a compound. Comparing the price per milligram is what makes those
            differences legible.
          </p>
          <p className={HOME_TEXT_CLASS}>
            Every listing is gathered in one searchable place. Select a compound, review the suppliers that stock
            it, and compare their published prices and product details side by side.
          </p>
          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {USES.map((use) => (
              <li key={use} className="flex items-start gap-2.5 text-sm leading-6 text-muted">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{use}</span>
              </li>
            ))}
          </ul>
          <p className={HOME_TEXT_CLASS}>
            That means you can compare pricing without relying on the vial price alone. If you already have a
            listing in front of you, the{' '}
            <Link href="/tools/price-per-mg" className={HOME_LINK_CLASS}>
              price per mg calculator
            </Link>{' '}
            works out that one figure on its own.
          </p>
        </div>
      </div>
    </section>
  );
}
