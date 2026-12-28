import { describe, expect, it } from 'vitest';
import { buildCompoundInput, researchFromLegacyJson, EMPTY_RESEARCH } from '../compound-content';
import type { RawCompoundFields } from '../compound-content';
import { compoundInputToProductColumns, compoundInputToContentArgs } from '../supabase/products';

/**
 * The FAQ heading is the newest of the four section titles (0036_faq_title.sql).
 * These cover the path a saved heading actually travels: admin form fields ->
 * CompoundInput -> the products column, plus the legacy JSON reader.
 */

const BLANK: RawCompoundFields = {
  name: 'Semaglutide',
  category: '',
  description: '',
  introDescription: '',
  aliases: [],
  forms: [],
  intakeTypes: [],
  purposePills: [],
  faqTitle: '',
  faqs: [],
  benefitsTitle: '',
  benefitsDescription: '',
  benefits: [],
  evidenceTitle: '',
  evidenceDescription: '',
  evidence: [],
  interactionsTitle: '',
  interactions: [],
  dosageTitle: '',
  dosageDescription: '',
  route: '',
  exampleRange: '',
  frequency: '',
  timing: '',
};

function inputFrom(fields: Partial<RawCompoundFields>) {
  const result = buildCompoundInput({ ...BLANK, ...fields });
  if (!result.ok) throw new Error(`expected a valid compound, got: ${result.errors.join(', ')}`);
  return result.input;
}

describe('the compound FAQ heading', () => {
  it('defaults to null so the page keeps its built-in heading', () => {
    expect(EMPTY_RESEARCH.faqTitle).toBeNull();
    expect(inputFrom({}).research.faqTitle).toBeNull();
  });

  it('keeps a heading the admin typed', () => {
    const input = inputFrom({ faqTitle: 'Semaglutide: frequently asked questions.' });
    expect(input.research.faqTitle).toBe('Semaglutide: frequently asked questions.');
  });

  it('treats a blank or whitespace-only field as no heading, not an empty one', () => {
    expect(inputFrom({ faqTitle: '   ' }).research.faqTitle).toBeNull();
  });

  it('writes the heading to the products row, where the other section titles live', () => {
    const columns = compoundInputToProductColumns(inputFrom({ faqTitle: 'Semaglutide: FAQ' }));
    expect(columns.faq_title).toBe('Semaglutide: FAQ');
  });

  it('clears the heading when the admin empties the field', () => {
    expect(compoundInputToProductColumns(inputFrom({})).faq_title).toBeNull();
  });

  it('is not part of the repeatable content the RPC replaces', () => {
    const args = compoundInputToContentArgs('semaglutide', inputFrom({ faqTitle: 'Semaglutide: FAQ' }));
    expect(Object.keys(args)).not.toContain('p_faq_title');
    expect(args.p_faqs).toEqual([]);
  });

  it('reads a heading out of the legacy research JSON', () => {
    expect(researchFromLegacyJson({ faqTitle: 'Old heading' }).faqTitle).toBe('Old heading');
    expect(researchFromLegacyJson({}).faqTitle).toBeNull();
  });
});
