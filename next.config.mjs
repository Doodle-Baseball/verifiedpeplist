/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Hides the dev-only floating route-info overlay ("Static route" badge etc.),
  // build tooling chrome, not part of the site itself. On Next 15.1 this is an
  // object; the bare `false` this used to be was rejected as invalid config and
  // silently ignored.
  devIndicators: { appIsrStatus: false, buildActivity: false },
  // Header Next adds to every response; nothing reads it.
  poweredByHeader: false,
  images: {
    // Supplier logos are fetched from vendor domains. Add each host explicitly.
    remotePatterns: [{ protocol: 'https', hostname: '**' }],
    // Optimised images are re-checked after 60s by default; these files change rarely, so keep them for 30 days.
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async redirects() {
    // 301 rather than `permanent: true` (a 308): search engines treat the two
    // alike, but SEO audit tools expect a 301 for a page that moved for good.
    return [
      // The plural section roots (/suppliers, /products, /coupons, /reviews, /guides) redirect to the singular
      // ones in src/middleware.ts, which also resolves a renamed slug in the same single hop.
      // The payment thanks page lives at /thanks; /tanks is a likely typo for it.
      { source: '/vendor-listing/thanks', destination: '/thanks', statusCode: 301 },
      { source: '/tanks', destination: '/thanks', statusCode: 301 },
      // The supplier listing page used to live at /partners and at /vendor-listing.
      { source: '/partners', destination: '/supplier-listing', statusCode: 301 },
      { source: '/vendor-listing', destination: '/supplier-listing', statusCode: 301 },
      // Dedicated coupon pages were removed; coupon addresses forward to the supplier page,
      // which carries the same code and offer details.
      { source: '/:slug-coupon-code', destination: '/supplier/:slug', statusCode: 301 },
      // Vendor reviews pages were folded into the supplier profile (see src/middleware.ts); the old root address goes straight there.
      { source: '/:slug-reviews', destination: '/supplier/:slug', statusCode: 301 },
      // The COA directory lived at /lab-reports until November 2026.
      { source: '/lab-reports', destination: '/coas', statusCode: 301 },
      // The "What is VerifiedPepList?" guide was removed; its ground is covered
      // by the About page, so inbound links land there instead of on a 404.
      { source: '/guide/what-is-peplookup', destination: '/about', statusCode: 301 },
      // The Price Checker page was removed; the home page is the site's compound
      // index, so inbound links and bookmarks land there instead of on a 404.
      { source: '/price-checker', destination: '/', statusCode: 301 },
      // Retired supplier and coupon pages, sent to their section listings.
      { source: '/supplier/crystal-peptides', destination: '/supplier', statusCode: 301 },
      { source: '/supplier/refined-bio-labs', destination: '/supplier', statusCode: 301 },
      { source: '/supplier/main-peptides', destination: '/supplier', statusCode: 301 },
      // Old duplicate address of Pure Amino's profile.
      { source: '/supplier/pure-amino-2', destination: '/supplier/pure-amino', statusCode: 301 },
      { source: '/coupon/zestyrat-coupon-code', destination: '/coupon', statusCode: 301 },
      // Every remaining /coupon/<vendor>-coupon-code page forwards to the supplier profile.
      { source: '/coupon/:slug-coupon-code', destination: '/supplier/:slug', statusCode: 301 },
      // The reviews index, verified-labs page and Chrome extension pages were
      // removed. Each forwards to the section that now covers its ground, so
      // bookmarks and inbound links land somewhere useful rather than on a 404.
      // Ratings live on the supplier profiles, COAs on the COA directory.
      { source: '/review', destination: '/supplier', statusCode: 301 },
      { source: '/labs', destination: '/coas', statusCode: 301 },
      // :path* also covers /extension/privacy, /extension/welcome and
      // /extension/uninstalled, the two of which Chrome used to open.
      { source: '/extension', destination: '/', statusCode: 301 },
      { source: '/extension/:path*', destination: '/', statusCode: 301 },
    ];
  },
  async headers() {
    // These pages read their filters from the query string, so Next renders them
    // per request and marks the response `no-store`. They hold no per-visitor
    // data, so letting the CDN reuse a render for a few minutes means repeat
    // visits and crawlers don't each run the server. Each distinct query string
    // is cached on its own, so every filter, sort and tab still renders correctly.
    // Next overwrites Cache-Control on these dynamic pages with `no-store`, so on
    // its own the first header never reaches the CDN and every visit ran the
    // server. Vercel's CDN reads Vercel-CDN-Cache-Control instead, which Next
    // leaves alone and Vercel strips before the response reaches the browser.
    const sharedPageCache = [
      { key: 'Cache-Control', value: 'public, s-maxage=300, stale-while-revalidate=600' },
      { key: 'Vercel-CDN-Cache-Control', value: 's-maxage=300, stale-while-revalidate=600' },
    ];
    // Files served straight from /public are revalidated on every request by default; these change rarely.
    const staticAssetCache = [{ key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=86400' }];
    return [
      // Everything except the home page, /sitemap.xml, /robots.txt, /coupon,
      // /supplier and the supplier profiles named in the lookahead is kept out of
      // search engines by this header, which overrides any per-page robots meta
      // tag. '.+' is one or more characters, so '/' never matches, and the
      // negative lookahead drops the exempt paths: each one is judged by its own
      // robots meta tag (its "Index" switch in /admin/seo), like any other page.
      // The end-of-path anchor in each alternative keeps the exemption to those
      // exact paths, so '/coupon/<vendor>-coupon-code', '/supplier-listing' and
      // every other '/supplier/<slug>' stay under the blanket. Dropping a name
      // from the lookahead puts that path back under it; '/:path*' puts every
      // route, including the home page, back under it.
      //
      // /sitemap.xml and /robots.txt are exempt because they are the two files a
      // search engine must fetch to discover everything else, and a noindex
      // directive on them buys nothing: neither is a page that could rank.
      // Search Console has been reported to answer "Couldn't fetch sitemap"
      // while the header was present, which is reason enough not to carry it on
      // them.
      {
        source:
          '/:path((?!coupon$|robots\\.txt$|sitemap\\.xml$|supplier$|supplier/alpha-peptides$|supplier/american-peptides$|supplier/biologix-labs$|supplier/disguised-alpha$|supplier/eon-peptides$|supplier/neurolabs-research$|supplier/nura-peptide$|supplier/pspeptides$|supplier/simms-research$|supplier/synthesis-peptides$|supplier/true-peptides$).+)',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
      { source: '/product/:slug', headers: sharedPageCache },
      { source: '/supplier', headers: sharedPageCache },
      { source: '/supplier/:slug', headers: sharedPageCache },
      { source: '/coas', headers: sharedPageCache },
      { source: '/coupon/:slug', headers: sharedPageCache },
      { source: '/compounds-images/:path*', headers: staticAssetCache },
      { source: '/favicon.png', headers: staticAssetCache },
    ];
  },
  experimental: {
    // The compound CSV import posts the whole file through a server action;
    // the 1 MB default is only a few hundred compounds with full content.
    serverActions: { bodySizeLimit: '5mb' },
  },
};

export default nextConfig;
