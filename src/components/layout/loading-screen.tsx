'use client';

import { useEffect, useRef, useState } from 'react';

/** How long the spinner and progress bar hold before fading, and how long that fade takes. */
const HOLD_MS = 300;
const FADE_MS = 180;

/** Same curve as the bar's CSS fill, so the percentage tracks the bar exactly. */
function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
}

/** The named CSS animation running on an element, or undefined where the browser can't report it. */
function cssAnimation(element: Element | null, name: string): CSSAnimation | undefined {
  if (!element || typeof element.getAnimations !== 'function' || typeof CSSAnimation === 'undefined') return undefined;
  return element
    .getAnimations()
    .find((animation): animation is CSSAnimation => animation instanceof CSSAnimation && animation.animationName === name);
}

/**
 * The page's entrance animations (.animate-fade-up) start at first paint,
 * underneath the splash, so they would be over before anyone saw them.
 * Rewinding them as the splash starts to fade plays them as the page appears.
 */
function replayEntranceAnimations() {
  for (const animation of document.getAnimations()) {
    if (animation instanceof CSSAnimation && animation.animationName === 'fade-up') animation.currentTime = 0;
  }
}

/**
 * One-time splash shown while the very first page of a visit loads: the
 * spinner and a progress bar hold, then fade to reveal the real page
 * underneath. Mounted once in the root layout, so it never reappears on
 * client-side navigations between pages, only on a fresh load of the site.
 *
 * The hold and the fade are plain CSS (.splash-self-dismiss), timed from the
 * first paint, so the splash never waits for the page's JavaScript: on a slow
 * phone it still lifts after HOLD_MS + FADE_MS. This script only adds the
 * percentage label, in step with the bar, and removes the overlay afterwards.
 *
 * The "Loading prices" label is not in the server HTML: that text would
 * otherwise be the first thing a crawler reads on every page.
 */
export function LoadingScreen() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  /** Null until mounted, so the server HTML carries no loading label. */
  const [percent, setPercent] = useState<number | null>(null);

  useEffect(() => {
    const mountedAt = performance.now();
    const dismiss = cssAnimation(rootRef.current, 'splash-self-dismiss');
    /** Time since the splash was first painted; falls back to time since mount where it can't be read. */
    const elapsed = () =>
      dismiss && typeof dismiss.currentTime === 'number' ? dismiss.currentTime : performance.now() - mountedAt;

    let frame = 0;
    const tick = () => {
      const progress = Math.min(1, elapsed() / HOLD_MS);
      setPercent(Math.round(easeInOutCubic(progress) * 100));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    // Only while the splash is still fully covering the page; once the fade
    // has begun, rewinding would make visible content blink out.
    const replay = dismiss && elapsed() < HOLD_MS ? setTimeout(replayEntranceAnimations, HOLD_MS - elapsed()) : undefined;

    let cancelled = false;
    let unmount: ReturnType<typeof setTimeout> | undefined;
    if (dismiss) {
      dismiss.finished.then(
        () => {
          if (!cancelled) setVisible(false);
        },
        () => {},
      );
    } else {
      unmount = setTimeout(() => setVisible(false), Math.max(0, HOLD_MS + FADE_MS - elapsed()));
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      clearTimeout(replay);
      clearTimeout(unmount);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="splash-self-dismiss fixed inset-0 z-50 flex flex-col items-center justify-center bg-surface"
      style={{ '--splash-hold': `${HOLD_MS}ms`, '--splash-fade': `${FADE_MS}ms` } as React.CSSProperties}
    >
      {/* A spinner rather than the wordmark: the splash is up for a few hundred
          milliseconds, which is long enough to show motion but far too short to
          read a name, and a mark that large flashing in and out reads as a
          layout glitch. */}
      <svg
        className="splash-spinner h-14 w-14"
        viewBox="0 0 56 56"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="28" cy="28" r="24" stroke="rgb(var(--line))" strokeWidth="4" />
        <circle
          className="splash-spinner__arc"
          cx="28"
          cy="28"
          r="24"
          stroke="rgb(var(--brand))"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>

      {/* No entrance animation here: the splash is gone before one would finish. */}
      <div className="mt-8 w-56 sm:w-72">
        <div className="relative h-1 w-full overflow-hidden rounded-pill bg-line">
          <div
            className="loading-bar-fill absolute inset-0 overflow-hidden rounded-pill bg-accent"
            style={{ '--loading-duration': `${HOLD_MS}ms` } as React.CSSProperties}
          />
        </div>
        <div className="mt-3 flex h-4 items-center justify-between font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-faint">
          {percent !== null ? (
            <>
              <span>Loading prices</span>
              <span className="tabular-nums text-content">{percent}%</span>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
