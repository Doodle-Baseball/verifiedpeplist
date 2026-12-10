import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRightIcon,
  BoltIcon,
  BoxIcon,
  CheckBadgeIcon,
  DocumentIcon,
  FlaskIcon,
  ListIcon,
  ShieldCheckIcon,
  TagIcon,
} from '@/components/icons/icons';

import { staticSeoPage } from '@/config/seo-pages';
import { pageMetadata } from '@/lib/seo-defaults';
import { getSeoOverride, withSeo } from '@/lib/seo';
import { PageFaqSection } from '@/components/faq/page-faq-section';
import { BuyPeptidesSection } from '@/components/tools/buy-peptides-section';
import { PageSeo } from '@/components/seo/page-seo';

const PAGE = staticSeoPage('/tools');

// The "Buy peptides" rail shows live prices, so the page is re-rendered on the
// same window as the other price pages rather than frozen at build time.
export const revalidate = 1800;

export async function generateMetadata(): Promise<Metadata> {
  return withSeo(PAGE.path, pageMetadata(PAGE));
}

interface ToolCard {
  href: string;
  title: string;
  description: string;
  bullets: string[];
  cta: string;
  icon: React.ReactNode;
}

/** The one tool most people arrive wanting, given its own card above the rest. */
const PRIMARY_TOOL: ToolCard = {
  href: '/tools/price-per-mg',
  title: 'Price per mg Calculator',
  description:
    'The number every other comparison rests on. Enter a vial price, its size and how many vials come in the pack, and get cost per milligram at full precision, with multipacks and discount codes accounted for. Check the result against live supplier listings to see where that price actually sits.',
  bullets: ['Cost per mg, per dose and per pack', 'Multipacks handled properly', 'Checked against live listings'],
  cta: 'Calculate cost per mg',
  icon: <TagIcon className="h-7 w-7" />,
};

const TOOLS: ToolCard[] = [
  {
    href: '/',
    title: 'Price Checker',
    description:
      'Put up to four compounds side by side and see who sells each one cheapest per milligram right now, with supplier ratings and linked certificates in the same view.',
    bullets: ['Four compounds at once', 'Ranked on cost per mg', 'Certificates linked inline'],
    cta: 'Compare suppliers',
    icon: <ListIcon className="h-6 w-6" />,
  },
  {
    href: '/tools/calculator',
    title: 'Reconstitution Calculator',
    description:
      'Turn vial size, bacteriostatic water volume and a target amount into the exact units to draw on a U-100, U-50 or U-30 syringe, and how many doses the vial holds.',
    bullets: ['Find units, amount or water volume', 'U-100, U-50 and U-30 syringes', 'Doses per vial'],
    cta: 'Work out units',
    icon: <FlaskIcon className="h-6 w-6" />,
  },
  {
    href: '/tools/intranasal',
    title: 'Intranasal Calculator',
    description:
      'Work out micrograms per spray, sprays per bottle and how many sprays make up a target amount, for peptides prepared as a nasal solution.',
    bullets: ['Micrograms per spray', 'Spray volume tuning', 'Sprays per bottle'],
    cta: 'Work out sprays',
    icon: <BoxIcon className="h-6 w-6" />,
  },
  {
    href: '/tools/coa-reader',
    title: 'COA Reader and Guide',
    description:
      'What a certificate of analysis should contain, field by field, and which details separate a document that verifies a batch from one that merely looks official.',
    bullets: ['Field-by-field breakdown', 'What should make you pause', 'Browse lab-verified listings'],
    cta: 'Read a certificate',
    icon: <DocumentIcon className="h-6 w-6" />,
  },
];

const BADGES: { label: string; icon: React.ReactNode }[] = [
  { label: 'Runs in your browser', icon: <ShieldCheckIcon className="h-3.5 w-3.5" /> },
  { label: 'Nothing stored, no sign-up', icon: <CheckBadgeIcon className="h-3.5 w-3.5" /> },
  { label: 'Free, with no limits', icon: <BoltIcon className="h-3.5 w-3.5" /> },
];

/**
 * A tool is easy to pick once the question is written out, so the chooser is
 * indexed by the question rather than by the tool's name.
 */
const CHOOSER: { question: string; tool: string; href: string }[] = [
  { question: 'Is this vial actually cheaper than that one?', tool: 'Price per mg Calculator', href: '/tools/price-per-mg' },
  { question: 'Who sells this compound cheapest right now?', tool: 'Price Checker', href: '/' },
  { question: 'How much water do I add, and what do I draw?', tool: 'Reconstitution Calculator', href: '/tools/calculator' },
  { question: 'How many sprays make up the amount I want?', tool: 'Intranasal Calculator', href: '/tools/intranasal' },
  { question: 'Does this certificate actually prove anything?', tool: 'COA Reader and Guide', href: '/tools/coa-reader' },
];

