/**
 * One set of section treatments for the homepage's explanatory blocks, so the
 * eight of them read as one page rather than eight separately styled panels.
 * Kept as constants rather than a wrapper component because each section needs
 * a different internal layout.
 */
export const HOME_PANEL_CLASS = 'rounded-panel border border-line bg-surface-raised p-6 shadow-card sm:p-8';

export const HOME_EYEBROW_CLASS =
  'inline-flex items-center gap-2 rounded-pill border-2 border-coupon bg-gradient-to-b from-accent to-accent-strong px-3.5 py-1.5 font-mono text-micro font-black uppercase tracking-wider text-white shadow-card';

export const HOME_HEADING_CLASS = 'mt-4 text-2xl font-black leading-tight tracking-tight text-content sm:text-3xl';

export const HOME_TEXT_CLASS = 'text-sm leading-7 text-muted';

export const HOME_LINK_CLASS = 'font-bold text-brand hover:underline';

/** Hover changes colour only: a transform would move the button out from under a stationary pointer. */
export const HOME_CTA_CLASS =
  'inline-flex items-center gap-2 rounded-pill bg-brand px-6 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-card transition-colors hover:bg-brand-strong';

/** A labelled point inside a section: used for the supplier and COA checklists. */
export const HOME_CARD_CLASS = 'rounded-card border border-line bg-surface p-4 sm:p-5';

export const HOME_CARD_TITLE_CLASS = 'font-mono text-micro font-black uppercase tracking-wider text-accent-strong';

export const HOME_CARD_TEXT_CLASS = 'mt-2 text-sm leading-relaxed text-muted';
