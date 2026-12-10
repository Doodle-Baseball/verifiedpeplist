import type { Metadata } from 'next';
import Link from 'next/link';
import { CoaFieldAccordion, type CoaField } from '@/components/tools/coa-field-accordion';
import { CoaChecklist } from '@/components/tools/coa-checklist';
import {
  BoltIcon,
  BoxIcon,
  ClockIcon,
  DocumentIcon,
  FlaskIcon,
  InfoIcon,
  ShieldCheckIcon,
  TagIcon,
  WarningIcon,
} from '@/components/icons/icons';

import { site } from '@/config/site';
import { staticSeoPage } from '@/config/seo-pages';
import { pageMetadata } from '@/lib/seo-defaults';
import { getSeoOverride, withSeo } from '@/lib/seo';
import { BuyPeptidesSection } from '@/components/tools/buy-peptides-section';
import { cn } from '@/lib/cn';
import { PageSeo } from '@/components/seo/page-seo';

const PAGE = staticSeoPage('/tools/coa-reader');

// The "Buy peptides" rail shows live prices, so the page is re-rendered on the
// same window as the other price pages rather than frozen at build time.
export const revalidate = 1800;

/** Same panel, heading and body treatment as the other tool pages' guide sections. */
const GUIDE_PANEL_CLASS = 'mt-8 rounded-panel border border-line bg-surface-raised p-5 shadow-card sm:p-8';
const GUIDE_HEADING_CLASS = 'mt-3 text-3xl font-black leading-tight text-content sm:text-4xl';
const GUIDE_TEXT_CLASS = 'text-sm leading-7 text-muted sm:text-base';
const INLINE_LINK_CLASS = 'font-bold text-brand hover:underline';

export async function generateMetadata(): Promise<Metadata> {
  return withSeo(PAGE.path, pageMetadata(PAGE));
}

