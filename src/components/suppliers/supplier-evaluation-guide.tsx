import { ShieldCheckIcon } from '@/components/icons/icons';

/**
 * Supporting text for the supplier directory, rendered on the server so the
 * copy is in the initial HTML for search engines.
 *
 * Laid out like the FAQ panel below it (same panel, eyebrow and heading
 * treatment): heading on the left from `lg` up, stacked above the text on
 * smaller screens.
 */
export function SupplierEvaluationGuide({ vendorCount }: { vendorCount: number }) {
  return (
    <section id="supplier-evaluation-guide" className="mx-auto max-w-shell scroll-mt-24 px-4 pb-8">
      <div className="rounded-panel border border-line bg-surface-raised p-5 shadow-card sm:p-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-10">
          <div>
            <p className="eyebrow">Supplier guide</p>
            <h2 className="mt-3 text-[clamp(1.75rem,7vw,3rem)] font-black leading-[1.05] text-content">
              How to Choose the Right Peptide <span className="italic text-accent">Supplier</span>
            </h2>
          </div>

          <div className="space-y-4 lg:col-span-2">
            <p className="text-base leading-7 text-muted sm:text-lg sm:leading-8">
              Choosing between peptide suppliers starts with cost per milligram, not the headline price, because vial
              and pack sizes vary. Next, look for a certificate of analysis (COA) that matches your exact batch. Then
              compare shipping origin, dispatch times, payment methods, recent public reviews and active coupon codes.
              Every profile in this peptide suppliers directory shows these details side by side, so you can compare
              research peptide vendors in seconds.
            </p>

            <div className="flex items-start gap-3 rounded-card border border-accent/25 bg-accent-tint p-4 sm:p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-chip bg-surface-raised text-accent-strong shadow-card">
                <ShieldCheckIcon className="h-5 w-5" />
              </span>
              <p className="min-w-0 text-sm leading-7 text-content sm:text-base">
                VerifiedPepList tracks {vendorCount.toLocaleString('en-US')} peptide suppliers this way, with prices normalized to cost per mg and updated
                as listings change. Being listed is not an endorsement. Some Visit Site links are affiliate links, and
                featured partners are clearly labeled.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
