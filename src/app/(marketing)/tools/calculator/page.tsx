import type { Metadata } from 'next';
import Link from 'next/link';
import { ReconstitutionCalculator } from '@/components/tools/reconstitution-calculator';
import { ReconstitutionChart } from '@/components/tools/reconstitution-chart';
import { ArrowRightIcon, ShieldCheckIcon, VialIcon } from '@/components/icons/icons';
import { staticSeoPage } from '@/config/seo-pages';
import { pageMetadata } from '@/lib/seo-defaults';
import { getSeoOverride, withSeo } from '@/lib/seo';
import { PageFaqSection } from '@/components/faq/page-faq-section';
import { BuyPeptidesSection } from '@/components/tools/buy-peptides-section';
import { getProducts } from '@/lib/repository';
import { cn } from '@/lib/cn';
import { AccentedHeading } from '@/components/ui/accented-heading';
import { PageSeo } from '@/components/seo/page-seo';

const PAGE = staticSeoPage('/tools/calculator');

// The "Buy peptides" rail shows live prices, so the page is re-rendered on the
// same window as the other price pages rather than frozen at build time.
export const revalidate = 1800;

/** One panel, eyebrow and heading treatment, shared with the price per mg page. */
const GUIDE_PANEL_CLASS = 'mt-8 rounded-panel border border-line bg-surface-raised p-6 shadow-card sm:p-8';
const EYEBROW_CLASS =
  'inline-flex items-center gap-2 rounded-pill border-2 border-coupon bg-gradient-to-b from-accent to-accent-strong px-3.5 py-1.5 font-mono text-micro font-black uppercase tracking-wider text-white shadow-card';
const GUIDE_HEADING_CLASS = 'mt-4 text-2xl font-black leading-tight tracking-tight text-content sm:text-3xl';
const GUIDE_TEXT_CLASS = 'text-sm leading-7 text-muted';
const FORMULA_CLASS =
  'rounded-card border-2 border-coupon bg-gradient-to-b from-accent to-accent-strong px-5 py-4 text-center font-mono text-sm font-black text-white shadow-card';
const INLINE_FORMULA_CLASS =
  'rounded-chip border border-accent/25 bg-accent-tint px-1.5 py-0.5 font-mono text-xs font-bold text-accent-strong';
const INLINE_LINK_CLASS = 'font-bold text-brand hover:underline';

/** Compounds linked from the "by compound" grid, in display order. */
const COMPOUND_SLUGS = [
  'retatrutide',
  'tirzepatide',
  'semaglutide',
  'bpc-157',
  'tb-500',
  'ghk-cu',
  'sermorelin',
  'tesamorelin',
  'mots-c',
  'nad',
];

/** The three modes, each phrased as the question it answers. */
const MODES: { mode: string; question: string; detail: string }[] = [
  {
    mode: 'Find units',
    question: 'I know the amount I want. What do I draw?',
    detail: 'Enter the vial size, the water you added and the amount you are after. Returns the units to draw.',
  },
  {
    mode: 'Find amount',
    question: 'I drew this many units. How much is that?',
    detail: 'Works the equation backwards, so a mark on the barrel becomes a figure in micrograms.',
  },
  {
    mode: 'Find BAC water',
    question: 'I want a round number of units. How much water?',
    detail: 'Solves for the water volume that makes your target land on an easy mark to read.',
  },
];

export async function generateMetadata(): Promise<Metadata> {
  return withSeo(PAGE.path, pageMetadata(PAGE));
}

