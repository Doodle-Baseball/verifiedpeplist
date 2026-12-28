-- Per-compound FAQ section heading.
--
-- The other section headings (benefits, evidence, interactions) have lived
-- on products since 0008; the FAQ heading was the only one still hardcoded in
-- the page, so a compound could not title its own FAQ block. Nullable, like its
-- siblings: null means the page renders its built-in "Frequently asked
-- questions." heading, so every existing compound is unaffected.
--
-- Deliberately NOT added to public.import_compounds (0009). FAQs themselves are
-- not part of the CSV format, and that function passes a compound's existing
-- FAQs straight back; the heading follows the same rule, so a CSV import can
-- never blank a heading the CSV has no column for.
--
-- Idempotent: safe to re-run.
alter table public.products
  add column if not exists faq_title text;

notify pgrst, 'reload schema';
