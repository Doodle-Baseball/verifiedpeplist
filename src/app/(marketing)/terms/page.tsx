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

const LIST_CLASS = 'list-disc space-y-1.5 pl-5 marker:text-accent';

const SECTIONS: LegalSection[] = [
  {
    id: 'acceptance',
    heading: 'Accepting these terms',
    body: (
      <>
        <p>
          These terms are the agreement between you and {site.name} for your use of {site.domain} and
          everything on it. By opening any page of this site you accept them. If you do not accept them, stop
          using the site. That is the only remedy either of us needs.
        </p>
        <p>
          Read these terms together with our{' '}
          <Link href="/disclaimer" className="font-semibold text-brand hover:underline">
            Legal Disclaimers
          </Link>{' '}
          and{' '}
          <Link href="/privacy" className="font-semibold text-brand hover:underline">
            Privacy Policy
          </Link>
          . Where the Disclaimers address a subject in more detail, that detail applies in addition to what is
          written here. You also confirm that you are at least 21 years old and are using this site in a
          research, professional or educational capacity.
        </p>
      </>
    ),
  },
  {
    id: 'what-we-provide',
    heading: 'What we provide',
    body: (
      <>
        <p>
          {site.name} is an independent index of peptide pricing. We read prices that suppliers publish on
          their own storefronts, normalise them to a single comparable unit (cost per milligram) and present
          them beside supplier profiles, published certificates of analysis, current discount codes and a set
          of free calculators.
        </p>
        <p>
          We provide information and arithmetic. That is the entire service. We give no warranty that the site
          will be uninterrupted, error-free or available at any particular moment, and we may add, change,
          suspend or withdraw any part of it, including any page, tool, listing or feature, at any time and
          without notice to you.
        </p>
      </>
    ),
  },
  {
    id: 'we-do-not-sell',
    heading: 'We are not a seller and not a party to your purchase',
    body: (
      <>
        <p className="font-semibold text-content">
          {site.name} sells nothing. We do not manufacture, compound, formulate, package, label, import,
          stock, ship or sell any substance.
        </p>
        <p>
          Every purchase you make after leaving this site is a contract between you and that supplier, under
          that supplier&rsquo;s own terms. We take no payment, hold no funds, carry no stock and dispatch no
          orders. We have no power to cancel an order, alter a price, chase a delivery, issue a refund or
          arbitrate a dispute, and nothing on this site should be read as an offer to sell.
        </p>
        <p>
          If an order goes wrong, the supplier is the party that can fix it. Tell us too, if you like. A
          pattern of complaints is useful information about a listing, but understand that we can act on our
          index, not on your order.
        </p>
      </>
    ),
  },
  {
    id: 'research-use-only',
    heading: 'Research use only',
    body: (
      <>
        <p>
          Everything referenced on this site is presented as being for laboratory research use only, and never
          for human or animal consumption. Nothing indexed here is a food, supplement, cosmetic, drug or
          household product, and no statement on this site has been evaluated by the FDA.
        </p>
        <p>
          You agree that you will not use this site to source anything for consumption by a person or an
          animal, and that determining what you may lawfully acquire, import, possess and handle in your own
          jurisdiction is your responsibility alone. The presence of a listing in our index is not advice that
          it is lawful for you to obtain.
        </p>
      </>
    ),
  },
  {
    id: 'pricing-accuracy',
    heading: 'Prices are observations, not offers',
    body: (
      <>
        <p>
          Each price on this site is a record of what a supplier published at the moment we read it, shown
          with the time it was observed. It is not a quotation, not an offer, and not a promise that the price
          is still live. Suppliers change prices, run promotions, restructure vial sizes and sell out without
          telling us.
        </p>
        <p>
          We work to keep the index accurate and we correct reported errors promptly, but we do not warrant
          that any price, stock status, specification or supplier detail is complete, current or error-free.
          Confirm the price on the supplier&rsquo;s own site before you buy. Where a price has aged past our
          staleness threshold we mark it rather than present it as current, and you agree not to rely on any
          figure here as the basis of a transaction without checking it first.
        </p>
      </>
    ),
  },
  {
    id: 'tools',
    heading: 'Calculators and tools',
    body: (
      <p>
        Our calculators perform arithmetic on the numbers you type in. They have no knowledge of your
        material, your study, your equipment or your jurisdiction, and their output is a computation rather
        than a recommendation. The tools are provided for convenience and education only, without warranty of
        fitness for any purpose, and you are responsible for verifying any figure independently before it
        informs a decision. Do not treat a number from this site as a protocol.
      </p>
    ),
  },
  {
    id: 'acceptable-use',
    heading: 'Acceptable use',
    body: (
      <>
        <p>The site is here to be read and used. You agree not to:</p>
        <ul className={LIST_CLASS}>
          <li>Scrape, harvest, mirror or bulk-copy our pricing index, comparisons or database for a competing service.</li>
          <li>Use automated systems in a way that burdens our infrastructure, or circumvent any rate limit, block or robots directive.</li>
          <li>Attempt to access the administrator area, any non-public endpoint, or any account or data that is not yours.</li>
          <li>Probe, scan, interfere with or test the vulnerability of the site or its hosting.</li>
          <li>Introduce malware, or use the site to distribute spam or unlawful material.</li>
          <li>Submit false, misleading or fraudulent information through any form, including a listing application.</li>
          <li>Misrepresent an affiliation with {site.name}, or imply that we endorse you, your products or your business.</li>
          <li>Use the site for anything unlawful where you are, or to source material for consumption.</li>
        </ul>
        <p>
          We may restrict or withdraw access to anyone who breaches this section, without notice and at our
          discretion.
        </p>
      </>
    ),
  },
  {
    id: 'listings',
    heading: 'Supplier listings and our editorial control',
    body: (
      <>
        <p>
          Which suppliers we list, how we describe them and where they place in a comparison are editorial
          decisions that rest with us. Ranking follows price and verification data. It is not for sale, and no
          supplier can buy, negotiate or influence its position.
        </p>
        <p>
          A paid listing arrangement, set out on the{' '}
          <Link href="/supplier-listing" className="font-semibold text-brand hover:underline">
            supplier listing
          </Link>{' '}
          page, buys presence in the directory and nothing more. It does not buy a rank, a rating, a favourable
          write-up, immunity from a correction, or the removal of an unflattering fact. We may decline,
          suspend, amend or remove any listing at any time, including where a supplier&rsquo;s published
          information turns out to be inaccurate, and fees are handled under the terms given at the point of
          application.
        </p>
      </>
    ),
  },
  {
    id: 'third-party-links',
    heading: 'Third-party links and affiliate relationships',
    body: (
      <>
        <p>
          This site links out to supplier storefronts, laboratories and other third-party resources. We do not
          control those sites, we do not vet their content on an ongoing basis, and a link is not an
          endorsement. Once you follow one, that site&rsquo;s terms and privacy policy govern what happens
          next.
        </p>
        <p>
          Some outbound links are affiliate links, and we may earn a commission when you use one. The
          commission comes out of the supplier&rsquo;s margin and never increases your price. Our{' '}
          <Link href="/disclaimer" className="font-semibold text-brand hover:underline">
            affiliate disclosure
          </Link>{' '}
          sets this out in full, in line with FTC guidance.
        </p>
      </>
    ),
  },
  {
    id: 'intellectual-property',
    heading: 'Intellectual property',
    body: (
      <>
        <p>
          The design, text, layout, code, calculators, comparison methodology and the compiled pricing index
          are owned by {site.name} or used under licence, and are protected by copyright and database rights.
          You may read the site, print pages for your own research use, and quote short extracts with a visible
          credit and a link back.
        </p>
        <p>
          You may not reproduce the index at scale, republish our comparisons, or build a derivative or
          competing dataset from them without written permission. Supplier names, logos and trade marks belong
          to their respective owners and appear here for identification only, which implies no affiliation or
          endorsement in either direction. If you believe something here infringes your rights, write to us and
          we will look into it promptly.
        </p>
      </>
    ),
  },
  {
    id: 'liability',
    heading: 'Limits of liability',
    body: (
      <>
        <p>
          The site and everything on it are provided &ldquo;as is&rdquo; and &ldquo;as available,&rdquo;
          without warranty of any kind, express or implied, including implied warranties of merchantability,
          fitness for a particular purpose, accuracy and non-infringement.
        </p>
        <p>
          To the fullest extent the law allows, {site.name} and its operators are not liable for any indirect,
          incidental, consequential, special, exemplary or punitive loss, nor for lost profits, lost data or
          business interruption, arising from your use of this site. This includes loss connected with any
          product you obtain from a listed supplier, with a price or specification that was inaccurate or
          out of date, with reliance on calculator output, or with any dealing you have with a third party
          found through us.
        </p>
        <p>
          Nothing in these terms excludes or limits liability that cannot lawfully be excluded or limited. Some
          jurisdictions do not allow certain exclusions, so parts of this section may not apply to you, and in
          that case the remainder still stands.
        </p>
      </>
    ),
  },
  {
    id: 'indemnity',
    heading: 'Indemnity',
    body: (
      <p>
        You agree to indemnify and hold harmless {site.name} and its operators against any claim, loss,
        liability, damage, cost or expense, including reasonable legal fees, arising from your use of this
        site, your breach of these terms, your purchase or handling of any third-party product, or your breach
        of any law that applies to you.
      </p>
    ),
  },
  {
    id: 'changes-and-severance',
    heading: 'Changes, severance and the rest',
    body: (
      <>
        <p>
          We may revise these terms as the site and the law change, and a revision takes effect when it is
          published here. The date above shows the current version; continuing to use the site after a change
          means you accept it.
        </p>
        <p>
          If any provision of these terms is found unenforceable, it is severed and the remainder continues in
          force. A failure to enforce a provision is not a waiver of it. These terms are the entire agreement
          between us about your use of this site, and they do not create any partnership, agency or employment
          relationship between you and {site.name}.
        </p>
      </>
    ),
  },
  {
    id: 'contact',
    heading: 'Questions about these terms',
    body: (
      <p>
        If anything here is unclear, or you need to report an error, a rights issue or a problem with a
        listing, write to us at{' '}
        <a href={`mailto:${site.contactEmail}`} className="font-semibold text-brand hover:underline">
          {site.contactEmail}
        </a>{' '}
        or through the{' '}
        <Link href="/contact" className="font-semibold text-brand hover:underline">
          contact page
        </Link>
        . We would rather answer a question early than argue about a clause later.
      </p>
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
            These are the rules for using {site.name}. They are deliberately written to be read, because terms
            nobody understands protect nobody. The essentials: we index prices, we do not sell anything, our
            figures are observations rather than offers, and ranking is never for sale.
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
