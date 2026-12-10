import type { Metadata } from 'next';
import Link from 'next/link';
import { IntranasalCalculator } from '@/components/tools/intranasal-calculator';
import { IntranasalChart } from '@/components/tools/intranasal-chart';
import { ShieldCheckIcon } from '@/components/icons/icons';
import { staticSeoPage } from '@/config/seo-pages';
import { pageMetadata } from '@/lib/seo-defaults';
import { getSeoOverride, withSeo } from '@/lib/seo';
import { PageFaqSection } from '@/components/faq/page-faq-section';
import { BuyPeptidesSection } from '@/components/tools/buy-peptides-section';
import { cn } from '@/lib/cn';
import { AccentedHeading } from '@/components/ui/accented-heading';
import { PageSeo } from '@/components/seo/page-seo';

const PAGE = staticSeoPage('/tools/intranasal');

// The "Buy peptides" rail shows live prices, so the page is re-rendered on the
// same window as the other price pages rather than frozen at build time.
export const revalidate = 1800;

/** Panel, eyebrow, heading and formula treatments shared with the other tool pages. */
const GUIDE_PANEL_CLASS = 'mt-8 rounded-panel border border-line bg-surface-raised p-6 shadow-card sm:p-8';
const EYEBROW_CLASS =
  'inline-flex items-center gap-2 rounded-pill border-2 border-coupon bg-gradient-to-b from-accent to-accent-strong px-3.5 py-1.5 font-mono text-micro font-black uppercase tracking-wider text-white shadow-card';
const GUIDE_HEADING_CLASS = 'mt-4 text-2xl font-black leading-tight tracking-tight text-content sm:text-3xl';
const GUIDE_TEXT_CLASS = 'text-sm leading-7 text-muted';
const FORMULA_CLASS =
  'rounded-card border-2 border-coupon bg-gradient-to-b from-accent to-accent-strong px-5 py-4 text-center font-mono text-sm font-black text-white shadow-card';
const STEP_LABEL_CLASS = 'font-mono text-micro font-black uppercase tracking-wider text-faint';
const INLINE_FORMULA_CLASS =
  'rounded-chip border border-accent/25 bg-accent-tint px-1.5 py-0.5 font-mono text-xs font-bold text-accent-strong';
const INLINE_LINK_CLASS = 'font-bold text-brand hover:underline';

/** The four figures the calculator returns, in the order it returns them. */
const OUTPUTS: { label: string; detail: string }[] = [
  {
    label: 'Concentration',
    detail: 'What one millilitre of the finished solution holds, in micrograms.',
  },
  {
    label: 'Per actuation',
    detail: 'What one press of the pump delivers, which is the figure a spray is actually described by.',
  },
  {
    label: 'Per bottle',
    detail: 'How many full actuations the bottle holds, so a vial becomes a countable number of presses.',
  },
  {
    label: 'Cost each',
    detail: 'What one actuation costs, which is what makes two differently sized vials comparable.',
  },
];

export async function generateMetadata(): Promise<Metadata> {
  return withSeo(PAGE.path, pageMetadata(PAGE));
}

