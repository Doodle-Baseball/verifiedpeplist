import type { ReactNode } from 'react';
import type { Metadata } from 'next';

/**
 * Keeps every /admin route out of search, including the ones that cannot say so
 * themselves: /admin/login is a client component, so it can't export metadata,
 * and the two retired /admin/reviews pages only call permanentRedirect(). Until
 * this layout existed those three relied on the site-wide X-Robots-Tag header,
 * which is why removing that header had to wait for a directive of their own.
 *
 * The dashboard pages that already set `robots` keep doing so; a page's own
 * metadata overrides what it inherits, and both say the same thing.
 */
export const metadata: Metadata = { robots: { index: false, follow: false } };

/** Layout only to carry the metadata above; the dashboard chrome lives in (dashboard)/layout.tsx. */
export default function AdminLayout({ children }: { children: ReactNode }) {
  return children;
}
