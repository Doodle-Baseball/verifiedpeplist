import type { Metadata } from 'next';
import Link from 'next/link';
import { PriceMgCalculator } from '@/components/tools/price-mg-calculator';
import { ArrowRightIcon, DocumentIcon, ListIcon, ShieldCheckIcon, TagIcon } from '@/components/icons/icons';
import { staticSeoPage } from '@/config/seo-pages';
import { pageMetadata } from '@/lib/seo-defaults';
import { getSeoOverride, withSeo } from '@/lib/seo';
import { PageFaqSection } from '@/components/faq/page-faq-section';
import { RESEARCH_USE_NOTICE } from '@/config/site';
import { PageSeo } from '@/components/seo/page-seo';
import { BuyPeptidesSection } from '@/components/tools/buy-peptides-section';

const PAGE = staticSeoPage('/tools/price-per-mg');

/** One panel, heading and body treatment for every explainer below the calculator. */
const PANEL_CLASS = 'rounded-panel border border-line bg-surface-raised p-6 shadow-card sm:p-8';
const EYEBROW_CLASS =
  'inline-flex items-center gap-2 rounded-pill border-2 border-coupon bg-gradient-to-b from-accent to-accent-strong px-3.5 py-1.5 font-mono text-micro font-black uppercase tracking-wider text-white shadow-card';
const HEADING_CLASS = 'mt-4 text-2xl font-black leading-tight tracking-tight text-content sm:text-3xl';
const TEXT_CLASS = 'text-sm leading-7 text-muted';

const COMPARE_LINKS: { href: string; label: string; title: string; icon: React.ReactNode }[] = [
  { href: '/supplier', label: 'Browse all suppliers', title: 'Every listed supplier', icon: <ListIcon className="h-5 w-5" /> },
  { href: '/price-checker', label: 'Compare by compound', title: 'Side-by-side pricing', icon: <TagIcon className="h-5 w-5" /> },
  { href: '/coas', label: 'Listings with lab reports', title: 'COA test reports', icon: <DocumentIcon className="h-5 w-5" /> },
];

export async function generateMetadata(): Promise<Metadata> {
  return withSeo(PAGE.path, pageMetadata(PAGE));
}

// The "Buy peptides" rail shows live prices, so the page is re-rendered on the
// same window as the other price pages rather than frozen at build time.
export const revalidate = 1800;

