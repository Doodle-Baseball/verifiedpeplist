import { site } from '@/config/site';
import type { SeoDefaults } from '@/lib/seo-defaults';

export type StaticSeoGroup = 'Main pages' | 'Tools' | 'Verification' | 'Company' | 'Legal';

export interface StaticSeoPage extends SeoDefaults {
  name: string;
  group: StaticSeoGroup;
}

/**
 * Every fixed (non-database) page on the public site and its default SEO.
 * Each of these pages builds its own metadata and H1 from its entry here, and
 * /admin/seo lists the same entries, so a new static page is added in one
 * place and shows up in the dashboard automatically.
 */
export const STATIC_SEO_PAGES = [
  {
    path: '/',
    name: 'Home',
    group: 'Main pages',
    title: `${site.name} | Compare Peptide Prices by Cost per mg`,
    description: site.description,
    h1: 'Compare Peptide Prices Across Research Suppliers',
  },
  {
    path: '/supplier',
    name: 'Suppliers directory',
    group: 'Main pages',
    title: `Peptide Suppliers Directory | Verified & Compared | ${site.titleBrand}`,
    description:
      'Browse verified peptide suppliers and compare trust ratings, lab grades, shipping, payment methods and discount codes.',
    h1: 'Peptide Suppliers Directory',
  },
  {
    path: '/coas',
    name: 'Lab reports',
    group: 'Main pages',
    title: `COA Lab Reports | Verified Peptide Test Results | ${site.titleBrand}`,
    description:
      'Independent third-party lab test results for peptides sold by verified suppliers: browse certificates of analysis by substance or supplier.',
    h1: 'COA Test Reports Scored',
  },
  {
    path: '/guide',
    name: 'Research guides',
    group: 'Main pages',
    title: `Research Guides | ${site.titleBrand}`,
    description: `Plain-language guides on reading a COA, cost per mg, storage, reconstitution and choosing a supplier, the background every ${site.name} tool builds on.`,
    h1: 'Guides for the modern researcher.',
  },
  {
    path: '/watchlist',
    name: 'Watchlist',
    group: 'Main pages',
    title: `Watchlist | Your Saved Suppliers & Compounds | ${site.titleBrand}`,
    description: 'Suppliers and compounds you have saved for quick access, stored privately on this device.',
    h1: 'Your Peptide Watchlist',
  },
  {
    path: '/tools',
    name: 'All tools',
    group: 'Tools',
    title: `Free Peptide Calculators & Research Tools | ${site.titleBrand}`,
    description:
      'Free tools for peptide research: compare prices, work out cost per mg, reconstitute a vial, set up a nasal spray and read a certificate of analysis.',
    h1: 'Peptide Pricing Tools.',
  },
  {
    path: '/tools/price-per-mg',
    name: 'Price per MG calculator',
    group: 'Tools',
    title: `Price per MG Calculator | Compare Peptide Vial Pricing | ${site.titleBrand}`,
    description:
      'Convert any peptide vial price into cost per milligram and cost per dose, then check it against real live supplier listings.',
    h1: 'Peptide Price per mg Calculator',
  },
  {
    path: '/tools/calculator',
    name: 'Reconstitution calculator',
    group: 'Tools',
    title: 'Peptide Reconstitution Calculator: BAC Water & Syringe Units',
    description:
      'Free peptide reconstitution calculator. Enter vial size, BAC water and target amount to get concentration and U-100 syringe units. Research use only.',
    h1: 'Reconstitution Calculator',
  },
  {
    path: '/tools/intranasal',
    name: 'Intranasal calculator',
    group: 'Tools',
    title: `Intranasal Calculator | Peptide Spray Dosing | ${site.titleBrand}`,
    description:
      'Calculate mcg per spray, sprays per bottle, and how many sprays deliver a target dose for intranasal peptide formulations.',
    h1: 'Intranasal Calculator',
  },
  {
    path: '/tools/coa-reader',
    name: 'COA reader',
    group: 'Tools',
    title: `COA Reader: How to Read a Peptide COA | ${site.titleBrand}`,
    description:
      'A field guide to reading a peptide certificate of analysis: what every field means, what the numbers mean, and the red flags that signal a fake.',
    h1: 'How to Read a Peptide COA',
  },
  {
    path: '/about',
    name: 'About us',
    group: 'Company',
    title: `About Us | ${site.titleBrand}`,
    description: `${site.name} is an independent peptide price-comparison platform. Here is what we do, what we don't, and how to reach us.`,
    h1: 'Compare before you buy.',
  },
  {
    path: '/contact',
    name: 'Contact us',
    group: 'Company',
    title: `Contact Us | ${site.titleBrand}`,
    description: `Send a question, correction or partnership enquiry to the ${site.name} team.`,
    h1: 'Contact Us',
  },
  {
    path: '/disclaimer',
    name: 'Legal disclaimers',
    group: 'Legal',
    title: `Legal Disclaimers | ${site.titleBrand}`,
    description: `Research-use-only notice, affiliate disclosure and terms governing use of ${site.name}.`,
    h1: 'Legal Disclaimers',
  },
  {
    path: '/privacy',
    name: 'Privacy policy',
    group: 'Legal',
    title: `Privacy Policy | ${site.titleBrand}`,
    description: `How ${site.name} handles the data you share with us: what we collect, what stays on your device, cookies, analytics and affiliate tracking, and how to reach us.`,
    h1: 'Privacy Policy',
  },
  {
    path: '/terms',
    name: 'Terms of service',
    group: 'Legal',
    title: `Terms of Service | ${site.titleBrand}`,
    description: `The terms governing use of ${site.name}: what the site provides, what it does not, acceptable use, third-party links and limits of liability.`,
    h1: 'Terms of Service',
  },
  {
    path: '/sales',
    name: 'Sales',
    group: 'Main pages',
    title: `Peptide Sales and Discounts | ${site.titleBrand}`,
    description: `Supplier sales and limited-time discounts tracked by ${site.name}, compared on cost per mg so a headline percentage off is checked against the real price.`,
    h1: 'Sales',
  },
  {
    path: '/coupon',
    name: 'Coupons',
    group: 'Main pages',
    title: `Peptide Coupon Codes | ${site.titleBrand}`,
    description: `Every active supplier discount code ${site.name} tracks, with the supplier it belongs to, its rating and a one-tap copy.`,
    h1: 'Supplier coupon codes.',
  },
  {
    path: '/supplier-listing',
    name: 'Supplier Listing',
    group: 'Company',
    title: `List Your Peptide Brand | ${site.titleBrand}`,
    description: `Get your peptide brand into the ${site.name} price comparison for $50 a month: a dedicated brand page, your COAs, a backlink, and prices ranked per mg.`,
    h1: `List your brand on ${site.name}.`,
  },
] as const satisfies readonly StaticSeoPage[];

export type StaticSeoPath = (typeof STATIC_SEO_PAGES)[number]['path'];

export function staticSeoPage(path: StaticSeoPath): StaticSeoPage {
  const page = STATIC_SEO_PAGES.find((candidate) => candidate.path === path);
  if (!page) throw new Error(`No SEO registry entry for static page "${path}".`);
  return page;
}
