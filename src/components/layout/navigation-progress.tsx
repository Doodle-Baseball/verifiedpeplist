'use client';

import { Suspense, useEffect, useState } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { LoadingOverlay } from '@/components/layout/loading-overlay';

/** Longest the loading overlay stays up for one click before it gives up and clears. */
const MAX_PENDING_MS = 15_000;

/** Gives immediate feedback for App Router navigations while server content loads. */
function NavigationProgressContent() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [pending, setPending] = useState(false);

  useEffect(() => {
    setPending(false);
  }, [pathname, searchParams]);

  useEffect(() => {
    function handleDocumentClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest('a');
      if (!link || link.target === '_blank' || link.hasAttribute('download')) return;

      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      // Same page: the current address, or an in-page "#section" link (tables of
      // contents, FAQ groups, the skip link). Nothing loads, so the path would
      // never change and the overlay would stay up over the page.
      if (url.pathname === window.location.pathname && url.search === window.location.search) return;
      setPending(true);
    }

    // Coming back with the browser's Back button can restore this page from
    // memory exactly as it was left, overlay included.
    function handlePageShow(event: PageTransitionEvent) {
      if (event.persisted) setPending(false);
    }

    document.addEventListener('click', handleDocumentClick, true);
    window.addEventListener('pageshow', handlePageShow);
    return () => {
      document.removeEventListener('click', handleDocumentClick, true);
      window.removeEventListener('pageshow', handlePageShow);
    };
  }, []);

  // A click whose navigation never happens (its own handler cancelled it, or
  // the address redirected back here) must not leave the page covered.
  useEffect(() => {
    if (!pending) return;
    const reset = setTimeout(() => setPending(false), MAX_PENDING_MS);
    return () => clearTimeout(reset);
  }, [pending]);

  return (
    <>
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-x-0 top-0 z-[100] h-0.5 origin-left bg-accent transition-transform duration-200 ${
          pending ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
        }`}
      />
      <LoadingOverlay active={pending} />
    </>
  );
}

export function NavigationProgress() {
  return (
    <Suspense fallback={null}>
      <NavigationProgressContent />
    </Suspense>
  );
}