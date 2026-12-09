import type { Metadata } from 'next';
import Link from 'next/link';
import { site } from '@/config/site';
import { staticSeoPage } from '@/config/seo-pages';
import { PageSeo } from '@/components/seo/page-seo';
import { pageMetadata } from '@/lib/seo-defaults';
import { getSeoOverride, withSeo } from '@/lib/seo';
import { LegalPage, type LegalSection } from '@/components/layout/legal-page';

const PAGE = staticSeoPage('/terms');

export async function generateMetadata(): Promise<Metadata> {
  return withSeo(PAGE.path, pageMetadata(PAGE));
}

const LINK_CLASS = 'font-semibold text-brand hover:underline';
const LIST_CLASS = 'list-disc space-y-1.5 pl-5 marker:text-accent';

/**
 * Four short sections rather than fourteen long ones. Every clause from the
 * original is still in force: acceptance, scope of service, no-sale,
 * research-use, pricing accuracy, calculators, acceptable use, editorial
 * control, outbound links, intellectual property, liability, indemnity,
 * severance and contact. Compressed, not weakened. Terms nobody reads
 * protect nobody.
 */
const SECTIONS: LegalSection[] = [
  {
    id: 'using-this-site',
    heading: 'Using this site',
    body: (
      <>
        <p>
          These terms govern your use of {site.domain}. By opening any page you accept them; if you do not,
          stop using the site. You confirm you are at least 21 and are here in a research, professional or
          educational capacity. Read them alongside our{' '}
          <Link href="/disclaimer" className={LINK_CLASS}>
            Legal Disclaimers
          </Link>{' '}
          and{' '}
          <Link href="/privacy" className={LINK_CLASS}>
            Privacy Policy
          </Link>
          , whose detail applies in addition to this page.
        </p>
        <p>
          {site.name} is an independent index of peptide pricing. We read prices suppliers publish, normalise
          them to cost per milligram, and show them beside supplier profiles, certificates of analysis,
          discount codes and free calculators. We provide information and arithmetic; that is the whole
          service. We do not warrant that the site will be uninterrupted or error-free, and we may change,
          suspend or withdraw any part of it at any time without notice.
        </p>
      </>
    ),
  },
  {
    id: 'we-do-not-sell',
    heading: 'We index, we do not sell',
    body: (
      <>
        <p>
          {site.name} sells nothing. We do not manufacture, package, import, stock, ship or sell any
          substance. Every purchase you make after leaving this site is a contract between you and that
          supplier, under their terms. We take no payment and hold no stock, so we cannot cancel an order,
          change a price, chase a delivery, issue a refund or settle a dispute. The supplier is the party
          that can fix it. Tell us as well if you like, because a pattern of complaints is useful
          information about a listing.
        </p>
        <p>
          Everything referenced here is for laboratory research use only, never for human or animal
          consumption. Nothing indexed is a food, supplement, cosmetic or drug, and no statement on this
          site has been evaluated by the FDA. You agree not to use this site to source anything for
          consumption, and you accept that deciding what you may lawfully acquire, import, possess and
          handle in your jurisdiction is your responsibility alone.
        </p>
        <p>
          Each price records what a supplier published at the moment we read it, shown with that timestamp.
          It is not a quotation, not an offer, and not a promise the price is still live. We correct
          reported errors promptly but do not warrant that any price, stock status or specification is
          complete or current, and we mark a price that has gone stale rather than present it as fresh.
          Confirm on the supplier&rsquo;s own site before you buy. Our calculators do arithmetic on numbers
          you type in: the output is a computation, never a recommendation or a protocol.
        </p>
      </>
    ),
  },
  {
    id: 'acceptable-use',
    heading: 'Acceptable use, listings and ownership',
    body: (
      <>
        <p>The site is here to be read and used. You agree not to:</p>
        <ul className={LIST_CLASS}>
          <li>Scrape, mirror or bulk-copy our index or comparisons for a competing service.</li>
          <li>Burden our infrastructure, or circumvent a rate limit, block or robots directive.</li>
          <li>Access the admin area, any non-public endpoint or data that is not yours.</li>
          <li>Probe or test the site&rsquo;s security, introduce malware, or distribute spam.</li>
          <li>Submit false information through any form, or misrepresent an affiliation with us.</li>
        </ul>
        <p>
          We may withdraw access from anyone who breaches this section, without notice. Which suppliers we
          list, how we describe them and where they place are our editorial decisions. Ranking follows price
          and verification data. It is not for sale, and a paid listing buys presence in the directory and
          nothing else: not a rank, a rating, a favourable write-up or immunity from a correction.
        </p>
        <p>
          We link out to supplier storefronts and laboratories. We do not control those sites and a link is
          not an endorsement; once you follow one, that site&rsquo;s terms govern. Some outbound links earn
          us a commission from the supplier&rsquo;s margin, which never increases your price. The design,
          text, code, calculators, methodology and compiled index are ours or used under licence. You may
          read the site, print pages for your own research, and quote short extracts with a credit and a
          link back. You may not reproduce the index at scale or build a competing dataset from it. Supplier
          names and marks belong to their owners and appear here for identification only.
        </p>
      </>
    ),
  },
  {
    id: 'liability',
    heading: 'Liability, changes and contact',
    body: (
      <>
        <p>
          The site is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;, without warranty of any
          kind, express or implied, including implied warranties of merchantability, fitness for a
          particular purpose, accuracy and non-infringement. To the fullest extent the law allows,{' '}
          {site.name} and its operators are not liable for any indirect, incidental, consequential, special
          or punitive loss, nor for lost profits, lost data or business interruption arising from your use
          of this site. That includes loss connected with a product obtained from a listed supplier, an
          inaccurate or out-of-date price, reliance on calculator output, or any dealing with a third party
          found through us. Nothing here excludes liability that cannot lawfully be excluded, and where a
          jurisdiction disallows part of this section the rest still stands.
        </p>
        <p>
          You agree to indemnify {site.name} and its operators against any claim, loss, liability, cost or
          expense, including reasonable legal fees, arising from your use of this site, your breach of these
          terms, your purchase or handling of any third-party product, or your breach of any law that
          applies to you.
        </p>
        <p>
          We may revise these terms as the site and the law change, and a revision takes effect when
          published here; the date above shows the current version. If any provision is unenforceable it is
          severed and the rest continues, and a failure to enforce a provision is not a waiver. These terms
          are the entire agreement between us about your use of this site and create no partnership, agency
          or employment relationship. Questions, rights issues or problems with a listing go to{' '}
          <a href={`mailto:${site.contactEmail}`} className={LINK_CLASS}>
            {site.contactEmail}
          </a>{' '}
          or the{' '}
          <Link href="/contact" className={LINK_CLASS}>
            contact page
          </Link>
          . We would rather answer a question early than argue about a clause later.
        </p>
      </>
    ),
  },
];

export default async function TermsPage() {
  const seo = await getSeoOverride(PAGE.path);
  return (
    <LegalPage
      structuredData={<PageSeo seo={PAGE} />}
      eyebrow="Legal"
      title={seo?.h1 || 'Terms of Service'}
      updated="December 2026"
      sections={SECTIONS}
      intro={
        <>
          <p>
            These are the rules for using {site.name}. The essentials: we index prices, we do not sell
            anything, our figures are observations rather than offers, and ranking is never for sale.
          </p>
          <p>
            They apply to every page on {site.domain} and to every visitor, whether you came for a single
            price check or you use this index every week.
          </p>
        </>
      }
    />
  );
}
