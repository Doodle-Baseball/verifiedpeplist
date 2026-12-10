import type { Metadata } from 'next';
import Link from 'next/link';
import { site } from '@/config/site';
import { getAllOffers, getSuppliers } from '@/lib/repository';
import { catalogueStats } from '@/lib/catalogue-stats';
import { staticSeoPage } from '@/config/seo-pages';
import { pageMetadata } from '@/lib/seo-defaults';
import { getSeoOverride, withSeo } from '@/lib/seo';
import {
  ArrowRightIcon,
  FlaskIcon,
  GridIcon,
  SearchIcon,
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
const SITE_AREAS: { title: string; body: string; href: string; action: string; icon: React.ReactNode }[] = [
  {
    title: 'Compare prices per mg',
    body: 'Every supplier stocking a compound, ranked on cost per milligram.',
    href: '/',
    action: 'Open the comparison',
    icon: <SearchIcon className="h-5 w-5" />,
  },
  {
    title: 'Browse suppliers',
    body: 'A profile per supplier: products, prices, shipping and certificates.',
    href: '/supplier',
    action: 'View the directory',
    icon: <StoreIcon className="h-5 w-5" />,
  },
  {
    title: 'Find coupon codes',
    body: 'The current code for every supplier, with the date it was verified.',
    href: '/coupon',
    action: 'See active codes',
    icon: <TagIcon className="h-5 w-5" />,
  },
  {
    title: 'Read the lab reports',
    body: 'Certificates of analysis, searchable by compound and by supplier.',
    href: '/coas',
    action: 'Search certificates',
    icon: <FlaskIcon className="h-5 w-5" />,
  },
  {
    title: 'Use the free tools',
    body: 'Cost per mg, reconstitution maths and a certificate reader, with no sign-up.',
    href: '/tools',
    action: 'Open the tools',
    icon: <GridIcon className="h-5 w-5" />,
  },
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
          <h1 className="animate-fade-up animate-delay-100 mx-auto mt-6 text-3xl font-black leading-tight tracking-tight text-content sm:text-4xl lg:text-5xl">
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
        </section>

        <section aria-labelledby="explore-heading" className="mt-16 sm:mt-24">
          <SectionHeading eyebrow="Explore" id="explore-heading">
            What you can do on <span className="text-accent">{site.name}</span>
          </SectionHeading>
          <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SITE_AREAS.map((area, index) => (
              <li key={area.href} className="animate-fade-up" style={{ animationDelay: `${100 + index * 70}ms` }}>
                <Link
                  href={area.href}
                  className="group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface-raised p-6 shadow-card transition-[border-color,box-shadow] duration-200 hover:border-accent/50 hover:shadow-lift"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-accent to-accent-strong transition-transform duration-300 group-hover:scale-x-100"
                  />
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-chip border-2 border-coupon bg-gradient-to-b from-accent to-accent-strong text-white shadow-card">
                    {area.icon}
                  </span>
                  <span className="mt-5 block text-base font-black leading-snug tracking-tight text-content transition-colors group-hover:text-accent-strong">
                    {area.title}
                  </span>
                  <span className="mt-2 block flex-1 text-sm leading-relaxed text-muted">{area.body}</span>
                  <span aria-hidden="true" className="mt-5 block h-px w-full bg-line" />
                  <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-micro font-bold uppercase text-accent-strong">
                    {area.action}
                    <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

      </div>
    </div>
  );
}