const FIELDS: CoaField[] = [
  {
    icon: <TagIcon className="h-5 w-5" />,
    title: 'Product & Lot Identity',
    subtitle: 'Does the COA identify the exact peptide, lot, and method?',
    bullets: [
      'Peptide name (e.g. BPC-157 acetate) and its amino acid sequence',
      'Theoretical molecular weight in daltons: should match the MS result',
      'Lot or batch number that matches the vial label exactly',
      'Manufacturing date and report date',
      'Testing laboratory name, address, and analyst',
    ],
  },
  {
    icon: <InfoIcon className="h-5 w-5" />,
    title: 'Appearance',
    subtitle: 'A simple but meaningful check on the physical product.',
    bullets: [
      'Most lyophilized peptides should be a white to off-white powder',
      'Yellow or brown discoloration can signal oxidation or degradation',
      'Visible clumping or an unusual texture can point to moisture exposure',
      'Compare what’s reported here to the product photos and description',
    ],
  },
  {
    icon: <FlaskIcon className="h-5 w-5" />,
    title: 'HPLC Purity',
    subtitle: 'Tells you how chemically clean the sample is.',
    bullets: [
      'Reported as area % at roughly 210–220 nm, where peptide bonds absorb',
      '98% or higher is generally treated as the research-grade benchmark',
      '95–97% is usually acceptable for most research applications',
      'Anything under 95% suggests a synthesis or purification issue',
      'Purity is method-dependent: column, gradient, wavelength and integration settings all affect the number',
    ],
  },
  {
    icon: <BoltIcon className="h-5 w-5" />,
    title: 'Mass Spectrometry (MS)',
    subtitle: 'Confirms the molecule actually matches what the label claims.',
    bullets: [
      'MS checks that molecular weight and charge states match the expected peptide',
      'Look for the expected m/z values at the +2 or +3 charge states',
      'Major peaks should line up with the theoretical molecular weight',
      'HPLC tells you how clean it is; MS tells you what it actually is',
    ],
  },
  {
    icon: <BoxIcon className="h-5 w-5" />,
    title: 'Net Peptide Content',
    subtitle: 'How much actual peptide is in the vial, excluding counterions.',
    bullets: [
      'Expressed as a % of gross weight, after accounting for water, salts and counterions like TFA or acetate',
      'Typical range is 75–90% for acetate salts',
      'Matters for dosing math: a vial labeled "10 mg" might contain closer to 8 mg of actual peptide',
      'Skipping this figure can throw reconstitution calculations off by 10–25%',
    ],
  },
  {
    icon: <ShieldCheckIcon className="h-5 w-5" />,
    title: 'Endotoxin Testing',
    subtitle: 'Bacterial endotoxin testing, most relevant for in-vitro work.',
    bullets: [
      'Reported in EU/mg or EU/mL',
      'A common research-grade limit is under 1 EU/mg, sometimes up to 5 EU/mg',
      'Performed with a LAL (Limulus Amebocyte Lysate) assay',
      'Often missing from bare-minimum COAs: worth requesting directly before in-vitro use',
    ],
  },
  {
    icon: <WarningIcon className="h-5 w-5" />,
    title: 'Heavy Metals',
    subtitle: 'ICP-MS screening for residual lead, mercury, arsenic and cadmium.',
    bullets: [
      'Usually reported in ppm (parts per million)',
      'Should sit below the ICH Q3D limits used for parenteral research material',
      'Often run as a separate test from the main identity/purity report',
      'If it’s missing, it’s reasonable to ask the supplier for it directly',
    ],
  },
  {
    icon: <DocumentIcon className="h-5 w-5" />,
    title: 'Residual Solvents',
    subtitle: 'Trace synthesis solvents like acetonitrile, TFA, or methanol.',
    bullets: [
      'Reported against ICH Q3C guideline classes',
      'Class 1 solvents (e.g. benzene) should be undetectable',
      'Class 2/3 solvents (acetonitrile, methanol) have defined allowable limits',
      'Usually grouped into a single "residual solvents" section on the report',
    ],
  },
  {
    icon: <ClockIcon className="h-5 w-5" />,
    title: 'Dates & Sign-off',
    subtitle: 'Traceability and accountability for the report itself.',
    bullets: [
      'Manufacturing date for the lot',
      'Testing date and report date',
      'Retest date, if used: typically 1–2 years out for a lyophilized peptide',
      'Analyst name, QA reviewer, and a document control ID',
      'Stripped PDF metadata (missing author or lab info) is itself a red flag',
    ],
  },
];