export default async function PricePerMgToolPage() {
  const seo = await getSeoOverride(PAGE.path);
  return (
    <div className="relative overflow-hidden">
      <div className="mx-auto max-w-shell px-4 pt-14">
        <PageSeo seo={PAGE} />

        <section className="mx-auto max-w-3xl text-center">
          <span className="animate-fade-up inline-flex items-center gap-2 rounded-pill border-2 border-coupon bg-gradient-to-b from-accent to-accent-strong px-4 py-2 font-mono text-micro font-black uppercase tracking-wider text-white shadow-card">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-coupon opacity-70 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-coupon" />
            </span>
            Free tool
          </span>
          <h1 className="animate-fade-up animate-delay-100 mx-auto mt-6 text-3xl font-black leading-tight tracking-tight text-content sm:text-4xl lg:text-5xl">
            {seo?.h1 ? (
              seo.h1
            ) : (
              <>
                Peptide price per mg <span className="text-accent">calculator</span>
              </>
            )}
          </h1>
          <p className="animate-fade-up animate-delay-200 mx-auto mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg">
            Turn any vial price into a true cost per milligram and cost per dose, so vial sizes, multipacks
            and suppliers can be compared on equal footing instead of by sticker price alone.
          </p>
        </section>

        <section className="mt-12">
          <PriceMgCalculator />
          <p className="mx-auto mt-5 flex max-w-3xl items-start gap-3 rounded-card border border-warn/35 bg-warn/5 px-5 py-4 text-xs leading-6 text-content sm:text-sm">
            <ShieldCheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-warn" />
            <span>{RESEARCH_USE_NOTICE}</span>
          </p>
        </section>

        <section aria-labelledby="cost-per-mg-heading" className={`mt-12 ${PANEL_CLASS}`}>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-10">
            <div>
              <span className={EYEBROW_CLASS}>The formula</span>
              <h2 id="cost-per-mg-heading" className={HEADING_CLASS}>
                How to calculate peptide cost <span className="text-accent">per mg</span>
              </h2>
            </div>
            <div className="lg:col-span-2">
              <p className={TEXT_CLASS}>
                Cost per mg is the total price divided by the total milligrams you receive. Everything else
                on this site is built on that one division.
              </p>
              <p className="mt-4 rounded-card border-2 border-coupon bg-gradient-to-b from-accent to-accent-strong px-5 py-4 text-center font-mono text-sm font-black text-white shadow-card sm:text-base">
                cost per mg = (price + shipping) ÷ (vial mg × vials)
              </p>
              <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  { term: 'Two 10 mg vials', detail: '$80 each, so $160 for 20 mg' },
                  { term: 'Add $10 shipping', detail: '$170 for 20 mg, or $8.50 per mg' },
                  { term: 'Without shipping', detail: '$160 for 20 mg, or $8.00 per mg' },
                ].map((step) => (
                  <div key={step.term} className="rounded-card border border-line bg-surface p-4">
                    <dt className="font-mono text-micro font-black uppercase tracking-wider text-accent-strong">
                      {step.term}
                    </dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-muted">{step.detail}</dd>
                  </div>
                ))}
              </dl>
              <p className={`mt-4 ${TEXT_CLASS}`}>
                That 50 cents a milligram is the difference shipping makes on one order. Enter your own
                numbers above to compare two listings properly.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="compare-heading" className={`mt-8 ${PANEL_CLASS}`}>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-10">
            <div>
              <span className={EYEBROW_CLASS}>Next step</span>
              <h2 id="compare-heading" className={HEADING_CLASS}>
                Compare against real <span className="text-accent">listings</span>
              </h2>
              <p className={`mt-4 ${TEXT_CLASS}`}>
                A figure on its own means little. See how your price sits against what suppliers are actually
                charging right now.
              </p>
            </div>
            {/* Hover changes the edge and shadow only. A transform here would move
                each card out from under the pointer and lose the click. */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-2">
              {COMPARE_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group flex flex-col rounded-card border border-line bg-surface p-5 shadow-card transition-[border-color,box-shadow] duration-200 hover:border-accent/50 hover:shadow-lift"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-chip border-2 border-coupon bg-gradient-to-b from-accent to-accent-strong text-white shadow-card">
                    {link.icon}
                  </span>
                  <span className="mt-4 block font-mono text-micro font-black uppercase tracking-wider text-faint">
                    {link.label}
                  </span>
                  <span className="mt-1.5 block text-base font-black leading-snug text-content transition-colors group-hover:text-accent-strong">
                    {link.title}
                  </span>
                  <ArrowRightIcon className="mt-4 h-4 w-4 text-accent-strong transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Why the figure is worth having, then what it cannot tell you. The
            two belong side by side: the second is the caveat on the first. */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          <section aria-labelledby="why-heading" className={PANEL_CLASS}>
            <span className={EYEBROW_CLASS}>Why it matters</span>
            <h2 id="why-heading" className={HEADING_CLASS}>
              Why price per mg <span className="text-accent">matters</span>
            </h2>
            <span aria-hidden="true" className="mt-5 block h-px w-full bg-line" />
            <p className={`mt-5 ${TEXT_CLASS}`}>
              A 5 mg vial at $45 and a 10 mg vial at $80 look like different deals until the price is divided
              by the milligrams: the first works out to $9 per mg, the second to $8 per mg. The dearer vial
              is the cheaper product.
            </p>
            <p className={`mt-3 ${TEXT_CLASS}`}>
              Larger vials usually win on cost per mg, but pricing tiers, coupons and shipping can reverse
              the ranking. Run the numbers for each listing rather than assuming.
            </p>
          </section>

          <section aria-labelledby="limits-heading" className={PANEL_CLASS}>
            <span className={EYEBROW_CLASS}>Limits</span>
            <h2 id="limits-heading" className={HEADING_CLASS}>
              What it does <span className="text-accent">not</span> tell you
            </h2>
            <span aria-hidden="true" className="mt-5 block h-px w-full bg-line" />
            <p className={`mt-5 ${TEXT_CLASS}`}>
              Price per mg compares quantity for money, and nothing else. It does not show purity, whether
              anything has been tested, or whether the item is in stock, and it only accounts for shipping if
              you add it yourself.
            </p>
            <p className={`mt-3 ${TEXT_CLASS}`}>
              A low cost per milligram is only worth having if the product is what the{' '}
              <Link href="/supplier" className="font-bold text-brand hover:underline">
                supplier
              </Link>{' '}
              says it is. Check for a batch-specific certificate in the published{' '}
              <Link href="/coas" className="font-bold text-brand hover:underline">
                lab reports
              </Link>{' '}
              before you decide. Research use only.
            </p>
          </section>
        </div>
      </div>

      {/* Outside the page container so the product rail runs the full width of the screen. */}
      <BuyPeptidesSection supplierSlug="disguised-alpha" className="mt-14" />

      <div className="mx-auto max-w-shell px-4 pb-14">
        <PageFaqSection path="/tools/price-per-mg" className="mt-14" />
      </div>
    </div>
  );
}