export default async function IntranasalToolPage() {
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
            Four figures per vial
          </span>
          {/* An admin-set H1 gets the same two-tone treatment as the built-in
              one, rather than rendering as flat black text. */}
          <h1 className="animate-fade-up animate-delay-100 mx-auto mt-6 text-3xl font-black leading-tight tracking-tight text-content sm:text-4xl lg:text-5xl">
            {seo?.h1 ? (
              <AccentedHeading text={seo.h1} />
            ) : (
              <>
                Intranasal peptide <span className="text-accent">calculator.</span>
              </>
            )}
          </h1>
          <p className="animate-fade-up animate-delay-200 mx-auto mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg">
            Start from a preset or enter your own vial, and a nasal formulation stops being a guess: the
            concentration, the amount in one actuation, the actuations a bottle holds, and what each one
            costs. The last figure is the one that lets you compare two vials of different sizes.
          </p>
        </section>

        <section className="mt-12">
          <IntranasalCalculator />
        </section>

        <section aria-labelledby="how-heading" className={GUIDE_PANEL_CLASS}>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-10">
            <div>
              <span className={EYEBROW_CLASS}>The formula</span>
              <h2 id="how-heading" className={GUIDE_HEADING_CLASS}>
                Three steps, then the <span className="text-accent">price</span>
              </h2>
              <p className={cn('mt-4', GUIDE_TEXT_CLASS)}>
                Worth following once by hand. A pump figure entered in the wrong unit is the usual way this
                arithmetic comes out ten times too high, and only the order of magnitude gives it away.
              </p>
              <dl className="mt-6 space-y-3">
                {OUTPUTS.map((output) => (
                  <div key={output.label}>
                    <dt className="font-mono text-micro font-black uppercase tracking-wider text-accent-strong">
                      {output.label}
                    </dt>
                    <dd className="mt-1 text-xs leading-6 text-muted">{output.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="space-y-6 lg:col-span-2">
              <div>
                <p className={STEP_LABEL_CLASS}>Step one</p>
                <p className={cn('mt-2', FORMULA_CLASS)}>concentration = vial (mcg) ÷ BAC water (mL)</p>
                <p className={cn('mt-3', GUIDE_TEXT_CLASS)}>
                  A 10&nbsp;mg vial made up in 10&nbsp;mL of bacteriostatic water is 1,000&nbsp;mcg/mL. Use
                  less water and every actuation carries more, which is the one lever you have before the
                  pump is fitted.
                </p>
              </div>
              <div>
                <p className={STEP_LABEL_CLASS}>Step two</p>
                <p className={cn('mt-2', FORMULA_CLASS)}>per actuation = concentration ÷ actuations per mL</p>
                <p className={cn('mt-3', GUIDE_TEXT_CLASS)}>
                  A 0.1&nbsp;mL pump is 10 actuations per mL, so that solution gives 100&nbsp;mcg a press. A
                  0.05&nbsp;mL pump is 20 per mL and halves it to 50&nbsp;mcg. Same vial, same water, half
                  the amount: the pump decides.
                </p>
              </div>
              <div>
                <p className={STEP_LABEL_CLASS}>Step three</p>
                <p className={cn('mt-2', FORMULA_CLASS)}>per bottle = bottle (mL) × actuations per mL</p>
                <p className={cn('mt-3', GUIDE_TEXT_CLASS)}>
                  10&nbsp;mL at 10 per mL is 100 actuations. The result is rounded down, because a
                  part-filled last press is not a full one, and a bottle that works out at 199.4 is shown as
                  199 rather than 200.
                </p>
              </div>
              <p className={GUIDE_TEXT_CLASS}>
                <strong className="font-black text-content">Then the figure that compares vials:</strong>{' '}
                <code className={INLINE_FORMULA_CLASS}>cost per actuation = vial price ÷ actuations per bottle</code>
                . A $40 vial over 100 actuations is $0.40 each. It treats one vial as filling one bottle, so
                enter the water you actually added as the bottle volume.
              </p>
              <p className="rounded-card border border-accent/25 bg-accent-tint px-4 py-3.5 text-sm leading-6 text-accent-strong sm:px-5">
                Pumps vary more than people expect, so use the volume per actuation printed on yours rather
                than a typical figure. 0.05&nbsp;mL per actuation is 20 per mL; 0.1&nbsp;mL is 10 per mL.
              </p>
              <p className="flex items-start gap-3 rounded-card border border-warn/35 bg-warn/5 px-4 py-3.5 text-xs leading-6 text-content">
                <ShieldCheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-warn" />
                <span>
                  Research use only. This tool converts units; it does not recommend amounts. Check the vial
                  size against the{' '}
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
                Nasal spray concentration <span className="text-accent">chart</span>
              </h2>
              <p className={cn('mt-4', GUIDE_TEXT_CLASS)}>
                What one actuation holds at the concentrations that come up most, across the two pump sizes
                you are likely to meet. Read down to your concentration, then across to your pump, and use
                it to sanity-check a figure before you trust it.
              </p>
            </div>
            <div className="min-w-0 lg:col-span-2">
              <IntranasalChart />
            </div>
          </div>
        </section>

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
                Cheap per actuation, or just a <span className="text-accent">small vial</span>
              </h2>
            </div>
            <p className={cn('self-center lg:col-span-2', GUIDE_TEXT_CLASS)}>
              A low cost per actuation can simply mean a weak solution, so check the vial behind it. Work the
              same vial through the{' '}
              <Link href="/tools/calculator" className={INLINE_LINK_CLASS}>
                reconstitution calculator
              </Link>
              , put it on a common footing with{' '}
              <Link href="/tools/price-per-mg" className={INLINE_LINK_CLASS}>
                cost per mg
              </Link>
              , compare live{' '}
              <Link href="/product/semax" className={INLINE_LINK_CLASS}>
                Semax
              </Link>{' '}
              and{' '}
              <Link href="/product/selank" className={INLINE_LINK_CLASS}>
                Selank
              </Link>{' '}
              listings across suppliers, and read the batch{' '}
              <Link href="/coas" className={INLINE_LINK_CLASS}>
                lab reports
              </Link>{' '}
              before you choose.
            </p>
          </div>
        </section>
      </div>

      {/* Outside the page container so the product rail runs the full width of the screen. */}
      <BuyPeptidesSection supplierSlug="disguised-alpha" className="mt-14" />

      <div className="mx-auto max-w-shell px-4 pb-14">
        <PageFaqSection path="/tools/intranasal" className="mt-14" />
      </div>
    </div>
  );
}
