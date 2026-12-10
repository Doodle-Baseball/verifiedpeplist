import Link from 'next/link';
import { ArrowRightIcon } from '@/components/icons/icons';
import { cn } from '@/lib/cn';
import {
  HOME_CTA_CLASS,
  HOME_EYEBROW_CLASS,
  HOME_HEADING_CLASS,
  HOME_PANEL_CLASS,
  HOME_TEXT_CLASS,
} from '@/components/home/home-section-styles';

/**
 * The coupon directory. Kept deliberately short: a code's terms live with the
 * supplier and change without notice, so the section points at the directory
 * rather than restating any offer here.
 */
export function CouponDirectorySection({ className }: { className?: string }) {
  return (
    <section aria-labelledby="coupon-directory-heading" className={cn(HOME_PANEL_CLASS, className)}>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-10">
        <div>
          <span className={HOME_EYEBROW_CLASS}>Discounts</span>
          <h2 id="coupon-directory-heading" className={HOME_HEADING_CLASS}>
            Peptide coupon codes and supplier <span className="text-accent">discounts</span>
          </h2>
        </div>
        <div className="space-y-4 lg:col-span-2">
          <p className={HOME_TEXT_CLASS}>
            Suppliers run discount codes, limited promotions and occasional special pricing. The directory
            collects the ones currently published, so you can review offers in one place instead of opening every
            supplier&rsquo;s site in turn.
          </p>
          <p className={HOME_TEXT_CLASS}>
            Availability changes without warning. Check that a code still applies, and read the final price, on
            the supplier&rsquo;s own checkout before you rely on it.
          </p>
          <Link href="/coupon" className={HOME_CTA_CLASS}>
            View coupon codes
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
