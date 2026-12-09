import { LISTED_PLAN_ID, formatPlanPrice, vendorListingPlan } from '@/config/vendor-listing';
import { ArrowRightIcon, CheckCircleIcon, GlobeIcon } from '@/components/icons/icons';
import { ScrollToApplyLink } from '@/components/vendor-listing/scroll-to-apply-link';

/**
 * The single listing on offer: what it includes, its price, and the three
 * steps to get it. The steps used to be their own section, which repeated the
 * price and the payment methods stated here; folding them in says it once.
 */
export function VendorListingPlans() {
  const plan = vendorListingPlan(LISTED_PLAN_ID);
  // Integer cents to whole dollars at the render boundary; the "$" is set apart as a superscript.
  const amount = (plan.priceCents / 100).toLocaleString('en-US');
  const interval = plan.interval === 'month' ? 'month' : 'year';
  const price = formatPlanPrice(plan);

  const steps = [
    {
      title: 'Send your brand details',
      body: 'Storefront, affiliate sign-up link, where your COAs live, and the commission and customer discount you offer. One form.',
    },
    {
      title: `Pay ${price} by Bitcoin or PayPal`,
      body: 'We show you where to send it, you upload the payment screenshot. No invoicing back-and-forth, no card details.',
    },
    {
      title: 'We verify, then you are live',
      body: 'We confirm the payment, check your links resolve and your COAs load, and publish within one business day.',
    },
  ];

  return (
    <section
      data-reveal="zoom"
      aria-labelledby="plans-heading"
      className="relative overflow-hidden rounded-panel border border-line bg-gradient-to-br from-surface-raised via-surface-raised to-accent-tint p-6 shadow-card sm:p-10 lg:p-12"
    >
      <div className="relative grid gap-10 lg:grid-cols-5 lg:items-center lg:gap-12">
        <div className="lg:col-span-3">
          <span className="inline-flex items-center gap-2 rounded-pill border-2 border-coupon bg-gradient-to-b from-accent to-accent-strong px-4 py-2 font-mono text-micro font-black uppercase tracking-wider text-white shadow-card">
            One listing, one price
          </span>
          <h2 id="plans-heading" className="mt-5 text-2xl font-black leading-tight tracking-tight text-content sm:text-4xl">
            Everything the <span className="text-accent">{price}</span> covers
          </h2>
          <p className="mt-3 flex items-start gap-2.5 text-sm font-bold text-accent-strong">
            <GlobeIcon className="mt-0.5 h-4 w-4 shrink-0" />
            Every listed brand gets a followable link to its own storefront.
          </p>
          <ul className="mt-8 grid gap-x-10 gap-y-5 sm:grid-cols-2">
            {plan.features.map((feature) => (
              <li key={feature.title} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-pill bg-accent-tint text-accent">
                  <CheckCircleIcon className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-sm font-bold text-content sm:text-base">{feature.title}</span>
                  <span className="mt-0.5 block text-sm leading-relaxed text-muted">{feature.detail}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <div className="panel-dark listing-card-3d-dark relative mx-auto max-w-sm overflow-hidden rounded-panel border border-white/10 p-6 text-center sm:p-8">
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-accent via-accent-soft to-accent" />
            <p className="relative font-mono text-xs font-bold uppercase tracking-widest text-white/60">{plan.name} listing</p>
            <p className="relative mt-4 flex items-start justify-center text-white">
              <span className="mt-1.5 text-2xl font-semibold text-white/60">$</span>
              <span className="text-6xl font-extrabold leading-none tracking-tight">{amount}</span>
            </p>
            <p className="relative mt-3 text-sm font-medium text-white/70">Per {interval} · Bitcoin or PayPal</p>
            <p className="relative mx-auto mt-4 max-w-xs border-t border-white/10 pt-4 text-xs leading-relaxed text-white/60">
              No guaranteed revenue, traffic, or rankings. Your payment covers the listing described here.
            </p>
            {/* Hover changes colour and shadow only: a transform here would move
                the link out from under a stationary pointer and strobe its state. */}
            <ScrollToApplyLink className="group relative mt-6 inline-flex w-full items-center justify-center gap-2 rounded-pill bg-surface-raised px-6 py-3.5 text-sm font-bold text-content shadow-lift transition-colors hover:bg-accent-tint">
              List Your Brand
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </ScrollToApplyLink>
          </div>
        </div>
      </div>

      {/* The three steps to get it, on the same card as the price they refer to. */}
      <ol className="relative mt-10 grid gap-6 border-t border-line pt-10 sm:gap-8 md:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step.title} className="flex gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-chip border-2 border-coupon bg-gradient-to-b from-accent to-accent-strong font-mono text-sm font-black text-white shadow-card">
              {index + 1}
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-black leading-snug text-content">{step.title}</span>
              <span className="mt-1.5 block text-sm leading-relaxed text-muted">{step.body}</span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
