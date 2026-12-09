'use client';

import type { MouseEvent, ReactNode } from 'react';

/**
 * A contents link that scrolls to its section without writing the fragment
 * into the address bar.
 *
 * The href stays a real "#id" so the link still works without JavaScript, and
 * so middle-click, "open in new tab" and crawlers all behave normally; only a
 * plain left click is intercepted. Because no fragment lands in the URL, the
 * browser will not move focus for us either, so focus is moved by hand. A
 * keyboard or screen-reader user must end up at the section they asked for,
 * not back at the top of the document.
 */
export function LegalContentsLink({
  targetId,
  className,
  children,
}: {
  targetId: string;
  className?: string;
  children: ReactNode;
}) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    // Leave modified clicks to the browser: these are the gestures people use
    // to open a link in a new tab or window.
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (event.button !== 0) return;

    const target = document.getElementById(targetId);
    if (!target) return;

    event.preventDefault();

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });

    // tabIndex -1 is set on the section so it can receive focus; preventScroll
    // stops the focus call from fighting the smooth scroll above.
    target.focus({ preventScroll: true });
  }

  return (
    <a href={`#${targetId}`} onClick={handleClick} className={className}>
      {children}
    </a>
  );
}
