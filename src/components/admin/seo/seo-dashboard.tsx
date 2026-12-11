'use client';

import { useMemo, useState, useTransition } from 'react';
import { setPageRobotsIndexAction, setPagesRobotsIndexAction } from '@/app/admin/(dashboard)/seo/actions';
import { useRouter } from 'next/navigation';
import type { SeoEntry, SeoPageKind } from '@/lib/admin/seo';
import { effectiveSeo, type EffectiveSeo } from '@/lib/seo-status';
import { SeoEditDialog } from '@/components/admin/seo/seo-edit-dialog';
import { cn } from '@/lib/cn';
import { ExternalIcon, PencilIcon, SearchIcon, WarningIcon } from '@/components/icons/icons';

const PAGE_SIZE = 24;
const VISIBLE_KEYWORDS = 4;

/**
 * Review pages are left out: each one now redirects to its supplier page, so there is
 * nothing to edit. Coupon pages are left out because they were removed from the site,
 * so their entries are stale and not editable any more.
 */
type ListedKind = Exclude<SeoPageKind, 'review' | 'coupon'>;
type KindFilter = 'all' | ListedKind;

const KIND_TABS: readonly { value: KindFilter; label: string }[] = [
  { value: 'all', label: 'All pages' },
  { value: 'static', label: 'Static pages' },
  { value: 'compound', label: 'Compounds' },
  { value: 'supplier', label: 'Suppliers' },
  { value: 'guide', label: 'Guides' },
];

const KIND_LABEL: Record<ListedKind, string> = {
  static: 'Static',
  compound: 'Compound',
  supplier: 'Supplier',
  guide: 'Guide',
};

interface Row {
  entry: SeoEntry & { kind: ListedKind };
  seo: EffectiveSeo;
}

function isListed(entry: SeoEntry): entry is SeoEntry & { kind: ListedKind } {
  if (entry.kind === 'review' || entry.kind === 'coupon') return false;
  // An inactive supplier has no live listings, so its page is not worth optimising.
  if (entry.kind === 'supplier' && entry.supplierActive === false) return false;
  return true;
}

