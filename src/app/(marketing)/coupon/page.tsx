import type { Metadata } from 'next';
import { site } from '@/config/site';
import { staticSeoPage } from '@/config/seo-pages';
import { pageMetadata } from '@/lib/seo-defaults';
import { getSeoOverride, withSeo } from '@/lib/seo';
import { getAllOffers, getSuppliers } from '@/lib/repository';
import { CouponBrowser, type CouponVendor } from '@/components/coupons/coupon-browser';
import { CopyIcon, ShieldCheckIcon, StarIcon, TagIcon } from '@/components/icons/icons';
import { PageFaqSection } from '@/components/faq/page-faq-section';
import { PageSeo } from '@/components/seo/page-seo';
import { compareCouponVendors, DEFAULT_COUPON_SORT } from '@/components/coupons/coupon-sort';
import { couponPagePath } from '@/lib/coupon-pages';
import { ThemedHeading } from '@/components/coupons/themed-heading';

const PAGE = staticSeoPage('/coupon');

export async function generateMetadata(): Promise<Metadata> {
  return withSeo(PAGE.path, pageMetadata(PAGE));
}

// Codes are edited in the admin, so this must not be a build-time snapshot.
// Rendering per request was the costly way to get that: the page reads the
// whole offer catalogue, and every visitor and crawler paid for a fresh scan.
// The vendor actions already revalidatePath('/coupon') on every edit, so a
// cached render is corrected the moment a code changes; the window only
// applies to edits made outside those actions.
export const revalidate = 1800;

/** The value that occurs most often; the lower one wins a tie. */
function mostCommon(values: readonly number[]): number {
  const counts = new Map<number, number>();
  for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
  return [...counts].sort((a, b) => b[1] - a[1] || a[0] - b[0])[0]![0];
}

/**
 * Using a code, in the order it happens. The saving is applied by the supplier,
 * so the last step is the visitor's own check rather than something we promise.
 */
const USE_STEPS: readonly { title: string; detail: string }[] = [
  {
    title: 'Copy the code',
    detail: 'Tap a code in the list above to copy it, and note the supplier it belongs to.',
  },
  {
    title: 'Open the supplier',
    detail: 'Follow the link to the supplier’s own site and add what you are comparing to the basket.',
  },
  {
    title: 'Paste it at checkout',
    detail: 'Enter the code in the discount or promo field. The supplier applies the saving, not us.',
  },
  {
    title: 'Check the total',
    detail: 'Confirm the lower total shows in your cart before you pay, along with any terms the code carries.',
  },
];

