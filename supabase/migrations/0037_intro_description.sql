-- Separate intro paragraph for the top of a compound page.
--
-- products.description has always been rendered twice: once under the <h1> in
-- the page header, and again as the body of the "What is X?" Overview box. That
-- forced the same paragraph into both places. This column holds the header
-- paragraph on its own, so a compound can open with a short hook and still have
-- a fuller Overview.
--
-- Nullable on purpose: null means the header falls back to description (and
-- then to summary), which is exactly what every compound renders today, so
-- existing rows are unaffected until someone fills this in.
--
-- Deliberately NOT added to public.import_compounds (0009), for the same reason
-- as faq_title (0036): the CSV format has no column for it, and that function
-- passes a compound's existing content straight back, so an import must never
-- blank an intro the CSV cannot carry.
--
-- Idempotent: safe to re-run.
alter table public.products
  add column if not exists intro_description text;

notify pgrst, 'reload schema';
