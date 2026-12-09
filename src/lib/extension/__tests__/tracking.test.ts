import { describe, expect, it } from 'vitest';
import { parseClickSource, uninstallFeedbackSchema } from '../schema';

describe('parseClickSource', () => {
  it('recognises the extension', () => {
    expect(parseClickSource('extension')).toBe('extension');
    expect(parseClickSource(' Extension ')).toBe('extension');
  });

  it('counts anything else as the website', () => {
    expect(parseClickSource(null)).toBe('website');
    expect(parseClickSource('newsletter')).toBe('website');
  });
});

describe('uninstallFeedbackSchema', () => {
  it('accepts a reason, a note, or both', () => {
    expect(uninstallFeedbackSchema.safeParse({ reason: 'too_many_popups', details: null }).success).toBe(true);
    expect(uninstallFeedbackSchema.safeParse({ reason: null, details: 'Slow' }).success).toBe(true);
  });

  it('rejects an empty answer and an over-long note', () => {
    expect(uninstallFeedbackSchema.safeParse({ reason: null, details: null }).success).toBe(false);
    expect(uninstallFeedbackSchema.safeParse({ reason: 'other', details: 'x'.repeat(1001) }).success).toBe(false);
  });
});
