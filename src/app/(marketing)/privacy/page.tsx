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

const SECTIONS: LegalSection[] = [
  {
    id: 'the-short-version',
    heading: 'The short version',
    body: (
      <>
        <p>
          If you only read one section, read this one. The rest of the page is the same thing in detail.
        </p>
        <ul className={LIST_CLASS}>
          <li>You can browse every price, supplier profile, guide and calculator without an account.</li>
          <li>We get personal information only when you type it into a form and send it to us.</li>
          <li>Your watchlist and your light/dark preference stay in your own browser. We never receive them.</li>
          <li>We set no advertising cookies and run no cross-site tracking or ad network.</li>
          <li>We never sell, rent or trade your information, and we never pass it to the suppliers we list.</li>
          <li>You can ask us what we hold, have it corrected, or have it deleted, whatever country you are in.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'what-we-collect',
    heading: 'What we collect, and when',
    body: (
      <>
        <p>
          There is no sign-up on {site.name}. Reading comparisons, opening supplier profiles, running the
          calculators and browsing guides all happen without an account and without us learning who you are.
        </p>
        <p>We receive personal information in exactly one situation: you chose to send it.</p>
        <ul className={LIST_CLASS}>
          <li>
            <strong className="font-bold text-content">Your name, email address and message</strong> when you
            write to us through the{' '}
            <Link href="/contact" className="font-semibold text-accent hover:underline">
              contact page
            </Link>
            .
          </li>
          <li>
            <strong className="font-bold text-content">Your email address</strong> when you subscribe to
            updates, or ask for a supplier&rsquo;s lab report and test history.
          </li>
          <li>
            <strong className="font-bold text-content">The details you enter on a listing application</strong>{' '}
            if you are a supplier applying through{' '}
            <Link href="/supplier-listing" className="font-semibold text-accent hover:underline">
              supplier listing
            </Link>
            , which is business contact information rather than consumer data.
          </li>
        </ul>
        <p>
          We never ask for payment card details, postal addresses, dates of birth, government identifiers or
          health information, and we have no use for any of them. Nothing is ever bought on this site.
          Purchases happen on a supplier&rsquo;s own storefront, so no payment data reaches us at any point.
        </p>
      </>
    ),
  },
  {
    id: 'stays-on-your-device',
    heading: 'What never leaves your browser',
    body: (
      <>
        <p>
          Two features store data in your browser&rsquo;s local storage. This is not transmitted to us, is
          not readable by us, and is not backed up anywhere:
        </p>
        <ul className={LIST_CLASS}>
          <li>
            <strong className="font-bold text-content">Your watchlist</strong>: the compounds and suppliers
            you save, held under the key <code className={CODE_CLASS}>peplookup:watchlist</code>.
          </li>
          <li>
            <strong className="font-bold text-content">Your theme preference</strong>: light or dark, held
            under <code className={CODE_CLASS}>peplookup:theme</code>.
          </li>
        </ul>
        <p>
          Clearing your browser&rsquo;s site data erases both immediately. Because they live on the device,
          a watchlist you build on your phone will not follow you to your laptop, and there is no account to
          sync them. That is a deliberate trade: slightly less convenience, nothing of yours on our servers.
        </p>
      </>
    ),
  },
  {
    id: 'how-we-use-it',
    heading: 'What we do with what you send',
    body: (
      <>
        <p>We use what you send us to do the thing you sent it for. Specifically:</p>
        <ul className={LIST_CLASS}>
          <li>To read and reply to your message, including any follow-up needed to resolve it.</li>
          <li>To send the lab report or test history you requested.</li>
          <li>To send occasional updates about new lab results, notable price movements and supplier codes, if you asked for them.</li>
          <li>To assess and respond to a supplier listing application.</li>
          <li>To investigate abuse, spam or attempted misuse of our forms.</li>
        </ul>
        <p className="font-semibold text-content">
          We do not sell, rent, trade or otherwise disclose your personal information for money or for
          anything else of value. We do not share it with the suppliers listed on this site. We do not use it
          to build an advertising profile, and we do not feed it to a data broker.
        </p>
      </>
    ),
  },
  {
    id: 'legal-basis',
    heading: 'Our legal basis for processing',
    body: (
      <>
        <p>
          Where data protection law requires us to name a basis for handling your information, these are the
          ones we rely on:
        </p>
        <ul className={LIST_CLASS}>
          <li>
            <strong className="font-bold text-content">Your consent</strong>: for sending you updates. You
            gave it by subscribing, and you can withdraw it at any time without giving a reason.
          </li>
          <li>
            <strong className="font-bold text-content">Legitimate interests</strong>: for replying to your
            message, keeping the site secure, preventing abuse, and understanding in aggregate which pages
            are useful.
          </li>
          <li>
            <strong className="font-bold text-content">Performance of a contract</strong>: for processing a
            supplier&rsquo;s listing application and the arrangement that follows from it.
          </li>
          <li>
            <strong className="font-bold text-content">Legal obligation</strong>: where we are required to
            retain or disclose something by law.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'processors',
    heading: 'The companies that process data for us',
    body: (
      <>
        <p>
          We keep the list of third parties deliberately short. Each one acts on our instructions, for the
          single purpose described:
        </p>
        <ul className={LIST_CLASS}>
          <li>
            <strong className="font-bold text-content">Web3Forms</strong> delivers contact-form submissions to
            our inbox, and processes the contents of the form in order to do so.
          </li>
          <li>
            <strong className="font-bold text-content">Our email delivery provider</strong> sends the
            messages we owe you, such as a requested lab report or a reply.
          </li>
          <li>
            <strong className="font-bold text-content">Our hosting and database providers</strong> run the
            site and store its pricing data.
          </li>
        </ul>
        <p>
          Like every web host, our infrastructure records standard server logs: IP address, user-agent,
          the page requested and a timestamp. These exist for security, abuse prevention and diagnosing
          faults. We do not mine these logs to profile you, link them to a person, or sell them.
        </p>
      </>
    ),
  },
  {
    id: 'cookies',
    heading: 'Cookies, in full',
    body: (
      <>
        <p className="font-semibold text-content">
          {site.name} sets no advertising cookies and no cross-site tracking cookies on the public site.
          There is no ad network, no retargeting pixel and no social tracking script.
        </p>
        <p>The complete list of cookies this site may set is:</p>
        <ul className={LIST_CLASS}>
          <li>
            An <strong className="font-bold text-content">administrator session cookie</strong>, issued only
            to a signed-in operator of this site. If you are a visitor, you will never receive it.
          </li>
          <li>
            A <strong className="font-bold text-content">click de-duplication cookie</strong> holding nothing
            but the value <code className={CODE_CLASS}>1</code>, kept for ten minutes after you follow a link
            to a supplier so a second click is not double-counted.
          </li>
          <li>
            A <strong className="font-bold text-content">survey de-duplication cookie</strong>, also just{' '}
            <code className={CODE_CLASS}>1</code> and also ten minutes, set after you answer the Chrome
            extension&rsquo;s uninstall question so the same answer is not recorded twice.
          </li>
        </ul>
        <p>
          Neither short-lived cookie contains anything that identifies you. Supplier websites you reach from
          here set their own cookies under their own policies, which we neither control nor can see.
        </p>
      </>
    ),
  },
  {
    id: 'affiliate-links',
    heading: 'Outbound clicks and affiliate links',
    body: (
      <>
        <p>
          Links to suppliers pass through a redirect on this site before forwarding you on. The redirect
          attaches our affiliate reference and keeps thousands of outbound links maintainable from one place.
          It requires no personal information and records none.
        </p>
        <p>
          For a link to a supplier&rsquo;s store, we count the click: which supplier, whether it came from
          the website or from our Chrome extension, and when. That is an aggregate tally, not a record of a
          person, and it cannot be traced back to you.
        </p>
        <p>
          The moment you land on a supplier&rsquo;s site you are governed by that company&rsquo;s privacy
          policy and cookie practices, including any affiliate-tracking cookie it sets. Our{' '}
          <Link href="/disclaimer" className="font-semibold text-accent hover:underline">
            affiliate disclosure
          </Link>{' '}
          sets out the commercial relationship, and confirms that commission never affects ranking or your
          price.
        </p>
      </>
    ),
  },
  {
    id: 'transfers',
    heading: 'Where your information goes',
    body: (
      <p>
        We operate on internet infrastructure, which means your information may be processed on servers
        outside the country you are reading from, including in the United States. Where information is
        transferred out of a territory whose law restricts such transfers, we rely on the safeguards our
        providers put in place for that purpose, such as standard contractual clauses. The protections
        described on this page apply to your information wherever it is processed.
      </p>
    ),
  },
  {
    id: 'retention',
    heading: 'How long we keep it',
    body: (
      <>
        <p>
          We keep personal information only as long as it is still doing the job you sent it for, and then we
          get rid of it:
        </p>
        <ul className={LIST_CLASS}>
          <li>Correspondence is kept while the matter is open and for a reasonable period afterwards, in case you follow up.</li>
          <li>A subscription is kept until you unsubscribe or ask us to delete it.</li>
          <li>Supplier application details are kept for the life of the listing arrangement.</li>
          <li>Server logs rotate on our providers&rsquo; ordinary schedules.</li>
          <li>Your watchlist and theme preference are kept until you clear them, because only your browser has them.</li>
        </ul>
        <p>You can shorten any of these at any time by asking us to delete what we hold.</p>
      </>
    ),
  },
  {
    id: 'your-rights',
    heading: 'Your rights, and how to use them',
    body: (
      <>
        <p>Whatever country you are in, you can ask us to:</p>
        <ul className={LIST_CLASS}>
          <li>Tell you what personal information we hold about you, and give you a copy.</li>
          <li>Correct anything inaccurate or incomplete.</li>
          <li>Delete what we hold.</li>
          <li>Stop sending you updates. The unsubscribe link in any message does this instantly.</li>
          <li>Restrict or object to what we are doing with your information.</li>
        </ul>
        <p>
          Depending on where you live, laws such as the EU and UK GDPR or the CCPA give you formal versions of
          these rights, including the right to complain to your data protection authority. Because we hold so
          little, we honour these requests for everyone rather than checking your postcode first. We do not
          charge for a request and we will not treat you differently for making one.
        </p>
        <p>
          Email{' '}
          <a href={`mailto:${site.contactEmail}`} className="font-semibold text-accent hover:underline">
            {site.contactEmail}
          </a>{' '}
          with what you want and we will action it. We aim to reply within 30 days, and sooner in practice.
        </p>
      </>
    ),
  },
  {
    id: 'do-not-track',
    heading: 'Do Not Track and global privacy signals',
    body: (
      <p>
        Because we do not track visitors across sites, serve behavioural advertising, or sell personal
        information, there is no cross-site tracking here for a Do Not Track or Global Privacy Control signal
        to switch off. We respect those signals by default, simply by not doing the thing they are designed to
        prevent.
      </p>
    ),
  },
  {
    id: 'security',
    heading: 'How we protect it',
    body: (
      <>
        <p>
          The whole site is served over HTTPS, the administrator dashboard sits behind a password and a
          session, and our privileged database credentials are held server-side and never shipped to a
          browser. We collect as little as possible in the first place, which remains the most reliable
          security measure available to us: information we never held cannot be exposed.
        </p>
        <p>
          That said, no method of transmitting or storing data is perfectly secure, and we will not pretend
          otherwise. We take reasonable measures to protect what you send us but cannot guarantee absolute
          security. If a breach ever affected your personal information, we would tell you and the relevant
          authority as the law requires, rather than hope you did not notice.
        </p>
      </>
    ),
  },
  {
    id: 'age',
    heading: 'Children and age restriction',
    body: (
      <p>
        {site.name} is intended for people aged 21 or over acting in a research, professional or educational
        capacity. It is not designed for or directed at children, and we do not knowingly collect personal
        information from anyone under 21. If you believe a minor has sent us something, contact us and we
        will delete it.
      </p>
    ),
  },
  {
    id: 'changes',
    heading: 'Changes to this policy',
    body: (
      <p>
        We will update this policy when the site changes or the law does. The date at the top always shows the
        current version, and material changes will be reflected there rather than slipped in silently.
        Continuing to use {site.name} after an update means you accept it, so a glance at this page now and
        then is worthwhile.
      </p>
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
            business that makes money from your data. We hold almost nothing about you, and this page explains
            precisely what &ldquo;almost nothing&rdquo; means, in the order you are most likely to care about.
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
