import Link from 'next/link';
import { site } from '@/config/site';
import { LISTED_PLAN_ID, formatPlanPrice, vendorListingPlan } from '@/config/vendor-listing';
import { InfoIcon, ShieldCheckIcon } from '@/components/icons/icons';

/** What a payment does and does not buy, in plain words. */
export function ListingDisclaimer() {
  const price = formatPlanPrice(vendorListingPlan(LISTED_PLAN_ID));
  return (
    <section data-reveal aria-labelledby="disclaimer-heading" className="mx-auto max-w-4xl rounded-panel border border-warn/40 bg-warn/10 p-7 sm:p-9">
      <h2 id="disclaimer-heading" className="flex items-center gap-2.5 text-xl font-black text-content">
        <InfoIcon className="h-5 w-5 shrink-0 text-warn" />
        What your payment does not buy
      </h2>
      <p className="mt-4 text-sm leading-7 text-content sm:text-base">
        Read this before you pay. Your {price} covers the listing described on this page and nothing beyond it.
        We guarantee no revenue, no traffic volume, no search ranking, no number of clicks and no sales.
        Anyone promising you those figures is guessing.
      </p>
      <p className="mt-3 text-sm leading-7 text-content sm:text-base">
        A listing also does not buy position. Your products are compared on cost per milligram exactly as you
        publish them, and where that places you is wherever the arithmetic puts you. We will not move you up,
        soften a comparison, or withhold a figure that makes a competitor look better. If your pricing is not
        competitive, the listing will show that, and we would rather tell you now than take your money and
        surprise you later.
      </p>
      <p className="mt-3 text-sm leading-7 text-content sm:text-base">
        Listings go live once our team has confirmed your payment and checked that your links and certificates
        resolve.
      </p>
    </section>
  );
}

/** Closing note: who we are, and the affiliate disclosure. */
export function ListingFootnote() {
  return (
    <p data-reveal className="mx-auto flex max-w-4xl gap-4 rounded-panel border border-line bg-surface-raised p-6 text-sm leading-7 text-muted shadow-card sm:p-8">
      <ShieldCheckIcon className="mt-1 h-5 w-5 shrink-0 text-accent" />
      <span>
        {site.name} is an independent price-comparison publisher. We manufacture, sell, store, ship and process
        payment for nothing: every purchase happens directly between a buyer and the supplier. Some
        outbound links are affiliate links, which means we may earn a commission at no extra cost to the buyer
        and with no effect on where a supplier ranks. The full{' '}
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
  );
}