export function SeoDashboard({ entries, setupError }: { entries: SeoEntry[]; setupError: string | null }) {
  const [query, setQuery] = useState('');
  const [kind, setKind] = useState<KindFilter>('all');
  const [page, setPage] = useState(0);
  const [editingPath, setEditingPath] = useState<string | null>(null);
  const [selection, setSelection] = useState<ReadonlySet<string>>(new Set());

  const rows = useMemo<Row[]>(
    () =>
      entries.filter(isListed).map((entry) => ({
        entry,
        seo: effectiveSeo(entry.defaults, entry.override),
      })),
    [entries],
  );

  // Held against the current rows rather than used raw: a page that has since
  // been renamed or deactivated must not be written to by the bulk action.
  const selectedPaths = useMemo(
    () => rows.filter((row) => selection.has(row.entry.path)).map((row) => row.entry.path),
    [rows, selection],
  );

  const kindCounts = useMemo(() => {
    const counts: Record<KindFilter, number> = { all: rows.length, static: 0, compound: 0, supplier: 0, guide: 0 };
    for (const row of rows) counts[row.entry.kind] += 1;
    return counts;
  }, [rows]);

  const needle = query.trim().toLowerCase();
  const filtered = rows.filter((row) => {
    if (kind !== 'all' && row.entry.kind !== kind) return false;
    if (!needle) return true;
    return (
      row.entry.name.toLowerCase().includes(needle) ||
      row.entry.path.toLowerCase().includes(needle) ||
      row.seo.title.toLowerCase().includes(needle) ||
      row.seo.keywords.some((keyword) => keyword.toLowerCase().includes(needle))
    );
  });

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount - 1);
  const pageRows = filtered.slice(currentPage * PAGE_SIZE, (currentPage + 1) * PAGE_SIZE);
  const editing = editingPath ? (entries.find((entry) => entry.path === editingPath) ?? null) : null;

  function toggleSelected(path: string) {
    setSelection((current) => {
      const next = new Set(current);
      if (!next.delete(path)) next.add(path);
      return next;
    });
  }

  function resetPaging<T>(setter: (value: T) => void) {
    return (value: T) => {
      setter(value);
      setPage(0);
    };
  }

  return (
    <div className="space-y-6">
      {setupError ? (
        <div role="alert" className="flex gap-3 rounded-card border border-warn/30 bg-warn/5 px-5 py-4 text-sm text-content">
          <WarningIcon className="mt-0.5 h-5 w-5 shrink-0 text-warn" />
          <div>
            <p className="font-bold">Saving is disabled until the SEO tables exist.</p>
            <p className="mt-1 text-muted">{setupError}</p>
          </div>
        </div>
      ) : null}

      <section className="rounded-card border border-line bg-surface-raised p-5 sm:p-6">
        <label className="flex items-center gap-2 rounded-chip border border-line bg-surface px-3.5 py-2.5 focus-within:border-brand">
          <SearchIcon className="h-4 w-4 shrink-0 text-faint" />
          <span className="sr-only">Search pages</span>
          <input
            type="search"
            value={query}
            onChange={(event) => resetPaging(setQuery)(event.target.value)}
            placeholder="Search by page name, URL, title or keyword"
            className="min-w-0 flex-1 bg-transparent text-sm text-content outline-none placeholder:text-faint focus-visible:ring-0"
          />
        </label>

        <div role="group" aria-label="Page type" className="mt-4 flex flex-wrap gap-2">
          {KIND_TABS.map((tab) => (
            <button
              key={tab.value}
              type="button"
              aria-pressed={kind === tab.value}
              onClick={() => resetPaging(setKind)(tab.value)}
              className={cn(
                'rounded-pill border px-3.5 py-1.5 text-xs font-bold transition-colors duration-150',
                kind === tab.value
                  ? 'border-brand bg-brand text-surface'
                  : 'border-line bg-surface text-muted hover:border-brand hover:text-content',
              )}
            >
              {tab.label} ({kindCounts[tab.value]})
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted">
            {filtered.length} page{filtered.length === 1 ? '' : 's'}
          </p>
        </div>

        {pageRows.length === 0 ? (
          <p className="mt-4 rounded-card border border-dashed border-line p-10 text-center text-sm text-muted">
            No pages match this search.
          </p>
        ) : (
          <>
            <BulkRobotsBar
              selectedPaths={selectedPaths}
              matchingCount={filtered.length}
              onSelectAll={() => setSelection(new Set(filtered.map((row) => row.entry.path)))}
              onClear={() => setSelection(new Set())}
              onApplied={() => setSelection(new Set())}
              disabled={Boolean(setupError)}
            />
            <ul className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
              {pageRows.map((row) => (
                <SeoCard
                  key={row.entry.path}
                  row={row}
                  onEdit={() => setEditingPath(row.entry.path)}
                  selected={selection.has(row.entry.path)}
                  onToggleSelected={() => toggleSelected(row.entry.path)}
                  disabled={Boolean(setupError)}
                />
              ))}
            </ul>
          </>
        )}

        {pageCount > 1 ? (
          <div className="mt-5 flex items-center justify-between gap-3 text-sm">
            <button
              type="button"
              onClick={() => setPage(currentPage - 1)}
              disabled={currentPage === 0}
              className="rounded-chip border border-line bg-surface px-3 py-1.5 font-semibold text-content hover:border-brand disabled:opacity-50"
            >
              Previous
            </button>
            <span className="text-muted">
              Page {currentPage + 1} of {pageCount}
            </span>
            <button
              type="button"
              onClick={() => setPage(currentPage + 1)}
              disabled={currentPage >= pageCount - 1}
              className="rounded-chip border border-line bg-surface px-3 py-1.5 font-semibold text-content hover:border-brand disabled:opacity-50"
            >
              Next
            </button>
          </div>
        ) : null}
      </section>

      {editing ? <SeoEditDialog key={editing.path} entry={editing} onClose={() => setEditingPath(null)} /> : null}
    </div>
  );
}

const SELECTION_BUTTON =
  'rounded-chip border border-line bg-surface px-3 py-1.5 text-xs font-bold text-content transition-colors duration-150 hover:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50';

const ROBOTS_BUTTON =
  'rounded-chip border px-3.5 py-1.5 text-xs font-bold uppercase transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50';

function pageWord(count: number): string {
  return `${count} page${count === 1 ? '' : 's'}`;
}

/**
 * Writes the stored robots tag on every selected page at once, so a whole page
 * type can be put in or out of search without clicking each card. A page only
 * reaches the sitemap and search engines once its tag says index, so switching
 * on is confirmed first; switching off needs no confirmation.
 *
 * The selection itself is deliberately transient client state: it is a one-off
 * action on the pages in front of you, not a view worth sharing as a link.
 */
function BulkRobotsBar({
  selectedPaths,
  matchingCount,
  onSelectAll,
  onClear,
  onApplied,
  disabled,
}: {
  selectedPaths: readonly string[];
  matchingCount: number;
  onSelectAll: () => void;
  onClear: () => void;
  onApplied: () => void;
  disabled: boolean;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const count = selectedPaths.length;
  const busy = disabled || pending;

  function apply(robotsIndex: boolean) {
    if (count === 0) return;
    const confirmed =
      !robotsIndex ||
      window.confirm(`Allow indexing on ${pageWord(count)}? They enter the sitemap and search engines can list them.`);
    if (!confirmed) return;

    setError(null);
    setStatus(null);
    startTransition(async () => {
      const result = await setPagesRobotsIndexAction(selectedPaths, robotsIndex);
      if (result.error) {
        setError(result.error);
        return;
      }
      setStatus(`${pageWord(result.updated)} set to ${robotsIndex ? 'Index' : 'Noindex'}.`);
      onApplied();
      router.refresh();
    });
  }

  return (
    <div className="mt-4 rounded-chip border border-line bg-surface-sunken px-4 py-3">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <p className="text-sm font-bold text-content">{count === 0 ? 'No pages selected' : `${pageWord(count)} selected`}</p>
        <button type="button" onClick={onSelectAll} disabled={busy || matchingCount === 0} className={SELECTION_BUTTON}>
          Select all {matchingCount} matching
        </button>
        <button type="button" onClick={onClear} disabled={busy || count === 0} className={SELECTION_BUTTON}>
          Clear
        </button>
        <div className="flex flex-wrap items-center gap-2 sm:ml-auto">
          <button
            type="button"
            onClick={() => apply(true)}
            disabled={busy || count === 0}
            className={cn(ROBOTS_BUTTON, 'border-ok/30 bg-ok/10 text-ok hover:bg-ok/20')}
          >
            {pending ? 'Saving' : 'Index selected'}
          </button>
          <button
            type="button"
            onClick={() => apply(false)}
            disabled={busy || count === 0}
            className={cn(ROBOTS_BUTTON, 'border-danger/30 bg-danger/10 text-danger hover:bg-danger/20')}
          >
            {pending ? 'Saving' : 'Noindex selected'}
          </button>
        </div>
      </div>
      <p className="mt-2 text-xs text-muted">
        Switching a page on writes its robots tag and adds it to /sitemap.xml. A page can still be noindex for another
        reason, which its card says.
      </p>
      {error ? (
        <p role="alert" className="mt-2 text-xs font-semibold text-danger">
          {error}
        </p>
      ) : null}
      <p role="status" aria-live="polite" className="mt-2 text-xs font-semibold text-ok empty:mt-0">
        {status ?? ''}
      </p>
    </div>
  );
}

function SeoCard({
  row,
  onEdit,
  selected,
  onToggleSelected,
  disabled,
}: {
  row: Row;
  onEdit: () => void;
  selected: boolean;
  onToggleSelected: () => void;
  disabled: boolean;
}) {
  const { entry, seo } = row;
  const hiddenKeywords = seo.keywords.length - VISIBLE_KEYWORDS;

  return (
    <li
      className={cn(
        'flex flex-col rounded-card border bg-surface p-4 shadow-sm transition-colors',
        selected ? 'border-brand' : 'border-line hover:border-accent/40',
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <input
            type="checkbox"
            checked={selected}
            onChange={onToggleSelected}
            disabled={disabled}
            aria-label={`Select ${entry.name} for the bulk action`}
            className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50"
          />
          <div className="min-w-0">
            <span className="rounded-pill bg-surface-sunken px-2 py-0.5 text-micro font-bold uppercase text-muted">
              {KIND_LABEL[entry.kind]}
            </span>
            <h3 className="mt-1.5 truncate font-black text-content">{entry.name}</h3>
            <a
              href={entry.path}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-0.5 inline-flex max-w-full items-center gap-1 truncate font-mono text-xs text-brand hover:underline"
            >
              <span className="truncate">{entry.path}</span>
              <ExternalIcon className="h-3 w-3 shrink-0" />
            </a>
          </div>
        </div>
        <RobotsToggle entry={entry} storedIndex={seo.robotsIndex} disabled={disabled} />
      </div>

      <dl className="mt-3 space-y-2 text-sm">
        <div>
          <dt className="text-micro font-bold uppercase text-faint">Meta title</dt>
          <dd className="line-clamp-2 text-content">{seo.title}</dd>
        </div>
        <div>
          <dt className="text-micro font-bold uppercase text-faint">Meta description</dt>
          <dd className="line-clamp-2 text-muted">{seo.description}</dd>
        </div>
        <div>
          <dt className="text-micro font-bold uppercase text-faint">Keywords</dt>
          <dd className="mt-1 flex flex-wrap gap-1">
            {seo.keywords.length === 0 ? (
              <span className="text-xs text-faint">None yet</span>
            ) : (
              <>
                {seo.keywords.slice(0, VISIBLE_KEYWORDS).map((keyword) => (
                  <span key={keyword} className="rounded-pill bg-brand-soft px-2 py-0.5 text-xs font-semibold text-brand-strong">
                    {keyword}
                  </span>
                ))}
                {hiddenKeywords > 0 ? <span className="text-xs text-faint">+{hiddenKeywords}</span> : null}
              </>
            )}
          </dd>
        </div>
      </dl>

      <div className="mt-auto flex justify-end pt-4">
        <button
          type="button"
          onClick={onEdit}
          disabled={disabled}
          className="inline-flex items-center gap-1.5 rounded-chip bg-brand px-3.5 py-2 text-xs font-bold text-surface transition-colors duration-150 hover:bg-brand-strong disabled:opacity-50"
        >
          <PencilIcon className="h-3.5 w-3.5" />
          Edit
        </button>
      </div>
    </li>
  );
}

/**
 * The page's stored robots tag, as a switch. Clicking writes the tag; the live
 * page can still be noindex for a reason the dashboard cannot change (a failed
 * quality rule, or the site-wide setting), which is called out under the badge
 * so a green "Index" is never read as a promise that the page is in search.
 */
function RobotsToggle({ entry, storedIndex, disabled }: { entry: SeoEntry; storedIndex: boolean; disabled: boolean }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const overridden = storedIndex && !entry.indexing.indexable;

  function toggle() {
    setError(null);
    startTransition(async () => {
      const result = await setPageRobotsIndexAction(entry.path, !storedIndex);
      if (result.error) {
        setError(result.error);
        return;
      }
      router.refresh();
    });
  }

  return (
    <div className="flex shrink-0 flex-col items-end gap-1">
      <button
        type="button"
        onClick={toggle}
        disabled={disabled || pending}
        aria-pressed={storedIndex}
        title={storedIndex ? 'Indexed - click to set noindex' : 'Noindex - click to allow indexing'}
        className={cn(
          'inline-flex shrink-0 items-center gap-1.5 rounded-pill border px-2.5 py-1 text-micro font-bold uppercase transition-colors duration-150',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-1',
          'disabled:cursor-not-allowed disabled:opacity-50',
          storedIndex
            ? 'border-ok/30 bg-ok/10 text-ok hover:bg-ok/20'
            : 'border-danger/30 bg-danger/10 text-danger hover:bg-danger/20',
        )}
      >
        <span
          aria-hidden="true"
          className={cn('h-1.5 w-1.5 rounded-full', storedIndex ? 'bg-ok' : 'bg-danger')}
        />
        {pending ? 'Saving' : storedIndex ? 'Index' : 'Noindex'}
      </button>
      {overridden ? (
        <span className="max-w-[11rem] text-right text-micro leading-tight text-muted">
          Live page still noindex
        </span>
      ) : null}
      {error ? (
        <span role="alert" className="max-w-[11rem] text-right text-micro leading-tight text-danger">
          {error}
        </span>
      ) : null}
    </div>
  );
}
