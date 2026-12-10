import type { Metadata } from 'next';
import { Archivo, JetBrains_Mono } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import { site } from '@/config/site';
import { LoadingScreen } from '@/components/layout/loading-screen';
import { NavigationProgress } from '@/components/layout/navigation-progress';

/**
 * Self-hosted at build time rather than fetched from fonts.googleapis.com: a
 * cross-origin stylesheet in <head> blocks first paint on two extra DNS +
 * TLS handshakes before a single glyph is requested. next/font emits the
 * @font-face rules inline and serves the files from our own origin.
 */
/**
 * One grotesque for the whole site: weight, not family, separates the heavy
 * uppercase headings from body copy. 400 carries body text, 800 the display
 * type. No `weight` list: Archivo is a variable font, so one file covers every
 * weight from 100 to 900, where listing six weights made the browser download
 * (and preload) six separate files before the text could render.
 */
const archivo = Archivo({
  subsets: ['latin'],
  variable: '--font-archivo',
  display: 'swap',
});

/**
 * Data type: prices, scores, codes, metadata and the uppercase labels in the
 * header and the eyebrows. Monospace on purpose, because a column of prices
 * only lines up when every digit is the same width.
 *
 * JetBrains Mono over IBM Plex Mono: a taller x-height and more open counters,
 * which is what small uppercase labels at 11px need, and a variable font, so
 * one file covers every weight instead of four separate downloads.
 */
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: { default: `${site.titleBrand} | Compare Peptide Prices by Cost per mg`, template: `%s | ${site.titleBrand}` },
  description: site.description,
  metadataBase: new URL(`https://${site.domain}`),
  // Name only: a `url` here makes Next emit <link rel="author" href="…"> as well.
  authors: [{ name: site.publisher }],
  creator: site.publisher,
  publisher: site.publisher,
  // No `icons` block on purpose. Pointing at /favicon.png emitted a plain,
  // unhashed URL, and next.config caches that path for 30 days, so a new
  // favicon could never reach anyone who had already loaded the old one.
  // src/app/icon.png and apple-icon.png are picked up by Next's file
  // convention instead, which appends a content hash and cache-busts itself.
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" className={`${archivo.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col" suppressHydrationWarning>
        {/* Bitdefender's browser extension stamps `bis_skin_checked` onto every div before React hydrates,
            so React reports a mismatch for each one. Stripping the attribute as it appears keeps the
            page's HTML matching what the server sent. */}
        <Script id="strip-bitdefender-attribute" strategy="beforeInteractive">
          {`(function(){var a='bis_skin_checked';function s(n){if(n.removeAttribute)n.removeAttribute(a);}
new MutationObserver(function(m){for(var i=0;i<m.length;i++)s(m[i].target);}).observe(document.documentElement,{attributes:true,attributeFilter:[a],subtree:true});
document.addEventListener('DOMContentLoaded',function(){document.querySelectorAll('['+a+']').forEach(s);});})();`}
        </Script>
        <NavigationProgress />
        <LoadingScreen />
        {children}
      </body>
    </html>
  );
}
