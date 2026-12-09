import { describe, expect, it } from 'vitest';
import { couponCardSummary, type CouponSummaryInput } from '@/components/coupons/coupon-card-summary';

function vendor(overrides: Partial<CouponSummaryInput> = {}): CouponSummaryInput {
  return {
    name: 'Vortex Research',
    country: 'United States',
    foundedYear: 2026,
    listingCount: 21,
    coaCount: 11,
    labVerified: false,
    coaLabName: null,
    shippingCost: { kind: 'unknown' },
    shippingSpeed: null,
    percentOff: 30,
    description: 'Stored editorial copy.',
    ...overrides,
  };
}

describe('couponCardSummary', () => {
  it('shortens country names that read badly before "-based"', () => {
    expect(couponCardSummary(vendor())).toContain('a U.S.-based research peptide supplier');
    expect(couponCardSummary(vendor({ country: 'United Kingdom' }))).toContain('U.K.-based');
  });

  it('uses an unlisted country exactly as stored', () => {
    expect(couponCardSummary(vendor({ country: 'Canada' }))).toContain('Canada-based');
  });

  it('leaves origin out entirely when the country is unverified', () => {
    const summary = couponCardSummary(vendor({ country: null }))!;
    expect(summary).toContain('Vortex Research is a research peptide supplier');
    expect(summary).not.toContain('-based');
  });

  it('omits the founding year when the record has none', () => {
    expect(couponCardSummary(vendor({ foundedYear: null }))).not.toContain('trading since');
  });

  it('states COA coverage honestly at each boundary', () => {
    expect(couponCardSummary(vendor({ coaCount: 0 }))).toContain('none with a published COA yet');
    expect(couponCardSummary(vendor({ coaCount: 21 }))).toContain('every one with a published COA');
    expect(couponCardSummary(vendor({ listingCount: 1, coaCount: 1 }))).toContain('1 product listed');
  });

  it('never clamps mid-sentence: stays inside the three-line budget', () => {
    const summary = couponCardSummary(
      vendor({
        name: 'An Unusually Long Supplier Name For Testing',
        labVerified: true,
        coaLabName: 'Janoshik Analytical',
        shippingCost: { kind: 'free' },
        shippingSpeed: 'Same-day dispatch before 2 PM EST',
      }),
    )!;
    expect(summary.length).toBeLessThanOrEqual(150);
    expect(summary.endsWith('.')).toBe(true);
  });

  it('falls back to the stored description when the record is too thin', () => {
    const summary = couponCardSummary(
      vendor({ country: null, foundedYear: null, listingCount: 0, coaCount: 0 }),
    );
    expect(summary).toBe('Stored editorial copy.');
  });

  it('returns null when there is nothing true to say', () => {
    const summary = couponCardSummary(
      vendor({ country: null, foundedYear: null, listingCount: 0, coaCount: 0, description: null }),
    );
    expect(summary).toBeNull();
  });
});
