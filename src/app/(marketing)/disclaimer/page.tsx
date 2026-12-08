import type { Metadata } from 'next';
import Link from 'next/link';
import { site } from '@/config/site';
import { staticSeoPage } from '@/config/seo-pages';
import { PageSeo } from '@/components/seo/page-seo';
import { pageMetadata } from '@/lib/seo-defaults';
import { getSeoOverride, withSeo } from '@/lib/seo';
import { LegalPage, type LegalSection } from '@/components/layout/legal-page';

const PAGE = staticSeoPage('/disclaimer');

export async function generateMetadata(): Promise<Metadata> {
  return withSeo(PAGE.path, pageMetadata(PAGE));
}

const LINK_CLASS = 'font-semibold text-brand hover:underline';

const SECTIONS: LegalSection[] = [
  {
    id: 'research-use-only',
    heading: 'Research use only',
    body: (
      <p>
        Every compound referenced on {site.name} is intended for laboratory research use only, never for
        human or animal consumption. Nothing here is a food, supplement, cosmetic or drug, and no statement
        on this site has been evaluated by the FDA. This site is for people aged 21 or over working in a
        research, professional or educational capacity.
      </p>
    ),
  },
  {
    id: 'we-do-not-sell',
    heading: 'We index prices, we do not sell',
    body: (
      <p>
        {site.name} manufactures, stocks, ships and sells nothing. We read prices suppliers publish on their
        own storefronts and convert them to a common unit. Every purchase is a contract between you and that
        supplier, so payments, delivery, returns and disputes are matters for them, not us.
      </p>
    ),
  },
  {
    id: 'not-advice',
    heading: 'Not medical or legal advice',
    body: (
      <p>
        Comparisons, guides and calculator output are general information only. They are not medical,
        clinical or laboratory guidance, and not legal advice on what you may lawfully obtain or possess.
        Our calculators perform arithmetic on figures you supply; verify any result independently before
        relying on it.
      </p>
    ),
  },
  {
    id: 'accuracy',
    heading: 'Prices are observations, not offers',
    body: (
      <p>
        Each price records what a supplier published at the moment we read it, shown with that timestamp.
        Prices change without notice and listings can contain errors, so we do not warrant that anything
        here is complete or current. Always confirm on the supplier&rsquo;s own site before you buy, and{' '}
        <Link href="/contact" className={LINK_CLASS}>
          tell us
        </Link>{' '}
        if you spot something wrong.
      </p>
    ),
  },
  {
    id: 'affiliate-disclosure',
    heading: 'Affiliate disclosure',
    body: (
      <p>
        Some outbound links are affiliate links, and we may earn a commission when one is used. The supplier
        pays it from its own margin, so it never increases your price. Ranking follows cost per milligram
        and verification data alone: it is never sold and never influenced by commission. This disclosure is
        made in line with FTC guidance.
      </p>
    ),
  },
  {
    id: 'third-party',
    heading: 'Suppliers and certificates',
    body: (
      <p>
        Product claims, specifications and certificates of analysis originate with independent suppliers and
        laboratories. We reproduce them; we did not commission the testing and cannot vouch for purity,
        safety or regulatory compliance. A listing is not an endorsement, and determining what is lawful
        where you live is your responsibility.
      </p>
    ),
  },
  {
    id: 'liability',
    heading: 'Limitation of liability',
    body: (
      <p>
        This site is provided &ldquo;as is&rdquo;, without warranty of any kind. To the fullest extent the
        law allows, {site.name} and its operators accept no liability for loss arising from your use of the
        site, from any product obtained through a listed supplier, or from reliance on a price, certificate
        or calculation shown here. Use of this site is at your own risk.
      </p>
    ),
  },
  {
    id: 'changes',
    heading: 'Changes and contact',
    body: (
      <p>
        We may revise this page as the site or the law changes; the date above shows the current version.
        Read it alongside our{' '}
        <Link href="/terms" className={LINK_CLASS}>
          Terms of Service
        </Link>{' '}
        and{' '}
        <Link href="/privacy" className={LINK_CLASS}>
          Privacy Policy
        </Link>
        . Questions go to{' '}
        <a href={`mailto:${site.contactEmail}`} className={LINK_CLASS}>
          {site.contactEmail}
        </a>
        .
      </p>
    ),
  },
];

export default async function DisclaimerPage() {
  const seo = await getSeoOverride(PAGE.path);
  return (
    <LegalPage
      structuredData={<PageSeo seo={PAGE} />}
      eyebrow="Legal"
      title={seo?.h1 || 'Legal Disclaimers'}
      updated="December 2026"
      sections={SECTIONS}
      intro={
        <p>
          {site.name} indexes peptide prices; it does not sell peptides. This page sets out what that means
          for you: where our numbers come from, how we make money, and where our responsibility ends. It
          applies to every page on {site.domain}.
        </p>
      }
    />
  );
}