export default async function CouponsPage() {
  const [seo, suppliers, offers] = await Promise.all([
    getSeoOverride(PAGE.path),
    getSuppliers(),
    getAllOffers(),
  ]);

  // One pass over the catalogue rather than a count query per vendor card.
  const listingCounts = new Map<string, number>();
  const coaCounts = new Map<string, number>();
  for (const offer of offers) {
    listingCounts.set(offer.supplierSlug, (listingCounts.get(offer.supplierSlug) ?? 0) + 1);
    // A listing counts as documented only when there is a report we can open,
    // the same test the supplier directory uses for its "COAs published" stat.
    if (offer.coaUrl || offer.labReport?.reportUrl || offer.labReport?.labUrl) {
      coaCounts.set(offer.supplierSlug, (coaCounts.get(offer.supplierSlug) ?? 0) + 1);
    }
  }

  const vendors: CouponVendor[] = suppliers
    .filter((supplier) => supplier.coupon !== null)
    .map((supplier) => ({
      ...supplier,
      coupon: supplier.coupon!,
      listingCount: listingCounts.get(supplier.slug) ?? 0,
      coaCount: coaCounts.get(supplier.slug) ?? 0,
    }));
  // Worked out from the live codes, so the sentence never quotes a range that no longer exists.
  const percents = vendors.map((vendor) => vendor.coupon.percentOff);
  const discountSummary =
    percents.length > 1
      ? `The verified peptides coupon codes on this page range from ${Math.min(...percents)}% to ${Math.max(...percents)}% off, and ${mostCommon(percents)}% is the most common. `
      : '';
  const couponItems = [...vendors].sort(compareCouponVendors(DEFAULT_COUPON_SORT)).map((vendor) => ({
    name: vendor.name,
    url: couponPagePath(vendor.slug),
  }));

  return (
    <div className="relative overflow-hidden">

      <div className="mx-auto max-w-shell px-4 py-14">
        <PageSeo seo={PAGE} itemList={couponItems} />
        {/* Same gold-edged green pill as the Featured badge on supplier cards. */}
        <span className="inline-flex items-center gap-1.5 rounded-pill border-2 border-coupon bg-gradient-to-b from-accent to-accent-strong px-3.5 py-1.5 text-micro font-black uppercase tracking-wider text-white shadow-card">
          <StarIcon className="h-3 w-3 shrink-0 fill-current text-coupon drop-shadow-sm" />
          Coupons
        </span>
        {/* Black for the subject, brand green for the payload. The heading is
            usually an admin override, so the words are split at render time
            rather than hard-coded: an edit in /admin/seo keeps the colouring. */}
        <h1 className="mt-4 max-w-4xl text-3xl font-black leading-tight tracking-tight text-content sm:text-4xl lg:text-5xl">
          <ThemedHeading text={seo?.h1 ?? 'Supplier coupon codes'} />
        </h1>
        <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
          Every verified peptides coupon code we list for {vendors.length} research suppliers, each with its discount
          and the supplier it works at. Copy a code, then enter it at checkout
          {/* Laptop widths and up break here, so the two sentences split evenly over two lines. */}
          <br className="hidden xl:inline" /> on the supplier&rsquo;s site. {site.name} never takes the order or the
          payment.
        </p>

        {vendors.length === 0 ? (
          <p className="mt-10 rounded-card border border-dashed border-line p-10 text-center text-sm text-muted">
            No coupon codes are active right now. Check back soon.
          </p>
        ) : (
          <CouponBrowser vendors={vendors} totalSupplierCount={suppliers.length} />
        )}

        {/* Heading across the top, text full width below, so a short paragraph never sits
            beside a tall heading with empty space under it. Callout as in the supplier guide. */}
        <section className="mt-10 rounded-panel border border-line bg-surface-raised p-5 shadow-card sm:p-8">
          <div className="flex items-center gap-3 sm:gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-chip bg-coupon-tint text-coupon-ink">
              <TagIcon className="h-5 w-5" />
            </span>
            <h2 className="text-2xl font-black leading-tight text-content sm:text-3xl">
              Verified Peptides Coupon Codes and <span className="italic text-accent">Discount Codes</span>
            </h2>
          </div>
          <p className="mt-4 text-base leading-7 text-muted sm:text-lg sm:leading-8">
            {discountSummary}Most of these codes are sitewide, so they come off the whole basket rather than
            one product. Where a listing has no sale price of its own, the prices across {site.name} already
            have the code taken off, with the original price shown next to it. That way a price per mg
            comparison reflects what you would pay at checkout, not the sticker price.
          </p>
        </section>

        <section className="mt-10 rounded-panel border border-line bg-surface-raised p-5 shadow-card sm:p-8">
          <div className="flex items-center gap-3 sm:gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-chip bg-accent-tint text-accent-strong">
              <ShieldCheckIcon className="h-5 w-5" />
            </span>
            <h2 className="text-2xl font-black leading-tight text-content sm:text-3xl">
              How We Verify Each Peptides <span className="italic text-accent">Coupon Code</span>
            </h2>
          </div>
          <p className="mt-4 text-base leading-7 text-muted sm:text-lg sm:leading-8">
            Each code is stored on the supplier&rsquo;s record, and many of them are tied to {site.name}, so we
            may earn a commission when you use one. That never changes the order suppliers are ranked in.
            When we test a code, its coupon page shows the date of that check. A code without a date is one we
            list but haven&rsquo;t tested ourselves yet, so look for the saving in your cart before you pay.
          </p>
          <div className="mt-4 flex items-start gap-3 rounded-card border border-accent/25 bg-accent-tint p-4 sm:p-5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-chip bg-surface-raised text-accent-strong shadow-card">
              <TagIcon className="h-5 w-5" />
            </span>
            <p className="min-w-0 text-sm leading-7 text-content sm:text-base">
              Suppliers set their own codes and can change or end them without warning. Some come with a
              minimum order or apply only to new customers. If a code here stops working, tell us through the
              contact page and we&rsquo;ll check the listing again.
            </p>
          </div>
        </section>

        {/* The steps a code actually goes through, as an ordered list so the
            sequence survives without the styling. Same panel as the two above. */}
        <section
          aria-labelledby="how-to-use-heading"
          className="mt-10 rounded-panel border border-line bg-surface-raised p-5 shadow-card sm:p-8"
        >
          <div className="flex items-center gap-3 sm:gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-chip bg-accent-tint text-accent-strong">
              <CopyIcon className="h-5 w-5" />
            </span>
            <h2 id="how-to-use-heading" className="text-2xl font-black leading-tight text-content sm:text-3xl">
              How to Use a Verified Peptides <span className="italic text-accent">Coupon Code</span>
            </h2>
          </div>
          <ol className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {USE_STEPS.map((step, index) => (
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
        </section>

        <PageFaqSection path="/coupon" className="mt-14" />
      </div>
    </div>
  );
}