export default async function CoaReaderGuidePage() {
  const seo = await getSeoOverride(PAGE.path);
  return (
    <div className="relative overflow-hidden">

      <div className="mx-auto max-w-shell px-4 pt-14">
        <PageSeo seo={PAGE} />
        <section className="mx-auto max-w-4xl text-center">
          <span className="animate-fade-up inline-flex items-center gap-2 rounded-pill border border-line bg-surface-raised px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-content shadow-card">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            COA reader · Field guide
          </span>
          <h1 className="animate-fade-up animate-delay-100 mx-auto mt-6 max-w-4xl text-3xl font-black leading-tight tracking-tight text-content sm:text-4xl lg:text-5xl">
            {seo?.h1 ? (
              seo.h1
            ) : (
              <>
                How to Read a <span className="text-accent">Peptide COA</span>
              </>
            )}
          </h1>
          <p className="animate-fade-up animate-delay-200 mx-auto mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg">
            What each field on a certificate of analysis is for, what the number printed against it actually
            measures, and the marks that give away a fabricated document. Work your own COA through the checklist
            below, field by field.
          </p>
          <div className="animate-fade-up animate-delay-300 mx-auto mt-8 flex max-w-2xl items-start gap-4 rounded-card border border-danger/25 bg-surface-raised p-4 text-left shadow-card sm:p-5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-chip bg-danger/10 text-danger">
              <WarningIcon className="h-5 w-5" />
            </span>
            <p className="text-sm leading-6 text-muted">
              <strong className="font-bold text-content">Watch for fakes.</strong> Fabricated certificates
              circulate widely in this market, and a convincing layout costs nothing to produce. A genuine COA
              ties itself to one batch, names a laboratory you could contact, and dates the method it used.
              Where any of the three is missing, you are holding a claim rather than evidence.
            </p>
          </div>
        </section>

        <section aria-labelledby="checklist-heading" className={cn(GUIDE_PANEL_CLASS, 'mt-12')}>
          <p className="eyebrow">Check your own</p>
          <h2 id="checklist-heading" className={GUIDE_HEADING_CLASS}>
            COA verification <span className="italic text-accent">checklist</span>
          </h2>
          <div className="mt-6">
            <CoaChecklist />
          </div>
        </section>

        <section aria-labelledby="what-heading" className={GUIDE_PANEL_CLASS}>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-10">
            <div>
              <p className="eyebrow">The basics</p>
              <h2 id="what-heading" className={GUIDE_HEADING_CLASS}>
                What is a peptide <span className="italic text-accent">COA?</span>
              </h2>
            </div>
            <div className="space-y-4 lg:col-span-2">
              <p className={GUIDE_TEXT_CLASS}>
                A certificate of analysis is a batch document. It records what one specific lot was tested for and
                what came back, which is what ties the vial in your hand to something measured rather than to a
                label and a promise.
              </p>
              <p className={GUIDE_TEXT_CLASS}>
                A COA worth reading answers four questions:{' '}
                <strong className="text-content">Identity</strong> (is this the right molecule?),{' '}
                <strong className="text-content">Purity</strong> (how clean is the material?),{' '}
                <strong className="text-content">Content</strong> (how much of the vial is peptide?), and{' '}
                <strong className="text-content">Contaminants</strong> (what came along with it?). One that answers
                fewer narrows what you can conclude, however confident the figure at the top looks.
              </p>
              <p className={GUIDE_TEXT_CLASS}>
                None of it is a guarantee. A COA is a research documentation tool, not a medical certificate, and it
                describes the batch that was tested rather than the vial on your shelf. Check that the lot numbers
                match before you lean on it.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="approach-heading" className={GUIDE_PANEL_CLASS}>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-10">
            <div>
              <p className="eyebrow">Our approach</p>
              <h2 id="approach-heading" className={GUIDE_HEADING_CLASS}>
                Part of {site.name}&rsquo;s <span className="italic text-accent">COA Verification</span> Approach
              </h2>
            </div>
            <p className={cn('lg:col-span-2', GUIDE_TEXT_CLASS)}>
              This reader is one part of how {site.name} treats certificates. The{' '}
              <Link href="/coas" className={INLINE_LINK_CLASS}>
                lab reports directory
              </Link>{' '}
              links straight through to the documents suppliers have published, and every supplier profile records
              whether a COA is on file against each listing. Read together, they let you check a claim against its
              source instead of taking the claim on trust, and they make a missing certificate as visible as a
              published one.
            </p>
          </div>
        </section>

        <section aria-labelledby="fields-heading" className={GUIDE_PANEL_CLASS}>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow">Every field</p>
              <h2 id="fields-heading" className={GUIDE_HEADING_CLASS}>
                Field-by-field <span className="italic text-accent">breakdown</span>
              </h2>
              <p className={cn('mt-3 max-w-2xl', GUIDE_TEXT_CLASS)}>
                Nine fields, in the order a certificate usually prints them. Open any one for what it should
                contain, and for what a thin version of it quietly leaves out.
              </p>
            </div>
            <p className="font-mono text-micro font-bold uppercase tracking-wide text-muted">{FIELDS.length} fields</p>
          </div>
          <div className="mt-6">
            <CoaFieldAccordion fields={FIELDS} />
          </div>
        </section>
      </div>

      {/* Outside the page container so the product rail runs the full width of the screen. */}
      <BuyPeptidesSection supplierSlug="disguised-alpha" className="mt-8 pb-14" />
    </div>
  );
}