export default async function ReconstitutionToolPage() {
  const [seo, products] = await Promise.all([getSeoOverride(PAGE.path), getProducts()]);
  // Only compounds that actually have a page are linked, so a removed compound
  // drops out of the grid instead of leaving a dead link.
  const compoundLinks = COMPOUND_SLUGS.flatMap((slug) => {
    const product = products.find((candidate) => candidate.slug === slug);
    return product ? [{ slug: product.slug, name: product.name }] : [];
  });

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
            3 calculation modes
          </span>
          {/* An admin-set H1 gets the same two-tone treatment as the built-in
              one, rather than rendering as flat black text. */}
          <h1 className="animate-fade-up animate-delay-100 mx-auto mt-6 text-3xl font-black leading-tight tracking-tight text-content sm:text-4xl lg:text-5xl">
            {seo?.h1 ? (
              <AccentedHeading text={seo.h1} />
            ) : (
              <>
                Peptide reconstitution <span className="text-accent">calculator.</span>
              </>
            )}
          </h1>
          <p className="animate-fade-up animate-delay-200 mx-auto mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg">
            Enter the peptide in the vial and the bacteriostatic water you add, and get the concentration
            plus the exact units to draw on a U-100 syringe. It solves in three directions, so whichever
            figure you are missing is the one it returns.
          </p>
        </section>

        <section className="mt-12">
          <ReconstitutionCalculator />
        </section>

        <section aria-labelledby="modes-heading" className={GUIDE_PANEL_CLASS}>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-10">
            <div>
              <span className={EYEBROW_CLASS}>Three modes</span>
              <h2 id="modes-heading" className={GUIDE_HEADING_CLASS}>
                Whichever figure you are <span className="text-accent">missing</span>
              </h2>
              <p className={cn('mt-4', GUIDE_TEXT_CLASS)}>
                One equation, rearranged three ways. Pick the mode by what you already know.
              </p>
            </div>
            <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-2">
              {MODES.map((item) => (
                <div key={item.mode} className="rounded-card border border-line bg-surface p-4 sm:p-5">
                  <dt className="font-mono text-micro font-black uppercase tracking-wider text-accent-strong">
                    {item.mode}
                  </dt>
                  <dd className="mt-2 text-sm font-black leading-snug text-content">{item.question}</dd>
                  <dd className="mt-2 text-sm leading-relaxed text-muted">{item.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section aria-labelledby="math-heading" className={GUIDE_PANEL_CLASS}>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-10">
            <div>
              <span className={EYEBROW_CLASS}>The formula</span>
              <h2 id="math-heading" className={GUIDE_HEADING_CLASS}>
                The maths, in <span className="text-accent">two steps</span>
              </h2>
              <p className={cn('mt-4', GUIDE_TEXT_CLASS)}>
                Worth knowing even with a calculator to hand: it is the only way to catch a figure that is
                off by a factor of ten.
              </p>
            </div>
            <div className="space-y-6 lg:col-span-2">
              <div>
                <p className="font-mono text-micro font-black uppercase tracking-wider text-faint">Step one</p>
                <p className={cn('mt-2', FORMULA_CLASS)}>concentration = vial (mg) ÷ BAC water (mL)</p>
                <p className={cn('mt-3', GUIDE_TEXT_CLASS)}>
                  A 10&nbsp;mg vial in 2&nbsp;mL of BAC water is 5&nbsp;mg/mL, which is
                  5,000&nbsp;mcg/mL. More water means a weaker solution and more units per amount, which is
                  what makes a small quantity easier to read off the barrel.
                </p>
              </div>
              <div>
                <p className="font-mono text-micro font-black uppercase tracking-wider text-faint">Step two</p>
                <p className={cn('mt-2', FORMULA_CLASS)}>units = (amount ÷ concentration) × 100</p>
                <p className={cn('mt-3', GUIDE_TEXT_CLASS)}>
                  Drawing 500&nbsp;mcg from that 5,000&nbsp;mcg/mL solution takes 0.1&nbsp;mL, which is 10
                  units. The 1&nbsp;mL, 0.5&nbsp;mL and 0.3&nbsp;mL barrels all use the same
                  100-units-per-mL scale; the smaller ones simply hold fewer units, spaced further apart.
                </p>
              </div>
              <p className={GUIDE_TEXT_CLASS}>
                <strong className="font-black text-content">The other two modes rearrange the same line:</strong>{' '}
                <code className={INLINE_FORMULA_CLASS}>amount = (units ÷ 100) × concentration</code> and{' '}
                <code className={INLINE_FORMULA_CLASS}>BAC water = vial (mcg) × units ÷ (amount × 100)</code>.
              </p>
              <p className="flex items-start gap-3 rounded-card border border-warn/35 bg-warn/5 px-4 py-3.5 text-xs leading-6 text-content">
                <ShieldCheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-warn" />
                <span>
                  Research use only. This tool converts units; it does not recommend amounts. Check the vial
                  size on the{' '}
                  <Link href="/coas" className={INLINE_LINK_CLASS}>
                    batch certificate of analysis
                  </Link>{' '}
                  for the product in hand, because the figure printed on a label is the one assumption the
                  arithmetic cannot check for you.
                </span>
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="chart-heading" className={GUIDE_PANEL_CLASS}>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-10">
            <div>
              <span className={EYEBROW_CLASS}>Quick reference</span>
              <h2 id="chart-heading" className={GUIDE_HEADING_CLASS}>
                Peptide reconstitution <span className="text-accent">chart</span>
              </h2>
              <p className={cn('mt-4', GUIDE_TEXT_CLASS)}>
                Concentration for the common vial sizes and water volumes, with what one unit on a U-100
                syringe holds in each case. Useful for a sanity check before you trust a number.
              </p>
            </div>
            <div className="min-w-0 lg:col-span-2">
              <ReconstitutionChart />
            </div>
          </div>
        </section>

        {compoundLinks.length > 0 ? (
          <section aria-labelledby="by-compound-heading" className={GUIDE_PANEL_CLASS}>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-10">
              <div>
                <span className={EYEBROW_CLASS}>By compound</span>
                <h2 id="by-compound-heading" className={GUIDE_HEADING_CLASS}>
                  Reconstitution by <span className="text-accent">compound</span>
                </h2>
                <p className={cn('mt-4', GUIDE_TEXT_CLASS)}>
                  The maths is identical for every lyophilised peptide; only the vial sizes change. Pick one
                  to see the sizes suppliers actually stock and what they currently cost.
                </p>
              </div>
              {/* Hover changes the edge and shadow only: a transform would move
                  each link out from under the pointer and lose the click. */}
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-2 xl:grid-cols-3">
                {compoundLinks.map((compound) => (
                  <li key={compound.slug}>
                    <Link
                      href={`/product/${compound.slug}`}
                      className="group flex items-center gap-3 rounded-card border border-line bg-surface p-4 shadow-card transition-[border-color,box-shadow] duration-200 hover:border-accent/50 hover:shadow-lift"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-chip border-2 border-coupon bg-gradient-to-b from-accent to-accent-strong text-white shadow-card">
                        <VialIcon className="h-4 w-4" />
                      </span>
                      <span className="min-w-0 flex-1 truncate text-base font-black text-content transition-colors group-hover:text-accent-strong">
                        {compound.name}
                      </span>
                      <ArrowRightIcon className="h-4 w-4 shrink-0 text-accent-strong transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        <section
          aria-labelledby="compare-heading"
          className="relative mt-8 overflow-hidden rounded-panel border border-accent/25 bg-accent-tint p-6 shadow-card sm:p-8"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 hidden h-56 w-56 rounded-full bg-accent/15 blur-3xl"
          />
          <div className="relative grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-10">
            <div>
              <span className={EYEBROW_CLASS}>Next step</span>
              <h2 id="compare-heading" className={GUIDE_HEADING_CLASS}>
                Now check what it <span className="text-accent">cost</span>
              </h2>
            </div>
            <p className={cn('self-center lg:col-span-2', GUIDE_TEXT_CLASS)}>
              Concentration tells you what is in the vial. It says nothing about whether you paid a fair
              price for it. Work out cost per milligram with the{' '}
              <Link href="/tools/price-per-mg" className={INLINE_LINK_CLASS}>
                price per mg calculator
              </Link>
              , see how that sits against live listings in the{' '}
              <Link href="/price-checker" className={INLINE_LINK_CLASS}>
                price checker
              </Link>
              , and read the batch{' '}
              <Link href="/coas" className={INLINE_LINK_CLASS}>
                lab reports
              </Link>{' '}
              before you commit to a supplier.
            </p>
          </div>
        </section>
      </div>

      {/* Outside the page container so the product rail runs the full width of the screen. */}
      <BuyPeptidesSection supplierSlug="disguised-alpha" className="mt-14" />

      <div className="mx-auto max-w-shell px-4 pb-14">
        <PageFaqSection path="/tools/calculator" className="mt-14" />
      </div>
    </div>
  );
}
