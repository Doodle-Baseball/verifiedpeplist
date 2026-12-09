/**
 * Splits a heading so the closing words carry the brand green and the rest
 * stays black. The text is usually an admin SEO override, so the split is
 * computed at render time: an editor can reword the heading in /admin/seo and
 * the colouring still lands sensibly, instead of being hard-coded to words
 * that no longer exist.
 */

/** Words given the accent colour, when the heading is long enough to spare them. */
const ACCENT_WORDS = 2;
/** Below this, colouring part of it leaves too little in the base colour. */
const MIN_WORDS_TO_SPLIT = 3;

export function splitThemedHeading(text: string): { lead: string; accent: string } {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length < MIN_WORDS_TO_SPLIT) return { lead: words.join(' '), accent: '' };

  const accent = words.slice(-ACCENT_WORDS).join(' ');
  const lead = words.slice(0, -ACCENT_WORDS).join(' ');
  return { lead, accent };
}

export function ThemedHeading({ text }: { text: string }) {
  const { lead, accent } = splitThemedHeading(text);

  if (!accent) return <>{lead}</>;

  return (
    <>
      {lead} <span className="text-brand">{accent}</span>
    </>
  );
}
