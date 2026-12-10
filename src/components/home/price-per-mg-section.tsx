import Link from 'next/link';
import { ArrowRightIcon } from '@/components/icons/icons';
import { cn } from '@/lib/cn';
import {
  HOME_CTA_CLASS,
  HOME_EYEBROW_CLASS,
  HOME_HEADING_CLASS,
  HOME_LINK_CLASS,
  HOME_PANEL_CLASS,
  HOME_TEXT_CLASS,
} from '@/components/home/home-section-styles';

/**
 * Worked arithmetic, not supplier prices: three sizes chosen so the cheapest
 * vial is the dearest per milligram. Labelled as illustrative wherever it is
 * shown, because a figure on this site that looks like a price will be read as
 * one.
 */
const WORKED_EXAMPLE: readonly { size: string; price: string; perMg: string }[] = [
  { size: '5 mg', price: '$35', perMg: '$7.00' },
  { size: '10 mg', price: '$50', perMg: '$5.00' },
  { size: '20 mg', price: '$80', perMg: '$4.00' },
];

/**
 * Why cost per milligram is the unit this site ranks on. The table is a real
 * <table> with header scopes, which is what screen readers and search engines
 * both read a price table by.
 */
export function PricePerMgSection({ className }: { className?: string }) {
  return (
    <section aria-labelledby="price-per-mg-heading" className={cn(HOME_PANEL_CLASS, className)}>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-10">
        <div>
          <span className={HOME_EYEBROW_CLASS}>The unit</span>
          <h2 id="price-per-mg-heading" className={HOME_HEADING_CLASS}>
            Understand peptide prices <span className="text-accent">per milligram</span>
          </h2>
          <p className={cn('mt-4', HOME_TEXT_CLASS)}>
            A lower vial price does not always mean a lower cost for the same quantity of peptide. Price per
            milligram gives listings of different sizes a common unit: divide the listed price by the total
            milligrams in the product.
          </p>
          <Link href="/tools/price-per-mg" className={cn('mt-6', HOME_CTA_CLASS)}>
            Open the calculator
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
        <div className="min-w-0 space-y-4 lg:col-span-2">
          <div className="overflow-x-auto rounded-card border border-line">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="border-b border-line bg-surface px-4 py-3 text-left font-mono text-micro font-black uppercase tracking-wider text-faint">
                Illustrative only: worked arithmetic, not supplier prices
              </caption>
              <thead>
                <tr className="bg-surface">
                  <th scope="col" className="px-4 py-3 font-black text-content">
                    Vial size
                  </th>
                  <th scope="col" className="px-4 py-3 font-black text-content">
                    Listed price
                  </th>
                  <th scope="col" className="px-4 py-3 font-black text-content">
                    Price per mg
                  </th>
                </tr>
              </thead>
              <tbody>
                {WORKED_EXAMPLE.map((row, index) => (
                  <tr key={row.size} className="border-t border-line">
                    <th scope="row" className="px-4 py-3 font-bold text-content">
                      {row.size}
                    </th>
                    <td className="px-4 py-3 text-muted">{row.price}</td>
                    <td
                      className={cn(
                        'px-4 py-3 font-mono font-black',
                        index === WORKED_EXAMPLE.length - 1 ? 'text-accent-strong' : 'text-content',
                      )}
                    >
                      {row.perMg}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={HOME_TEXT_CLASS}>
            The 20&nbsp;mg listing has the lowest price per milligram here, even though it has the highest total
            price. That inversion is the whole reason this site ranks on cost per mg rather than on the number
            printed on the product page.
          </p>
          <p className="rounded-card border border-warn/35 bg-warn/5 px-4 py-3.5 text-xs leading-6 text-content">
            Price per milligram compares cost and nothing else. It does not establish purity, identity, quality or
            suitability for any use. Review the supplier&rsquo;s own documentation and the batch{' '}
            <Link href="/coas" className={HOME_LINK_CLASS}>
              lab reports
            </Link>{' '}
            separately.
          </p>
        </div>
      </div>
    </section>
  );
}
