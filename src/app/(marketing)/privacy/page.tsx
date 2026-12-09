import type { Metadata } from 'next';
import Link from 'next/link';
import { site } from '@/config/site';
import { staticSeoPage } from '@/config/seo-pages';
import { PageSeo } from '@/components/seo/page-seo';
import { pageMetadata } from '@/lib/seo-defaults';
import { getSeoOverride, withSeo } from '@/lib/seo';
import { LegalPage, type LegalSection } from '@/components/layout/legal-page';

const PAGE = staticSeoPage('/privacy');

export async function generateMetadata(): Promise<Metadata> {
  return withSeo(PAGE.path, pageMetadata(PAGE));
}

const LIST_CLASS = 'list-disc space-y-1.5 pl-5 marker:text-accent';
const CODE_CLASS = 'rounded bg-surface-sunken px-1.5 py-0.5 font-mono text-xs text-content';
const LINK_CLASS = 'font-semibold text-brand hover:underline';

/**
 * Three sections rather than fifteen, grouped by the only three questions a
 * reader has: what do you have, what do you do with it, and how do I make you
 * stop. Every commitment from the long version survives: the browser-only
 * storage keys, the full cookie list, named processors, legal bases,
 * retention, transfers, security, DNT/GPC, the age limit and the statutory
 * rights. Shorter prose, identical promises.
 */
/**
 * Three sections, each kept deliberately short: a privacy policy is only
 * useful if it is read to the end. Shortening is compression, not retreat.
 * every commitment from the long version is still here (browser-only storage
 * keys, the full cookie list, named processors, legal bases, retention,
 * transfers, security, breach notice, DNT/GPC, the age limit and the
 * statutory rights). Lists carry what prose was padding out.
 */
const SECTIONS: LegalSection[] = [
  {
    id: 'what-we-collect',
    heading: 'What we collect',
    body: (
      <>
        <p>
          There is no sign-up on {site.name}. Browsing, comparing and using the calculators all happen
          without an account. We receive personal information in one situation only: you typed it into a
          form and sent it.
        </p>
        <ul className={LIST_CLASS}>
          <li>Your name, email and message, when you write to us.</li>
          <li>Your email, when you subscribe or request a supplier&rsquo;s lab report.</li>
          <li>A listing application&rsquo;s details, if you are a supplier: business contact data.</li>
        </ul>
        <p>
          We never ask for card details, postal addresses, dates of birth, government identifiers or health
          information. Nothing is bought on this site, so no payment data reaches us.
        </p>
        <p>
          Your watchlist (<code className={CODE_CLASS}>peplookup:watchlist</code>) and theme preference (
          <code className={CODE_CLASS}>peplookup:theme</code>) are stored in your browser. We never receive
          them, and clearing your site data erases both.
        </p>
        <p>
          We set no advertising or cross-site tracking cookies. The complete list is an administrator
          session cookie, and two de-duplication cookies holding the value{' '}
          <code className={CODE_CLASS}>1</code> for ten minutes so one click or survey answer is not counted
          twice. Our hosts keep standard server logs for security; we do not mine them to profile you.
        </p>
      </>
    ),
  },
  {
    id: 'what-we-do-with-it',
    heading: 'What we do with it',
    body: (
      <>
        <p>
          We use what you send to do the thing you sent it for: reply to you, send the report you asked
          for, send updates you opted into, assess a listing application, and investigate abuse of our
          forms.
        </p>
        <p>
          <strong className="font-semibold text-content">
            We never sell, rent or trade your personal information
          </strong>
          , never share it with the suppliers we list, and never use it to build an advertising profile.
        </p>
        <ul className={LIST_CLASS}>
          <li>
            <strong className="font-semibold text-content">Legal bases:</strong> your consent for updates,
            legitimate interests for replies and security, contract for supplier listings, and legal
            obligation where the law requires.
          </li>
          <li>
            <strong className="font-semibold text-content">Processors:</strong> Web3Forms for contact-form
            delivery, our email provider, and our hosting and database providers. Each acts on our
            instructions.
          </li>
          <li>
            <strong className="font-semibold text-content">Where it goes:</strong> possibly servers outside
            your country, including the United States, under safeguards such as standard contractual
            clauses.
          </li>
          <li>
            <strong className="font-semibold text-content">How long:</strong> only while it is still doing
            its job: correspondence while open, a subscription until you unsubscribe, logs on ordinary
            rotation.
          </li>
        </ul>
        <p>
          The site is served over HTTPS, the admin dashboard sits behind a password, and database
          credentials never reach a browser. No system is perfectly secure, and if a breach affected your
          information we would tell you and the relevant authority. Outbound supplier links pass through a
          redirect that records no personal information; clicks are counted in aggregate only, and our{' '}
          <Link href="/disclaimer" className={LINK_CLASS}>
            affiliate disclosure
          </Link>{' '}
          confirms commission never affects ranking or your price.
        </p>
      </>
    ),
  },
  {
    id: 'your-rights',
    heading: 'Your rights',
    body: (
      <>
        <p>Wherever you live, you can ask us to:</p>
        <ul className={LIST_CLASS}>
          <li>Tell you what we hold, and give you a copy.</li>
          <li>Correct it, or delete it.</li>
          <li>Stop sending updates. The unsubscribe link does this instantly.</li>
          <li>Restrict or object to what we are doing with it.</li>
        </ul>
        <p>
          The GDPR and CCPA give formal versions of these rights, including a complaint to your data
          protection authority. We honour them for everyone rather than checking your postcode, free of
          charge, and we will not treat you differently for asking. Email{' '}
          <a href={`mailto:${site.contactEmail}`} className={LINK_CLASS}>
            {site.contactEmail}
          </a>{' '}
          and we aim to reply within 30 days.
        </p>
        <p>
          We do not track across sites or sell data, so Do Not Track and Global Privacy Control signals have
          nothing here to switch off, because we respect them by default. This site is for people 21 or over; we do
          not knowingly collect information from anyone younger, so{' '}
          <Link href="/contact" className={LINK_CLASS}>
            tell us
          </Link>{' '}
          if a minor has sent us something. The date above always shows the current version of this policy.
        </p>
      </>
    ),
  },
];

export default async function PrivacyPage() {
  const seo = await getSeoOverride(PAGE.path);
  return (
    <LegalPage
      structuredData={<PageSeo seo={PAGE} />}
      eyebrow="Legal"
      title={seo?.h1 || 'Privacy Policy'}
      updated="December 2026"
      sections={SECTIONS}
      intro={
        <>
          <p>
            {site.name} is a price-comparison index, not a shop, not an advertising network, and not a
            business that makes money from your data. We hold almost nothing about you, and this page
            explains precisely what &ldquo;almost nothing&rdquo; means.
          </p>
          <p>
            It covers every page on {site.domain}. It does not cover the third-party supplier sites we link
            to; each of those publishes its own policy, and you should read it before you buy.
          </p>
        </>
      }
    />
  );
}
