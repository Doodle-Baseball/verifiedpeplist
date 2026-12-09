import { formatShipping, shippingSteps } from '@/lib/format';
import type { ShippingCost } from '@/lib/schema';

/**
 * Everything the coupon card's summary line is allowed to draw on. Each field
 * is read straight off the supplier record, so the sentence can only ever say
 * something the vendor's own data already says.
 */
export type CouponSummaryInput = {
  name: string;
  country: string | null;
  foundedYear: number | null;
  listingCount: number;
  /** Listings with a COA or lab report we can actually open. */
  coaCount: number;
  labVerified: boolean;
  coaLabName: string | null;
  shippingCost: ShippingCost;
  shippingSpeed: string | null;
  percentOff: number;
  /** The vendor's own editorial copy, used when the record is too thin to describe. */
  description: string | null;
};

function plural(count: number, one: string, many: string): string {
  return `${count.toLocaleString('en-US')} ${count === 1 ? one : many}`;
}

/**
 * Countries whose full name reads badly in front of "-based". Anything not
 * listed is used exactly as stored: a country we have not verified stays out
 * of the sentence entirely rather than being guessed at.
 */
const SHORT_COUNTRY: Readonly<Record<string, string>> = {
  'United States': 'U.S.',
  'United States of America': 'U.S.',
  'United Kingdom': 'U.K.',
  'United Arab Emirates': 'UAE',
};

/** "a U.S.-based supplier", "a supplier". Never a country we have not verified. */
function openingClause(name: string, country: string | null, foundedYear: number | null): string {
  const origin = country ? `${SHORT_COUNTRY[country] ?? country}-based` : null;
  const parts = [origin, 'research peptide supplier'].filter(Boolean).join(' ');
  if (foundedYear !== null) return `${name} is a ${parts} trading since ${foundedYear}.`;
  return `${name} is a ${parts}.`;
}

/** What the vendor actually has on the shelf, and how much of it is documented. */
function catalogueClause(listingCount: number, coaCount: number): string | null {
  if (listingCount === 0) return null;
  const listings = plural(listingCount, 'product listed', 'products listed');
  if (coaCount === 0) return `${listings}, none with a published COA yet.`;
  if (coaCount >= listingCount) return `${listings}, every one with a published COA.`;
  return `${listings}, ${coaCount.toLocaleString('en-US')} with a published COA.`;
}

/** Who tested the product, when we know it. Never a purity or safety claim. */
function labClause(labVerified: boolean, coaLabName: string | null): string | null {
  if (!labVerified) return null;
  if (coaLabName) return `Lab verified through ${coaLabName}.`;
  return 'Lab verified against third-party reports.';
}

/** Cost first, then the first shipping step, matching how supplier cards read. */
function shippingClause(cost: ShippingCost, speed: string | null): string | null {
  const parts = [cost.kind === 'unknown' ? null : formatShipping(cost), shippingSteps(speed)[0]].filter(Boolean);
  if (parts.length === 0) return null;
  return `${parts.join(', ')}.`;
}

/**
 * Three lines of a coupon card at its narrowest column hold roughly this many
 * characters. Measured rather than guessed: past it the card clamps and the
 * sentence dies mid-word, which is what the old copy did.
 */
const SUMMARY_BUDGET = 150;

/**
 * The card's summary, assembled from the supplier's own record rather than
 * written per vendor. Hand-written copy for 35 vendors would mean making
 * claims about real businesses that nothing in the data supports; this says
 * only what the record says, and reads the same way on every card.
 *
 * Clauses are added in priority order while they still fit the three-line
 * budget, so every card ends on a full stop instead of an ellipsis.
 *
 * Falls back to the vendor's stored description when the record carries too
 * little to describe, so a sparse vendor still gets a sentence rather than a
 * stub.
 */
export function couponCardSummary(vendor: CouponSummaryInput): string | null {
  const candidates = [
    openingClause(vendor.name, vendor.country, vendor.foundedYear),
    catalogueClause(vendor.listingCount, vendor.coaCount),
    labClause(vendor.labVerified, vendor.coaLabName),
    shippingClause(vendor.shippingCost, vendor.shippingSpeed),
  ].filter((clause): clause is string => clause !== null);

  const clauses: string[] = [];
  let length = 0;
  for (const clause of candidates) {
    const added = clauses.length === 0 ? clause.length : clause.length + 1;
    if (clauses.length > 0 && length + added > SUMMARY_BUDGET) continue;
    clauses.push(clause);
    length += added;
  }

  // One clause is just the vendor's name restated; the stored description is
  // more use to a reader than that.
  if (clauses.length < 2) return vendor.description?.trim() || null;

  return clauses.join(' ');
}
