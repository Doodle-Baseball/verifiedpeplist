import Link from 'next/link';
import { ArrowRightIcon } from '@/components/icons/icons';
import { cn } from '@/lib/cn';
import {
  HOME_CARD_CLASS,
  HOME_CARD_TEXT_CLASS,
  HOME_CARD_TITLE_CLASS,
  HOME_CTA_CLASS,
  HOME_EYEBROW_CLASS,
  HOME_HEADING_CLASS,
  HOME_LINK_CLASS,
  HOME_PANEL_CLASS,
  HOME_TEXT_CLASS,
} from '@/components/home/home-section-styles';

/** What to check on a certificate before relying on it, phrased as the question each field answers. */
const COA_CHECKS: readonly { title: string; detail: string }[] = [
  {
    title: 'Compound name',
    detail: 'Does the report identify the peptide you are researching, rather than a related one?',
  },
  {
    title: 'Batch or lot number',
    detail: 'Can you match the report to the specific batch the supplier is shipping?',
  },
  {
    title: 'Testing laboratory',
    detail: 'Does the document name the laboratory responsible, and could you contact it?',
  },
  { title: 'Test date', detail: 'When was the analysis actually run and reported?' },
  {
    title: 'Methods and results',
    detail: 'What was tested, and what do the reported figures establish on their own?',
  },
];

/**
 * The COA library, and what a certificate can and cannot tell you. The limits
 * are stated in the section rather than in a footnote, because a published COA
 * is routinely read as a guarantee that it is not.
 */
export function CoaGuideSection({ className }: { className?: string }) {
  return (
    <section aria-labelledby="coa-guide-heading" className={cn(HOME_PANEL_CLASS, className)}>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-10">
        <div>
          <span className={HOME_EYEBROW_CLASS}>Lab reports</span>
          <h2 id="coa-guide-heading" className={HOME_HEADING_CLASS}>
            Explore peptide <span className="text-accent">certificates of analysis</span>
          </h2>
          <p className={cn('mt-4', HOME_TEXT_CLASS)}>
            A certificate of analysis reports laboratory findings for a tested material. Depending on the
            laboratory and the method, it may cover identification, a purity result, the analytical methods used
            and batch details. The library collects the reports suppliers have published.
          </p>
          <Link href="/coas" className={cn('mt-6', HOME_CTA_CLASS)}>
            Browse the COA library
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
        <div className="space-y-4 lg:col-span-2">
          <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {COA_CHECKS.map((check) => (
              <div key={check.title} className={HOME_CARD_CLASS}>
                <dt className={HOME_CARD_TITLE_CLASS}>{check.title}</dt>
                <dd className={HOME_CARD_TEXT_CLASS}>{check.detail}</dd>
              </div>
            ))}
          </dl>
          <p className="rounded-card border border-danger/25 bg-danger/5 px-4 py-3.5 text-xs leading-6 text-content">
            <strong className="font-black">A published COA is not proof on its own.</strong> It does not establish
            that a product is authentic, safe or independently verified. Where the document came from, the methods
            it used, and whether it ties to the batch in hand all matter. The{' '}
            <Link href="/tools/coa-reader" className={HOME_LINK_CLASS}>
              COA reader
            </Link>{' '}
            walks through the fields field by field.
          </p>
        </div>
      </div>
    </section>
  );
}
