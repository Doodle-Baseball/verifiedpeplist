import type { Metadata } from 'next';
import Link from 'next/link';
import { site, SUPPLIER_PAGE_AUTHOR } from '@/config/site';
import { getAllOffers, getSuppliers } from '@/lib/repository';
import { catalogueStats } from '@/lib/catalogue-stats';
import { staticSeoPage } from '@/config/seo-pages';
import { pageMetadata } from '@/lib/seo-defaults';
import { getSeoOverride, withSeo } from '@/lib/seo';
import {
  ArrowRightIcon,
  CheckBadgeIcon,
  FlaskIcon,
  GlobeIcon,
  GridIcon,
  SearchIcon,
  ShieldCheckIcon,
  StoreIcon,
  TagIcon,
} from '@/components/icons/icons';
import { cn } from '@/lib/cn';
import { AccentedHeading } from '@/components/ui/accented-heading';
import { PageSeo } from '@/components/seo/page-seo';

const PAGE = staticSeoPage('/about');

export async function generateMetadata(): Promise<Metadata> {
  return withSeo(PAGE.path, pageMetadata(PAGE));
}

/** The rules we hold ourselves to, written so a reader can check whether we keep them. */
const PRINCIPLES: { title: string; body: string; icon: React.ReactNode }[] = [
  {
    title: 'A real number or an empty space',
    body: 'Every price carries the moment it was observed. Where we have none, the space stays blank, never an estimate or a placeholder.',
    icon: <ShieldCheckIcon className="h-5 w-5" />,
  },
  {
    title: 'Rank is never for sale',
    body: 'Position follows cost per milligram and verification data. Paying to be listed buys presence in the directory and nothing more.',
    icon: <CheckBadgeIcon className="h-5 w-5" />,
  },
  {
    title: 'We index, we do not sell',
    body: `${site.name} stocks nothing and ships nothing. Every purchase is between you and a third-party supplier.`,
    icon: <GlobeIcon className="h-5 w-5" />,
  },
];

/** How a supplier's own storefront price becomes one comparable number, in the order it happens. */
const HOW_IT_WORKS: { title: string; body: string }[] = [
  {
    title: 'We read the supplier’s own price',
    body: 'Price, vial size, pack quantity, stock status and the moment we saw it, taken from the supplier’s own product page.',
  },
  {
    title: 'Everything becomes a cost per mg',
    body: 'We divide price by the total milligrams in the pack, so a multipack is judged on what it actually delivers.',
  },
  {
    title: 'Certificates and codes sit beside it',
    body: 'Where a supplier publishes a certificate of analysis, we link the document itself. Working discount codes sit next to the price.',
  },
  {
    title: 'Stale prices get flagged, not hidden',
    body: 'Past a staleness threshold a figure is marked rather than served as current, and out-of-stock listings are filtered out before ranking.',
  },
];

/** The main parts of the site, each linked, so a visitor (and a search engine) sees what is here. */
const SITE_AREAS: { title: string; body: string; href: string; icon: React.ReactNode }[] = [
  {
    title: 'Compare prices per mg',
    body: 'Every supplier stocking a compound, ranked on cost per milligram.',
    href: '/',
    icon: <SearchIcon className="h-5 w-5" />,
  },
  {
    title: 'Browse suppliers',
    body: 'A profile per supplier: products, prices, shipping and certificates.',
    href: '/supplier',
    icon: <StoreIcon className="h-5 w-5" />,
  },
  {
    title: 'Find coupon codes',
    body: 'The current code for every supplier, with the date it was verified.',
    href: '/coupon',
    icon: <TagIcon className="h-5 w-5" />,
  },
  {
    title: 'Read the lab reports',
    body: 'Certificates of analysis, searchable by compound and by supplier.',
    href: '/coas',
    icon: <FlaskIcon className="h-5 w-5" />,
  },
  {
    title: 'Use the free tools',
    body: 'Cost per mg, reconstitution maths and a certificate reader, with no sign-up.',
    href: '/tools',
    icon: <GridIcon className="h-5 w-5" />,
  },
  {
    title: 'Get the Chrome extension',
    body: 'Codes surfaced on supported supplier stores, applied in one click.',
    href: '/extension',
    icon: <GlobeIcon className="h-5 w-5" />,
  },
];

/** Stated plainly, because the limits of this index matter as much as its contents. */
const LIMITS: string[] = [
  'We are not a laboratory. We did not commission the tests we link to.',
  'We are not a regulator. A listing is an observation, never an accreditation.',
  'We cannot tell you what is legal where you live.',
  'We give no medical or protocol advice. Our calculators do arithmetic only.',
  'We cannot resolve an order. No funds or stock pass through us.',
];

