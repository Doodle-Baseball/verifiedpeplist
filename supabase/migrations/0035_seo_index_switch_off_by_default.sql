-- The /admin/seo "Index" switch becomes the one thing that puts a page in search.
--
-- Run this once in the Supabase SQL editor, after 0034. It is safe to re-run.
--
-- Until now a hardcoded site-wide noindex (INDEXABLE_PATHS in
-- src/lib/seo/indexing.ts) overruled the switch, so clicking Index or Noindex
-- in the dashboard changed the stored value but never the page's robots tag.
-- The blanket is gone and the switch is read instead, so the column default is
-- what keeps a page out of search until someone turns it on in /admin/seo.

-- A page nobody has switched on stays out of search, so a row created by a save
-- or by the dashboard's bulk action starts off rather than on.
alter table public.seo_pages alter column robots_index set default false;

-- This migration also carried a one-time
--
--   update public.seo_pages set robots_index = false where robots_index;
--
-- to clear the rows that defaulted to true while the blanket was still in
-- place. It was applied on 2026-12-11 and is deliberately not kept here,
-- because it is not idempotent in any useful sense: re-running the file on a
-- database where pages have since been switched on -- which is the usual reason
-- to re-run a migration -- would silently take exactly those pages back out of
-- search. A fresh project does not need it either, since
-- new-project-bootstrap.sql seeds rows with robots_index = true and clears them
-- in its own closing section.