/** One shell for every tool card, so the feature card and the grid stay in step. */
function ToolTile({ tool, feature = false }: { tool: ToolCard; feature?: boolean }) {
  return (
    <Link
      href={tool.href}
      className={
        feature
          ? 'group relative flex flex-col gap-6 overflow-hidden rounded-panel border border-line bg-gradient-to-br from-surface-raised via-surface-raised to-accent-tint p-6 shadow-card transition-[border-color,box-shadow] duration-200 hover:border-accent/50 hover:shadow-lift sm:p-8 lg:flex-row lg:items-center lg:gap-10'
          : 'group relative flex flex-col overflow-hidden rounded-card border border-line bg-surface-raised p-6 shadow-card transition-[border-color,box-shadow] duration-200 hover:border-accent/50 hover:shadow-lift sm:p-7'
      }
    >
      {/* Wipes in on hover. Nothing here may move the card: a transform would
          drag the link out from under the pointer and lose the click. */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-accent to-accent-strong transition-transform duration-300 group-hover:scale-x-100"
      />
      <div className={feature ? 'lg:flex-1' : ''}>
        <span
          className={
            feature
              ? 'flex h-14 w-14 shrink-0 items-center justify-center rounded-chip border-2 border-coupon bg-gradient-to-b from-accent to-accent-strong text-white shadow-card'
              : 'flex h-12 w-12 shrink-0 items-center justify-center rounded-chip border-2 border-coupon bg-gradient-to-b from-accent to-accent-strong text-white shadow-card'
          }
        >
          {tool.icon}
        </span>
        <h2
          className={
            feature
              ? 'mt-5 text-2xl font-black leading-tight tracking-tight text-content transition-colors group-hover:text-accent-strong sm:text-3xl'
              : 'mt-5 text-lg font-black leading-snug tracking-tight text-content transition-colors group-hover:text-accent-strong'
          }
        >
          {tool.title}
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-muted">{tool.description}</p>
      </div>

      <div className={feature ? 'lg:w-72 lg:shrink-0' : 'mt-auto'}>
        <ul className={feature ? 'space-y-2.5' : 'mt-4 space-y-2'}>
          {tool.bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-2.5 text-sm font-bold text-content">
              <CheckBadgeIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent-strong" />
              {bullet}
            </li>
          ))}
        </ul>
        <span aria-hidden="true" className="mt-5 block h-px w-full bg-line" />
        <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-micro font-black uppercase tracking-wider text-accent-strong">
          {tool.cta}
          <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

export default async function ToolsHubPage() {
  const seo = await getSeoOverride(PAGE.path);
  const allTools = [PRIMARY_TOOL, ...TOOLS];
  return (
    <div className="relative overflow-hidden">
      <div className="mx-auto max-w-shell px-4 pt-14">
        <PageSeo seo={PAGE} itemList={allTools.map((tool) => ({ name: tool.title, url: tool.href }))} />

        <section className="mx-auto max-w-3xl text-center">
          <span className="animate-fade-up inline-flex items-center gap-2 rounded-pill border-2 border-coupon bg-gradient-to-b from-accent to-accent-strong px-4 py-2 font-mono text-micro font-black uppercase tracking-wider text-white shadow-card">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-coupon opacity-70 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-coupon" />
            </span>
            Free research tools
          </span>
          <h1 className="animate-fade-up animate-delay-100 mx-auto mt-6 text-3xl font-black leading-tight tracking-tight text-content sm:text-4xl lg:text-5xl">
            {seo?.h1 ? (
              seo.h1
            ) : (
              <>
                Peptide pricing <span className="text-accent">tools.</span>
              </>
            )}
          </h1>
          <p className="animate-fade-up animate-delay-200 mx-auto mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg">
            Five calculators that do the arithmetic a listing leaves out: what a vial really costs per
            milligram, what to draw once it is reconstituted, and what a certificate does and does not prove.
            No account, no limits, nothing saved.
          </p>

          <div className="animate-fade-up animate-delay-300 mt-7 flex flex-wrap items-center justify-center gap-2">
            {BADGES.map((badge) => (
              <span
                key={badge.label}
                className="inline-flex items-center gap-1.5 rounded-pill border border-line bg-surface-raised px-3.5 py-1.5 text-xs font-bold text-content shadow-card"
              >
                <span className="text-accent-strong">{badge.icon}</span>
                {badge.label}
              </span>
            ))}
          </div>
        </section>

        <section aria-label="The tools" className="mt-12 space-y-5">
          <ToolTile tool={PRIMARY_TOOL} feature />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {TOOLS.map((tool) => (
              <ToolTile key={tool.href} tool={tool} />
            ))}
          </div>
        </section>

        {/* Indexed by the question rather than the tool, because the question is
            what a visitor actually arrives with. */}
        <section aria-labelledby="chooser-heading" className="mt-14">
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="chooser-heading" className="text-2xl font-black leading-tight tracking-tight text-content sm:text-3xl">
              Which one do you <span className="text-accent">need?</span>
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted">
              Find the question you came here with.
            </p>
          </div>
          <div className="mt-8 overflow-hidden rounded-panel border border-line bg-surface-raised shadow-card">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Each question and the tool that answers it</caption>
              <thead>
                <tr className="border-b border-line bg-surface-sunken">
                  <th scope="col" className="px-5 py-3.5 font-mono text-micro font-black uppercase tracking-wider text-muted sm:px-7">
                    If you are asking
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-mono text-micro font-black uppercase tracking-wider text-muted sm:px-7">
                    Use
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {CHOOSER.map((row) => (
                  <tr key={row.href} className="transition-colors hover:bg-accent-tint">
                    <th scope="row" className="px-5 py-4 text-sm font-bold text-content sm:px-7 sm:text-base">
                      {row.question}
                    </th>
                    <td className="px-5 py-4 sm:px-7">
                      <Link
                        href={row.href}
                        className="group inline-flex items-center gap-1.5 text-sm font-black text-accent-strong hover:underline"
                      >
                        {row.tool}
                        <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Outside the page container so the product rail runs the full width of the screen. */}
      <BuyPeptidesSection supplierSlug="disguised-alpha" className="mt-14" />

      <div className="mx-auto max-w-shell px-4 pb-14">
        {/* Method, then the limits of the method, then the questions. The
            disclaimer reads before the FAQ because it qualifies every answer
            in it. */}
        <section aria-labelledby="method-heading" className="mt-16">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-pill border-2 border-coupon bg-gradient-to-b from-accent to-accent-strong px-4 py-2 font-mono text-micro font-black uppercase tracking-wider text-white shadow-card">
              How the numbers work
            </span>
            <h2
              id="method-heading"
              className="mt-5 text-2xl font-black leading-tight tracking-tight text-content sm:text-3xl"
            >
              The same arithmetic as the <span className="text-accent">rest of the site</span>
            </h2>
          </div>

          <div className="mx-auto mt-8 grid max-w-4xl gap-5 sm:grid-cols-2">
            <div className="rounded-panel border border-line bg-surface-raised p-6 shadow-card sm:p-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-chip border-2 border-coupon bg-gradient-to-b from-accent to-accent-strong text-white shadow-card">
                <TagIcon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-base font-black leading-snug text-content">One figure, compared honestly</h3>
              <span aria-hidden="true" className="mt-4 block h-px w-full bg-line" />
              <p className="mt-4 text-sm leading-7 text-muted">
                Cost per milligram is price divided by the total milligrams in the pack, compared at full
                precision and rounded only for display. Multipacks count every vial, a discounted price and a
                list price stay separate figures, and anything out of stock is dropped before a cheapest is
                picked. That is the same normalisation behind the{' '}
                <Link href="/supplier" className="font-bold text-brand hover:underline">
                  supplier directory
                </Link>{' '}
                and the{' '}
                <Link href="/price-checker" className="font-bold text-brand hover:underline">
                  price checker
                </Link>
                , so a figure you work out here matches what the listings show.
              </p>
            </div>

            <div className="rounded-panel border border-line bg-surface-raised p-6 shadow-card sm:p-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-chip border-2 border-coupon bg-gradient-to-b from-accent to-accent-strong text-white shadow-card">
                <ShieldCheckIcon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-base font-black leading-snug text-content">Nothing leaves your browser</h3>
              <span aria-hidden="true" className="mt-4 block h-px w-full bg-line" />
              <p className="mt-4 text-sm leading-7 text-muted">
                Every calculation happens in your browser. Nothing you type is sent to us, logged or stored,
                and no tool asks for an account. Closing the tab is all it takes to clear what you entered,
                and there is no figure of yours for us to lose.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="ruo-heading" className="mt-16">
          <div className="mx-auto max-w-3xl overflow-hidden rounded-panel border-2 border-warn/35 bg-warn/5 shadow-card">
            <div className="flex items-center gap-3 border-b-2 border-warn/25 bg-warn/10 px-6 py-5 sm:px-8">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-chip bg-warn text-white shadow-card">
                <ShieldCheckIcon className="h-5 w-5" />
              </span>
              <h2 id="ruo-heading" className="text-lg font-black tracking-tight text-content sm:text-xl">
                Research use only
              </h2>
            </div>
            <p className="px-6 py-6 text-sm leading-7 text-content sm:px-8 sm:py-7">
              These tools compute; they do not recommend. They are for research, educational and laboratory
              use only, and nothing here is medical advice or a dosing recommendation. Check any product
              against a real{' '}
              <Link href="/coas" className="font-bold text-brand hover:underline">
                certificate of analysis
              </Link>{' '}
              and speak to a qualified professional before acting on any figure.
            </p>
          </div>
        </section>

        <PageFaqSection path="/tools" className="mt-16" />
      </div>
    </div>
  );
}