/** One rhythm for every section opener on this page: eyebrow, heading, optional lede. */
function SectionHeading({
  eyebrow,
  id,
  children,
  lede,
}: {
  eyebrow: string;
  id: string;
  children: React.ReactNode;
  lede?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="mt-3 text-3xl font-black leading-tight tracking-tight text-content sm:text-4xl">
        {children}
      </h2>
      {lede ? <p className="mt-4 text-sm leading-7 text-muted sm:text-base">{lede}</p> : null}
    </div>
  );
}

export default async function AboutPage() {
  const [seo, suppliers, offers] = await Promise.all([getSeoOverride(PAGE.path), getSuppliers(), getAllOffers()]);
  // Live counts, the same ones the homepage and the supplier directory quote.
  const stats = catalogueStats(suppliers, offers);
  const coaListingCount = offers.filter(
    (offer) => suppliers.some((supplier) => supplier.slug === offer.supplierSlug) && (offer.labReport !== null || Boolean(offer.coaUrl)),
  ).length;
  const facts = [
    { label: 'Suppliers compared', value: stats.supplierCount },
    { label: 'Peptides tracked', value: stats.compoundCount },
    { label: 'Priced listings', value: stats.listingCount },
    { label: 'Listings with a COA', value: coaListingCount },
  ];
  return (
    <div className="relative overflow-hidden">

      <div className="mx-auto max-w-shell px-4 py-14 sm:pt-16">
        <PageSeo seo={PAGE} />
        <section className="mx-auto max-w-3xl text-center">
          <span className="animate-fade-up inline-flex items-center gap-2 rounded-pill border border-line bg-surface-raised px-4 py-2 font-mono text-micro font-bold uppercase text-content shadow-card">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            About {site.name}
          </span>
          <h1 className="animate-fade-up animate-delay-100 mx-auto mt-6 text-4xl font-black leading-[0.95] tracking-tight text-content sm:text-6xl">
            {seo?.h1 ? (
              <AccentedHeading text={seo.h1} />
            ) : (
              <>
                One price that actually <span className="text-accent">compares.</span>
              </>
            )}
          </h1>
          <p className="animate-fade-up animate-delay-200 mx-auto mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg">
            {site.description}
          </p>
        </section>

        {/* What the site is, beside the live figures that back it up. */}
        <section
          aria-labelledby="what-is-heading"
          className="animate-fade-up relative mt-16 overflow-hidden rounded-panel border border-line bg-surface-raised p-6 shadow-card sm:mt-20 sm:p-10"
        >
          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-5 lg:items-center lg:gap-12">
            <div className="lg:col-span-3">
              <p className="eyebrow">The short version</p>
              <h2 id="what-is-heading" className="mt-3 text-3xl font-black leading-tight tracking-tight text-content sm:text-4xl">
                What is <span className="text-accent">{site.name}</span>?
              </h2>
              <p className="mt-5 text-base leading-7 text-muted">
                <strong className="font-bold text-content">
                  {site.name} is an independent peptide price comparison index.
                </strong>{' '}
                It places research peptide suppliers side by side and shows what each charges per
                milligram, so you can see who is genuinely cheapest for a given compound.
              </p>
              <p className="mt-4 text-base leading-7 text-muted">
                Around each price sit the things that decide whether it is a good one: the published
                certificates, the code that currently works, the stock status, and when the price was last
                seen. Every listing links back to the supplier&rsquo;s own page, so you can check our work.
              </p>
            </div>
            <div className="lg:col-span-2">
              <dl className="grid grid-cols-2 gap-3">
                {facts.map((fact, index) => (
                  <div
                    key={fact.label}
                    className={cn(
                      'animate-fade-up rounded-card border p-4 shadow-sm',
                      index === 0 ? 'border-accent/30 bg-accent-tint' : 'border-line bg-surface',
                    )}
                    style={{ animationDelay: `${150 + index * 80}ms` }}
                  >
                    <dt className="eyebrow">{fact.label}</dt>
                    <dd className={cn('mt-1 text-2xl font-black sm:text-3xl', index === 0 ? 'text-accent-strong' : 'text-content')}>
                      {fact.value.toLocaleString('en-US')}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-xs text-faint">Counted live from the {site.name} catalogue.</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="how-heading" className="mt-16 sm:mt-24">
          <SectionHeading
            eyebrow="The method"
            id="how-heading"
            lede="Four steps, and none of them involve a supplier telling us what to publish."
          >
            How {site.name} <span className="text-accent">works</span>
          </SectionHeading>
          <ol className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS.map((step, index) => (
              <li
                key={step.title}
                className="flex flex-col rounded-card border border-line bg-surface-raised p-6 shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lift sm:p-7"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-pill bg-brand font-mono text-sm font-black text-white shadow-card">
                  {index + 1}
                </span>
                <h3 className="mt-5 text-base font-black leading-snug text-content">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-7 text-muted">
            Supplier pages are checked by {SUPPLIER_PAGE_AUTHOR.name}. Start with the{' '}
            <Link href="/supplier" className="font-semibold text-brand hover:underline">
              supplier directory
            </Link>
            , compare{' '}
            <Link href="/" className="font-semibold text-brand hover:underline">
              peptide prices per mg
            </Link>{' '}
            or read the{' '}
            <Link href="/coas" className="font-semibold text-brand hover:underline">
              published lab reports
            </Link>
            .
          </p>
        </section>

        <section aria-labelledby="explore-heading" className="mt-16 sm:mt-24">
          <SectionHeading eyebrow="Explore" id="explore-heading">
            What you can do on <span className="text-accent">{site.name}</span>
          </SectionHeading>
          <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SITE_AREAS.map((area) => (
              <li key={area.href}>
                <Link
                  href={area.href}
                  className="group flex h-full items-start gap-4 rounded-card border border-line bg-surface-raised p-5 shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lift"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-chip bg-accent-tint text-accent-strong transition-transform duration-200 group-hover:scale-110">
                    {area.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="flex items-center gap-1.5 font-black text-content group-hover:text-accent-strong">
                      {area.title}
                      <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted">{area.body}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="principles-heading" className="mt-16 sm:mt-24">
          <SectionHeading eyebrow="Non-negotiables" id="principles-heading">
            How we keep this <span className="text-accent">honest</span>
          </SectionHeading>
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {PRINCIPLES.map((principle) => (
              <div
                key={principle.title}
                className="flex flex-col rounded-card border border-line bg-surface-raised p-6 shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lift sm:p-7"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-chip bg-accent-tint text-accent-strong shadow-sm">
                  {principle.icon}
                </span>
                <h3 className="mt-5 text-lg font-black leading-snug text-content">{principle.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{principle.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Stating the limits is part of being trustworthy, not a disclaimer bolted on. */}
        <section
          aria-labelledby="limits-heading"
          className="mt-16 rounded-panel border border-line bg-surface-raised p-6 shadow-card sm:mt-24 sm:p-10"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-12">
            <div className="lg:col-span-2">
              <p className="eyebrow">Being straight with you</p>
              <h2 id="limits-heading" className="mt-3 text-3xl font-black leading-tight tracking-tight text-content sm:text-4xl">
                What this site <span className="text-accent">cannot</span> do
              </h2>
              <p className="mt-4 text-sm leading-7 text-muted">
                An index is only useful if you know where its authority ends. Ours ends here.
              </p>
              <Link
                href="/disclaimer"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:underline"
              >
                Read the full disclaimers
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
            {/* A divided list rather than five bordered cards: these are one set of
                caveats, and five separate boxes read as five separate warnings. */}
            <ul className="divide-y divide-line overflow-hidden rounded-card border border-line bg-surface lg:col-span-3">
              {LIMITS.map((limit) => (
                <li key={limit} className="flex items-start gap-3 p-4 text-sm leading-relaxed text-muted">
                  <span aria-hidden="true" className="mt-2 h-1 w-3 shrink-0 rounded-pill bg-accent" />
                  {limit}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto mt-16 max-w-3xl rounded-panel border border-line bg-surface-raised p-8 text-center shadow-card sm:mt-20 sm:p-10">
          <h2 className="text-xl font-black tracking-tight text-content sm:text-2xl">
            Found something wrong? <span className="text-accent">Tell us.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-muted sm:text-base">
            A stale price or a missing certificate is a bug, and we treat it like one. Reach a real person
            on the{' '}
            <Link href="/contact" className="font-semibold text-brand hover:underline">
              contact page
            </Link>{' '}
            or at{' '}
            <a href={`mailto:${site.contactEmail}`} className="font-semibold text-brand hover:underline">
              {site.contactEmail}
            </a>
            .
          </p>
        </section>

      </div>
    </div>
  );
}
