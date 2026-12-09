import type { Metadata } from 'next';
import Link from 'next/link';
import { getGuides } from '@/lib/repository';
import { guideHasContent } from '@/data/guides';
import { GuideCard } from '@/components/guides/guide-card';
import { ArrowRightIcon } from '@/components/icons/icons';
import { staticSeoPage } from '@/config/seo-pages';
import { pageMetadata } from '@/lib/seo-defaults';
import { getSeoOverride, withSeo } from '@/lib/seo';
import { PageSeo } from '@/components/seo/page-seo';

const PAGE = staticSeoPage('/guide');

export async function generateMetadata(): Promise<Metadata> {
  return withSeo(PAGE.path, pageMetadata(PAGE));
}

export default async function GuidesPage() {
  const [seo, allGuides] = await Promise.all([getSeoOverride(PAGE.path), getGuides()]);
  // Placeholder guides (no body yet) are noindex, so nothing links to them either.
  const guides = allGuides.filter(guideHasContent);
  const guideItems = guides.map((guide) => ({ name: guide.title, url: `/guide/${guide.slug}` }));
  const categories = [...new Set(guides.map((guide) => guide.category))];
  const totalMinutes = guides.reduce((sum, guide) => sum + guide.readMinutes, 0);

  const summary = [
    `${guides.length} ${guides.length === 1 ? 'guide' : 'guides'}`,
    `${categories.length} ${categories.length === 1 ? 'topic' : 'topics'}`,
    `${totalMinutes} min of reading`,
  ].join(' · ');

  return (
    <div className="relative overflow-hidden">

      <div className="mx-auto max-w-shell px-4 py-14">
        <PageSeo seo={PAGE} itemList={guideItems} dataDates={guides.map((guide) => guide.publishedAt)} />
        {/* Hero, built like the homepage's: a centred badge, heading and line, quick links to each
            guide with a caption under it, and the dark ticker band below carrying the library's figures. */}
        <section className="relative text-center">
          <span className="animate-fade-up inline-flex items-center gap-2 rounded-pill border border-line bg-surface-raised px-4 py-2 font-mono text-micro font-bold uppercase tracking-wide text-content shadow-card">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
            Research guides
          </span>

          <h1 className="animate-fade-up animate-delay-100 mx-auto mt-6 max-w-3xl text-4xl font-black leading-tight text-content sm:text-5xl">
            {seo?.h1 ? (
              seo.h1
            ) : (
              <>
                Know what you are <span className="text-accent">looking at.</span>
              </>
            )}
          </h1>
          <p className="animate-fade-up animate-delay-200 mx-auto mt-5 max-w-xl text-base leading-7 text-muted">
            The reasoning behind every calculator and comparison on this site, written so you can check our
            work rather than take it on faith.
          </p>
          {guides.length > 0 ? (
            <p className="animate-fade-up animate-delay-300 mt-4 font-mono text-micro font-bold uppercase tracking-widest text-faint">
              {summary}
            </p>
          ) : null}
        </section>

        {guides.length === 0 ? (
          <div className="mx-auto mt-12 max-w-2xl rounded-card border border-dashed border-line bg-surface-raised p-10 text-center">
            <h2 className="text-lg font-black text-content">No guides published yet</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
              The library is still being written. In the meantime, the calculators and the live price
              comparisons are the fastest way to get a real answer.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/tools"
                className="btn-3d inline-flex items-center gap-2 rounded-pill bg-brand px-5 py-2.5 text-sm font-bold text-surface transition-colors hover:bg-brand-strong"
              >
                Browse the tools
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link
                href="/supplier"
                className="inline-flex items-center gap-2 rounded-pill border border-line bg-surface px-5 py-2.5 text-sm font-bold text-content transition-colors hover:border-accent hover:text-accent-strong"
              >
                Compare suppliers
              </Link>
            </div>
          </div>
        ) : null}

        {guides.length > 0 ? (
          <section aria-labelledby="all-guides-heading" className="reveal mt-12">
            <h2 id="all-guides-heading" className="sr-only">
              Every guide
            </h2>
            <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {guides.map((guide) => (
                <GuideCard key={guide.slug} guide={guide} />
              ))}
            </ul>
          </section>
        ) : null}

        <section className="reveal mt-12 rounded-panel border border-brand/20 bg-brand-tint p-8 text-center sm:p-10">
          <h2 className="text-xl font-black text-content sm:text-2xl">Now run it on a real vial.</h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
            Every guide here sits behind a calculator or a live comparison. Put an actual price through one.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/tools"
              className="btn-3d inline-flex items-center gap-2 rounded-pill bg-brand px-6 py-3 text-sm font-bold text-surface transition-colors hover:bg-brand-strong"
            >
              Browse the tools
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link
              href="/supplier"
              className="inline-flex items-center gap-2 rounded-pill border border-line bg-surface px-6 py-3 text-sm font-bold text-content transition-colors hover:border-accent hover:text-accent-strong"
            >
              Compare suppliers
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
