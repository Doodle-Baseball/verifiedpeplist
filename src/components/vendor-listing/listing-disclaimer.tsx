import Link from 'next/link';
import { site } from '@/config/site';
import { LISTED_PLAN_ID, formatPlanPrice, vendorListingPlan } from '@/config/vendor-listing';
import { CloseIcon, InfoIcon, ShieldCheckIcon } from '@/components/icons/icons';

/** The three things suppliers most often assume a paid listing includes. */
const NOT_INCLUDED: readonly { title: string; detail: string }[] = [
  {
    title: 'No guaranteed results.',
    detail: 'No revenue, traffic, search ranking, click count or sales. Anyone quoting you those is guessing.',
  },
  {
    title: 'No position in the comparison.',
    detail:
      'Your products are ranked on cost per milligram exactly as you publish them. We will not move you up, soften a comparison, or leave out a figure that favours a competitor.',
  },
  {
    title: 'No protection from an honest listing.',
    detail:
      'If your pricing is not competitive, the page will show it. We would rather say so now than take your money and surprise you later.',
  },
];

/**
 * What a payment does and does not buy, with the independence note that used
 * to sit in a separate closing panel. Both make the same promise, so they are
 * read together or not at all.
 */
export function ListingDisclaimer() {
  const price = formatPlanPrice(vendorListingPlan(LISTED_PLAN_ID));
  return (
    <section data-reveal aria-labelledby="disclaimer-heading" className="mx-auto max-w-4xl">
      <div className="overflow-hidden rounded-panel border-2 border-danger/35 bg-danger/5 shadow-card">
        <div className="flex items-center gap-3 border-b-2 border-danger/25 bg-danger/10 px-7 py-5 sm:px-9">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-chip bg-danger text-white shadow-card">
            <InfoIcon className="h-5 w-5" />
          </span>
          <h2 id="disclaimer-heading" className="text-lg font-black tracking-tight text-danger sm:text-xl">
            What your payment does not buy
          </h2>
        </div>
        <div className="px-7 py-6 sm:px-9 sm:py-7">
          <p className="text-sm leading-7 text-content">
            Read this before you pay. Your {price} covers the listing described on this page, and nothing
            beyond it.
          </p>
          <ul className="mt-5 space-y-3">
            {NOT_INCLUDED.map((item) => (
              <li key={item.title} className="flex gap-3">
                <CloseIcon className="mt-1 h-4 w-4 shrink-0 text-danger" />
                <span className="text-sm leading-relaxed text-content">
                  <span className="font-black">{item.title}</span> {item.detail}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-6 flex gap-4 rounded-panel border border-line bg-surface-raised p-6 text-sm leading-7 text-muted shadow-card sm:p-8">
        <ShieldCheckIcon className="mt-1 h-5 w-5 shrink-0 text-accent" />
        <span>
          {site.name} is an independent price-comparison publisher. We manufacture, sell, store, ship and
          process payment for nothing: every purchase happens directly between a buyer and the supplier. Some
          outbound links are affiliate links, which means we may earn a commission at no extra cost to the
          buyer and with no effect on where a supplier ranks. The full{' '}
          <Link href="/disclaimer" className="font-semibold text-accent hover:underline">
            legal disclaimer
          </Link>
          ,{' '}
          <Link href="/terms" className="font-semibold text-accent hover:underline">
            terms of service
          </Link>{' '}
          and{' '}
          <Link href="/privacy" className="font-semibold text-accent hover:underline">
            privacy policy
          </Link>{' '}
          set out the rest.
        </span>
      </p>
    </section>
  );
}
