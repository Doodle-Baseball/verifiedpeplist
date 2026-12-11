-- The /admin/seo "Index" switch becomes the one thing that puts a page in search.
--
-- Run this once in the Supabase SQL editor, after 0034. It is safe to re-run.
--
-- Until now a hardcoded site-wide noindex (INDEXABLE_PATHS in
-- src/lib/seo/indexing.ts) overruled the switch, so clicking Index or Noindex
-- in the dashboard changed the stored value but never the page's robots tag.
-- The blanket is gone; the switch is read instead. robots_index defaulted to
-- true, though, so without this every saved page would enter search the moment
-- that code deploys. Clearing it leaves the live site exactly as it is -- every
-- page noindex -- and each page now goes into search only when someone turns
-- its switch on in /admin/seo.

update public.seo_pages set robots_index = false where robots_index;

-- A page nobody has switched on stays out of search, so a row created by a save
-- or by the dashboard's bulk action starts off rather than on.
alter table public.seo_pages alter column robots_index set default false;
