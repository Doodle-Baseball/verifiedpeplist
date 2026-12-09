import { site } from '@/config/site';
import { CheckBadgeIcon, StarIcon, StoreIcon } from '@/components/icons/icons';
import { cn } from '@/lib/cn';

function BenefitCard({
  art,
  title,
  body,
  index,
  raised = false,
}: {
  art: React.ReactNode;
  title: string;
  body: string;
  index: number;
  /** The middle card sits a little higher, as the one the row centres on. */
  raised?: boolean;
}) {
  return (
    <article
      data-reveal="zoom"
      data-reveal-delay={index * 120}
      className={cn(
        'card-3d flex flex-col rounded-panel border bg-surface-raised p-6 sm:p-7',
        raised ? 'border-accent/30 shadow-lift md:relative md:-top-3' : 'border-line',
      )}
    >
      <div aria-hidden="true" className="card-3d-layer flex h-40 items-center justify-center rounded-card bg-accent-tint">
        {art}
      </div>
      <h3 className="mt-7 text-base font-black leading-snug text-content">{title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{body}</p>
    </article>
  );
}

/** Bars of different heights with the last one, "yours", in the accent colour. Purely illustrative. */
function ComparisonArt() {
  const heights = ['h-4', 'h-7', 'h-6', 'h-10', 'h-9', 'h-14', 'h-20'];
  return (
    <div className="flex items-end gap-2">
      {heights.map((height, index) => (
        <span
          key={height + index}
          className={`animate-listing-grow w-5 rounded-t-md ${height} ${index === heights.length - 1 ? 'bg-accent' : 'bg-accent-soft'}`}
          style={{ animationDelay: `${index * 80}ms` }}
        />
      ))}
    </div>
  );
}

function BacklinkArt() {
  return (
    <div className="flex items-center gap-1">
      <span className="rounded-chip border border-accent/30 bg-accent-tint px-3 py-2 font-mono text-xs font-black text-accent-strong">PL</span>
      <svg width="96" height="24" viewBox="0 0 96 24" fill="none" className="text-accent">
        <path d="M2 12 C 30 -4, 66 28, 94 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="6 6" className="animate-listing-dash" />
      </svg>
      <span className="rounded-chip bg-brand px-3 py-2 font-mono text-xs font-black text-white shadow-lift">YOU</span>
    </div>
  );
}

function ProfileArt() {
  return (
    <div className="w-48 rounded-card border border-line bg-surface-raised p-3 shadow-card">
      <div className="flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-chip bg-accent-soft text-accent-strong">
          <StoreIcon className="h-4 w-4" />
        </span>
        <span className="text-xs font-black text-content">Your Brand</span>
        <CheckBadgeIcon className="ml-auto h-4 w-4 text-accent" />
      </div>
      <div className="mt-3 space-y-1.5">
        <span className="block h-1.5 w-full rounded-pill bg-line" />
        <span className="block h-1.5 w-3/4 rounded-pill bg-line" />
      </div>
      <div className="mt-3 flex gap-1 text-rating">
        {[0, 1, 2, 3, 4].map((star) => (
          <StarIcon key={star} className="h-3 w-3" />
        ))}
      </div>
    </div>
  );
}

/**
 * "What you get": the three things a listing gives a brand. This section also
 * carries the argument the buyer-journey section used to make on its own, so
 * the page states it once instead of twice.
 */
export function ListingBenefits() {
  return (
    <section aria-labelledby="benefits-heading">
      <div data-reveal className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-2 rounded-pill border-2 border-coupon bg-gradient-to-b from-accent to-accent-strong px-4 py-2 font-mono text-micro font-black uppercase tracking-wider text-white shadow-card">
          What you get
        </span>
        <h2 id="benefits-heading" className="mt-5 text-2xl font-black leading-tight tracking-tight text-content sm:text-4xl">
          Be there when they <span className="text-accent">pick a supplier</span>
        </h2>
        <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
          Nobody buys a peptide from a banner. They buy after weighing cost per mg, vial size, published
          certificates and whether the company looks real. A listing puts your brand inside that comparison,
          while the decision is being made.
        </p>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3 lg:gap-8">
        <BenefitCard
          index={0}
          art={<ProfileArt />}
          title="A brand page buyers can check"
          body="Your company details, products, certificates and store link on one page: what a cautious buyer opens before they commit to an order."
        />
        <BenefitCard
          index={1}
          raised
          art={<BacklinkArt />}
          title="A backlink to your brand"
          body={`A followable link from ${site.name} to your store, on your brand page, so a reader who has just compared you favourably can act on it straight away.`}
        />
        <BenefitCard
          index={2}
          art={<ComparisonArt />}
          title="In the comparison itself"
          body="Your products sit in the directory normalised to cost per mg, beside every other supplier. Not an advert next to the results: a row inside them."
        />
      </div>
    </section>
  );
}
