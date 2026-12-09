import type { Metadata } from 'next';
import Link from 'next/link';
import { site, whatsappUrl } from '@/config/site';
import { staticSeoPage } from '@/config/seo-pages';
import { pageMetadata } from '@/lib/seo-defaults';
import { getSeoOverride, withSeo } from '@/lib/seo';
import {
  ArrowRightIcon,
  BoltIcon,
  CheckIcon,
  ClockIcon,
  ExternalIcon,
  MailIcon,
  StoreIcon,
} from '@/components/icons/icons';
import { AccentedHeading } from '@/components/ui/accented-heading';
import { PageSeo } from '@/components/seo/page-seo';

const PAGE = staticSeoPage('/contact');

export async function generateMetadata(): Promise<Metadata> {
  return withSeo(PAGE.path, pageMetadata(PAGE));
}

/** One field style, so every input and the textarea share the same resting, hover and focus states. */
const FIELD_CLASS =
  'mt-2 w-full rounded-chip border border-line bg-surface px-4 py-3 text-sm text-content outline-none ' +
  'transition-[border-color,box-shadow] duration-150 placeholder:text-faint ' +
  'hover:border-line-strong focus:border-brand focus:ring-4 focus:ring-brand/15';

const LABEL_CLASS = 'text-xs font-black uppercase tracking-wide text-content';

/** Restates, as scannable chips, what the page already promises in prose. */
const HERO_ASSURANCES = [
  'Replies in 1 to 2 business days',
  'Corrections checked against the supplier page',
  'No newsletter sign-up',
] as const;

/** Sidebar cards: one shell, so the three line up exactly. */
function SideCard({
  icon,
  title,
  children,
  highlight = false,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
  /** The listing card is the one action we actively want suppliers to take. */
  highlight?: boolean;
}) {
  return (
    <div
      className={[
        'rounded-card border p-5 shadow-card transition-colors duration-150 sm:p-6',
        highlight ? 'border-brand/25 bg-brand-tint' : 'border-line bg-surface-raised hover:border-accent/40',
      ].join(' ')}
    >
      <div className="flex items-center gap-2.5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-chip bg-accent-tint text-accent-strong">
          {icon}
        </span>
        <h2 className="text-sm font-black uppercase tracking-wide text-content">{title}</h2>
      </div>
      <div className="mt-3">{children}</div>
    </div>
  );
}

export default async function ContactPage() {
  const seo = await getSeoOverride(PAGE.path);
  return (
    <div className="relative overflow-hidden">

      <div className="mx-auto max-w-shell px-4 py-12 sm:py-16">
        <PageSeo seo={PAGE} />

        <header className="max-w-3xl">
          <span className="animate-fade-up inline-flex items-center gap-2 rounded-pill border-2 border-coupon bg-gradient-to-b from-accent to-accent-strong px-4 py-2 font-mono text-micro font-black uppercase tracking-wider text-white shadow-card">
            <MailIcon className="h-3.5 w-3.5 text-coupon drop-shadow-sm" />
            Contact
          </span>
          <h1 className="animate-fade-up animate-delay-100 mt-6 text-4xl font-black leading-[1.05] tracking-tight text-content sm:text-5xl">
            {seo?.h1 ? <AccentedHeading text={seo.h1} /> : (
              <>
                Contact <span className="text-brand">Us</span>
              </>
            )}
          </h1>
          <span
            aria-hidden="true"
            className="animate-fade-up animate-delay-100 mt-6 block h-1 w-20 rounded-pill bg-gradient-to-r from-accent to-accent-strong"
          />
          <p className="animate-fade-up animate-delay-200 mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg">
            A real person reads every message sent through this page. Spotted a price that is out of date,
            supply peptides and want to be indexed, or need something handled on the legal side? This is the
            fastest route to us.
          </p>
          <ul className="animate-fade-up animate-delay-300 mt-7 flex flex-wrap gap-2">
            {HERO_ASSURANCES.map((assurance) => (
              <li
                key={assurance}
                className="inline-flex items-center gap-1.5 rounded-pill border border-line bg-surface-raised px-3 py-1.5 text-xs font-bold text-muted shadow-card"
              >
                <CheckIcon className="h-3.5 w-3.5 shrink-0 text-accent-strong" />
                {assurance}
              </li>
            ))}
          </ul>
        </header>

        {/* Hairline between the intro and the working part of the page. */}
        <hr className="mt-10 border-line" aria-hidden="true" />

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-start lg:gap-8">
          {/* Posts straight to Web3Forms, so the form works without JavaScript. */}
          <form
            action="https://api.web3forms.com/submit"
            method="POST"
            className="rounded-card border border-line bg-surface-raised p-6 shadow-card sm:p-8"
          >
            <h2 className="text-xl font-black tracking-tight text-content sm:text-2xl">Send us a message</h2>
            <span aria-hidden="true" className="mt-3 block h-1 w-12 rounded-pill bg-accent" />

            <input type="hidden" name="access_key" value="e27b035e-9204-4cd5-97c2-9ff1a41c53da" />
            <input type="hidden" name="subject" value={`New contact message from ${site.name}`} />
            <input type="hidden" name="from_name" value={`${site.name} Website`} />
            {/* Honeypot: people never see or tick it, spam bots do. */}
            <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" />

            <div className="mt-7 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className={LABEL_CLASS}>
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    className={FIELD_CLASS}
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className={LABEL_CLASS}>
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    className={FIELD_CLASS}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className={LABEL_CLASS}>
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={7}
                  placeholder="Your message"
                  className={`${FIELD_CLASS} resize-y`}
                />
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row-reverse sm:items-center sm:justify-between">
              <button
                type="submit"
                className="btn-3d group inline-flex items-center justify-center gap-2 rounded-pill bg-brand px-7 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-strong"
              >
                Send message
                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
              <p className="inline-flex items-center gap-2 text-xs font-bold text-muted">
                <ClockIcon className="h-4 w-4 shrink-0 text-accent" />
                Replies in 1 to 2 business days
              </p>
            </div>

          </form>

          {/* Sticky on desktop so the contact routes stay in view beside a long form. */}
          <aside className="space-y-4 lg:sticky lg:top-24">
            <SideCard icon={<MailIcon className="h-4 w-4" />} title="Email us directly">
              <p className="text-sm leading-relaxed text-muted">
                Best for anything with an attachment, such as a certificate of analysis.
              </p>
              <a
                href={`mailto:${site.contactEmail}`}
                className="mt-3 inline-flex items-center gap-1.5 break-all text-sm font-bold text-brand hover:underline"
              >
                {site.contactEmail}
              </a>
            </SideCard>

            <SideCard icon={<BoltIcon className="h-4 w-4" />} title="Message us on WhatsApp">
              <p className="text-sm leading-relaxed text-muted">
                Quickest route for a listing correction or a partnership question.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:underline"
              >
                {site.whatsapp}
                <ExternalIcon className="h-3.5 w-3.5" />
              </a>
            </SideCard>

            <SideCard icon={<StoreIcon className="h-4 w-4" />} title="Supplying peptides?" highlight>
              <p className="text-sm leading-relaxed text-muted">
                Listing applications have their own page, with the requirements and what a listing does and
                does not include.
              </p>
              <Link
                href="/supplier-listing"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-pill bg-brand px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-strong"
              >
                Apply for a listing
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </SideCard>
          </aside>
        </div>
      </div>
    </div>
  );
}
