import { site } from '@/config/site';

export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * Built-in FAQs, shown until someone saves a set for that page in /admin/seo.
 *
 * Keyed by the same page paths the SEO dashboard uses. Supplier pages are the
 * exception: there are dozens of them and each needs its own vendor's details,
 * so they're generated per vendor by `defaultSupplierFaqs()` instead.
 *
 * Research-use-only content: nothing here describes a protocol, a dose, or an
 * outcome in a person or animal.
 */
export const DEFAULT_PAGE_FAQS: Readonly<Record<string, readonly FaqItem[]>> = {
  '/supplier-listing': [
    {
      question: 'What does the $50 actually get me?',
      answer: `A brand page carrying your company details, products, certificates and a followable link to your store, plus your products inside the cost-per-mg comparison itself, a FEATURED badge, somewhere to publish your COAs, and email support. It renews monthly and you can stop whenever you like.`,
    },
    {
      question: 'What do you need from me to get started?',
      answer: `Your brand name, a contact email, your website, your affiliate sign-up link, your COA page, and the commission and customer discount you offer. That is the whole form. After payment we join your affiliate program, set up the tracking links and build the listing.`,
    },
    {
      question: 'How long until my listing is live?',
      answer: `Within one business day of us confirming the payment. We check the funds arrived, that your links resolve and that your COAs load, then publish. If something does not check out we email you before publishing rather than after.`,
    },
    {
      question: 'How do I pay, and is a card an option?',
      answer: `Bitcoin or PayPal. The payment step shows you the exact address to send to, and you upload a screenshot of the completed payment. We take no card details and store none. Put your brand name in the payment note so we can match it to your application.`,
    },
    {
      question: 'Does paying move me up the rankings?',
      answer: `No, and this is the part worth reading twice. Your products are compared on cost per milligram exactly as you publish them, and where that puts you is wherever the arithmetic puts you. We will not move you up, soften a comparison or leave out a figure that favours a competitor. That rule is why readers trust the links they click here, which makes it worth more to you than a favour would be.`,
    },
    {
      question: 'Do you guarantee traffic, sales or a ranking?',
      answer: `No. We promise no revenue, no traffic volume, no search ranking, no click count and no sales. Your $50 covers the listing described on this page and nothing beyond it. Anyone quoting you those figures is guessing.`,
    },
    {
      question: 'Can I update my prices or cancel later?',
      answer: `Yes to both. Email us and we will update your listing details, and we re-read published prices as they change. The listing renews monthly, so stopping is a matter of telling us not to renew. There is no contract to exit.`,
    },
    {
      question: 'Why are free listings closed?',
      answer: `Checking a supplier, reading its prices and keeping the page current is ongoing work, and doing it for free at scale meant doing it badly. Paid listings are open now and the $50 covers that work. Suppliers we index without a paid listing are still compared honestly.`,
    },
  ],
  '/': [
    {
      question: `What is ${site.name}?`,
      answer: `${site.name} is a research peptide price comparison site. It brings supplier listings, prices, cost-per-milligram figures, published certificates of analysis, coupon codes and a set of research calculators together, so comparing suppliers does not mean opening a dozen catalogues side by side.`,
    },
    {
      question: `Where can I compare peptide prices?`,
      answer: `Choose a compound on ${site.name} and open its comparison page. It lists the suppliers that stock it with their vial sizes, listed prices and cost per milligram, so listings of different sizes line up on one scale.`,
    },
    {
      question: `How do I compare peptide prices from different suppliers?`,
      answer: `Start with the same compound and the same amount. Divide each listed price by the total milligrams in the product to get the price per mg, then read the supporting product information and any published laboratory report. Confirm the current price with the supplier before ordering, because a listing can change after it was last observed.`,
    },
    {
      question: `What is a peptide COA?`,
      answer: `A certificate of analysis reports laboratory findings for a tested material. It may cover the compound, the test methods, a purity result, identity and batch details. What it contains varies by report, and a COA on its own does not establish that a product is of good quality or safe.`,
    },
    {
      question: `Does ${site.name} sell peptides?`,
      answer: `No. ${site.name} is a research and comparison resource. Its listings link out to supplier websites, where the product information and any transaction belong to the supplier.`,
    },
    {
      question: `Can I find peptide coupon codes on ${site.name}?`,
      answer: `Yes. The coupon directory collects the offers suppliers currently publish. Codes and their terms change without notice, so check the code still applies and read the final price at the supplier before relying on a discount.`,
    },
    {
      question: `Is the lowest peptide price always the best value?`,
      answer: `Not necessarily. Price per milligram compares cost, and nothing else. It says nothing about purity, identity or quality. Weigh the quantity listed, the testing documentation available and the supplier information separately from the figure.`,
    },
    {
      question: `Are the listed research peptides approved for human use?`,
      answer: `No. A supplier listing does not establish regulatory approval, and a published certificate of analysis does not establish that a product is safe or appropriate for human use. Everything listed here is for laboratory research only, not for human or animal consumption.`,
    },
  ],

  '/supplier': [
    {
      question: 'How are suppliers chosen for this directory?',
      answer: `Most suppliers here have no relationship with us at all. We list them because they publish prices we can compare. A supplier does not have to pay, partner or ask to be included, and being listed is not an endorsement.`,
    },
    {
      question: 'What should I compare between suppliers?',
      answer: `Cost per milligram rather than headline price, since pack sizes differ; whether a certificate of analysis is published for the exact product and batch; shipping origin and speed; accepted payment methods; and whether any discount code applies. Each supplier card surfaces these so they can be scanned side by side.`,
    },
    {
      question: 'What do the star ratings represent?',
      answer: `A rating is the supplier's aggregate score from public review sources, shown only where we hold one. Suppliers without a score simply do not display one rather than defaulting to zero, so an absent rating means "not yet recorded", not "rated poorly".`,
    },
    {
      question: 'How often is supplier information updated?',
      answer: `Listings are refreshed as supplier catalogues change, and every price carries its own "seen" timestamp. If you spot something out of date or wrong, tell us through the contact page and we will recheck it.`,
    },
    {
      question: 'Can I filter suppliers by what matters to me?',
      answer: `Yes. Use the search field to find a supplier by name, and the directory cards to compare product counts, shipping terms, payment options and active discount codes. Opening a supplier's page shows their full catalogue with per-listing pricing.`,
    },
  ],

  '/coupon': [
    {
      question: 'How do I use a coupon code from this page?',
      answer: `Tap the code to copy it, then paste it into the discount or promo field at checkout on the supplier's own site. Codes are applied by the supplier, not by ${site.name}, so the discount appears in their checkout rather than here.`,
    },
    {
      question: 'Are the prices on the site already discounted?',
      answer: `Where a supplier runs a sitewide code, product prices across the site are shown with that discount applied, and the code is displayed alongside so you know which one earns that price. You still have to enter the code at checkout for it to take effect.`,
    },
    {
      question: 'Why is a code not working?',
      answer: `Codes expire, get withdrawn, or carry conditions the supplier sets, such as first-time customers only, minimum order values or exclusions on certain products. We track codes as suppliers publish them, but the supplier controls whether a code is live. Let us know and we will recheck it.`,
    },
    {
      question: 'Do you get paid when I use a code?',
      answer: `Sometimes. Some codes are tied to affiliate links, meaning we may earn a commission if you buy through them, at no extra cost to you. It does not change the price you pay or which codes we list.`,
    },
    {
      question: 'How are the coupons ordered?',
      answer: `By default the largest discount leads. Because many suppliers run the same headline percentage, you can also sort by catalogue size or alphabetically to find a code from a supplier that actually stocks what you are comparing.`,
    },
  ],

  '/coas': [
    {
      question: 'What is a certificate of analysis?',
      answer: `A COA is a laboratory document describing what a specific batch of material was found to contain, typically covering identity and purity, and sometimes heavy metals, endotoxins or sterility. It should name the product, the batch or lot, the analytical method used and the laboratory that ran it.`,
    },
    {
      question: `Does ${site.name} run these tests?`,
      answer: `No. Every certificate listed here was produced by or for the supplier. We link to the supplier's own document rather than rehosting it, so you always read the original. We do not operate a laboratory and do not commission testing.`,
    },
    {
      question: 'What makes a COA trustworthy?',
      answer: `Independent third-party testing rather than in-house QA; a lot number matching the vial; a named method such as HPLC-UV or LC-MS with real parameters; an actual chromatogram or spectrum rather than only a summary figure; and a recent date with an identifiable analyst or lab.`,
    },
    {
      question: 'Why do some listings have no report?',
      answer: `Because the supplier has not published one we can open, or the link they published does not resolve to a certificate. We show "Report Pending" rather than implying a document exists. An absent COA is information worth weighing.`,
    },
    {
      question: 'Does a COA guarantee what is in the vial I receive?',
      answer: `No. A certificate describes one batch at one point in time and cannot speak for a vial from a later production run. Documents can also be reused across batches or edited. Treat a COA as one input among several rather than proof.`,
    },
  ],

  '/tools': [
    {
      question: 'What do these tools actually do?',
      answer: `They do the arithmetic a product listing leaves out. One converts a vial price into cost per milligram so two listings can be compared. One turns vial size, water volume and a target amount into the exact units to draw on a syringe. One works out micrograms per spray for an intranasal preparation. The last walks through what a certificate of analysis should contain. All five are free and need no account.`,
    },
    {
      question: 'Why compare on cost per milligram instead of the price on the page?',
      answer: `Because headline price answers the wrong question. A $60 vial and a $90 vial tell you nothing until you know one holds 5 mg and the other 15 mg, at which point the dearer vial is less than half the price of the cheaper one. Cost per milligram puts every listing on one scale regardless of vial size or pack count, and it is the only figure that makes "cheapest" mean anything.`,
    },
    {
      question: 'Does anything I type get sent or stored?',
      answer: `No. Every calculation runs in your browser. Nothing you type is transmitted to us, logged or stored, no account is required, and closing the tab is all it takes to clear what you entered.`,
    },
    {
      question: 'Are these tools medical or dosing advice?',
      answer: `No. They are arithmetic utilities for laboratory and research contexts only. They compute a figure from the numbers you enter; they do not recommend one. Nothing here is medical advice, a dosing recommendation or an endorsement of any compound, and nothing listed on this site is intended for human or animal consumption.`,
    },
  ],

  '/price-checker': [
    {
      question: 'How is the price checker different from the supplier directory?',
      answer: `The supplier directory shows each supplier's full profile, including shipping terms, payment methods, review ratings and coupon codes. The price checker focuses on per-compound pricing: it groups every listing for a single compound across all tracked suppliers so you can compare cost per milligram in one view.`,
    },
    {
      question: 'How often are prices updated?',
      answer: `Every listing carries the time its price was last observed. Prices are refreshed as supplier catalogues change, and the timestamp is the honest limit of what we can promise: the figure was correct when we recorded it, not necessarily at the moment you read it. Confirm the current price on the supplier's own page before ordering.`,
    },
    {
      question: 'What does the strikethrough price mean?',
      answer: `A strikethrough price is the supplier's original list price before a sitewide coupon code is applied. The lower figure next to it is the price after the discount. Both are shown so you can see exactly how much the code saves. You still need to enter the code at the supplier's checkout for the discount to take effect.`,
    },
  ],

  '/tools/price-per-mg': [
    {
      question: 'What do I enter for a multipack or a kit?',
      answer: `Enter the size of one vial, then the number of vials in the pack, and let the calculator multiply. A 10-vial kit of 5 mg vials is 50 mg in total, not 5 mg. Entering the pack price against a single vial's size is the most common way to end up with a figure ten times too high, and it is why a kit can look expensive when it is the cheapest option on the page.`,
    },
    {
      question: 'Why does my figure differ from the one on the listing?',
      answer: `Usually one of three reasons. You included shipping and the listing does not, since shipping changes with destination and order value. You used the list price where the listing is showing a code price, or the reverse, as the two are kept as separate figures. Or the listing was read at a different moment: every price on the site carries the time it was seen, and the supplier may have changed it since.`,
    },
    {
      question: 'How should I treat a blend or a multi-compound vial?',
      answer: `Add the components together: a 5 mg + 5 mg blend is 10 mg of total material. That keeps blends comparable with other blends, which is the useful comparison. Setting a blend against a single compound on cost per milligram alone rarely tells you much, because the milligrams are not of the same thing.`,
    },
    {
      question: 'When is cost per dose more useful than cost per mg?',
      answer: `Cost per mg answers which listing gives more material for the money. Cost per dose answers what a given quantity costs you from that vial, which is the figure that matters once you have fixed the amount you are working with. A larger vial can win on cost per mg and still be the wrong buy if most of it goes unused before it degrades.`,
    },
    {
      question: 'Does a discount code change the cost per mg?',
      answer: `Yes, and it is worth checking both figures. Enter the price after the code to see what you would actually pay, and the price before it to see what the listing is worth without one. Codes are often restricted to certain sizes or a minimum order, so a code can make a smaller vial the cheaper option per milligram, reversing the usual rule that bigger is better value.`,
    },
  ],

  '/tools/calculator': [
    {
      question: 'What do the three modes do?',
      answer: `They rearrange one equation. Find units takes the vial size, the water you added and the amount you want, and returns the units to draw. Find amount works backwards, turning a mark on the barrel into a figure in micrograms. Find BAC water solves for the water volume that puts your target on an easy mark to read. Use whichever one matches the figure you are missing.`,
    },
    {
      question: 'How much bacteriostatic water should I add?',
      answer: `There is no single correct volume, and this tool will not pick one for you. More water gives a weaker solution and more units per amount, which makes a small quantity easier to read off the barrel. Less water gives a stronger solution and a vial that lasts longer in storage. A 10 mg vial in 2 mL is 5 mg/mL, so one unit on a U-100 syringe holds 50 mcg. Pick the volume that puts your figure on a mark you can read without squinting.`,
    },
    {
      question: 'What exactly is a "unit" on the syringe?',
      answer: `A graduation on an insulin-style barrel, where 100 units is 1 mL, so one unit is 0.01 mL. It measures volume, never quantity: how much peptide sits in a unit depends entirely on how much water you added. The 1 mL, 0.5 mL and 0.3 mL barrels use the same scale, so a 0.3 mL syringe simply holds 30 units with the marks spaced further apart, which is why it is easier to read for small volumes.`,
    },
    {
      question: 'Is any of this dosing advice?',
      answer: `No. It is a unit converter. It computes what a volume contains at a concentration you specify, and recommends nothing. Everything here is for research and laboratory use only, nothing listed on this site is intended for human or animal consumption, and the vial size you type is an assumption the arithmetic cannot verify. Check it against the batch certificate of analysis for the product in hand.`,
    },
  ],

  '/tools/intranasal': [
    {
      question: 'How do I work out the amount in one actuation?',
      answer: `Divide the peptide in the vial by the bacteriostatic water added to get the concentration, then divide that by the actuations your pump delivers per millilitre. A 10 mg vial in 10 mL is 1,000 mcg/mL, so a 0.1 mL pump (10 actuations per mL) carries 100 mcg a press and a 0.05 mL pump (20 per mL) carries 50 mcg. Use the volume printed on your own pump rather than a typical figure.`,
    },
    {
      question: 'How many actuations does a bottle actually give?',
      answer: `On paper it is the bottle volume times the actuations per millilitre, so 10 mL at 10 per mL is 100. The calculator rounds down, because a part-filled last press is not a full one. In practice you get fewer still: priming the pump costs several, and a residual volume always stays below the dip tube where it cannot be drawn up.`,
    },
    {
      question: 'How is the cost of one actuation worked out?',
      answer: `The vial price is divided by the actuations in one bottle, so a $40 vial over 100 actuations is $0.40 each. It assumes one vial fills one bottle, which means the bottle volume you enter should be the water you actually added. A low cost per actuation can also just mean a weak solution, so compare the concentration alongside it.`,
    },
    {
      question: 'Is this calculator dosing advice?',
      answer: `No. It converts between amount, volume, concentration and price, and nothing more. It does not recommend amounts, schedules or routes, and everything listed on VerifiedPepList is for laboratory research only, not for human or animal consumption.`,
    },
  ],
};

/**
 * FAQs for one guide's page. Generated rather than stored per guide, same as
 * suppliers below, so a newly added guide has sensible questions immediately;
 * saving a set in /admin/seo replaces these for that guide.
 */
export function defaultGuideFaqs(guide: {
  title: string;
  category: string;
  relatedTool?: { label: string; href: string };
}): FaqItem[] {
  const { title, category, relatedTool } = guide;

  return [
    {
      question: `Is "${title}" medical, legal or dosing advice?`,
      answer: `No. This guide is general research information only, not medical, legal or laboratory-protocol advice, and nothing listed on this site is intended for human or animal consumption. See the full disclaimer for the terms this site operates under.`,
    },
    {
      question: 'Who is this guide written for?',
      answer: `Anyone comparing research-compound listings who wants the background on a ${category.toLowerCase()} topic before acting on it. It explains the concept in general terms rather than recommending a specific product, protocol or supplier.`,
    },
    {
      question: 'How current is the information in this guide?',
      answer: `Guides are reviewed periodically, but supplier practices, pricing and lab-reporting norms change faster than any article can track in real time. Treat this as background context and confirm specifics, such as a current price or a published certificate of analysis, directly against the live listing.`,
    },
    relatedTool
      ? {
          question: 'Is there a calculator that goes with this guide?',
          answer: `Yes. The ${relatedTool.label} tool linked above applies the arithmetic or checklist this guide describes, so you can work through your own numbers rather than only reading about the concept.`,
        }
      : {
          question: 'Where can I see this applied to real listings?',
          answer: `The suppliers directory and lab reports page show these concepts applied to actual supplier listings and certificates, rather than in the abstract.`,
        },
    {
      question: "I have a question this guide doesn't answer. What now?",
      answer: 'Reach out through the contact page. Guides get expanded and corrected based on exactly that kind of feedback.',
    },
  ];
}

/**
 * FAQs for one supplier's page. Generated rather than stored per vendor, so a
 * newly added supplier has sensible questions immediately; saving a set in
 * /admin/seo replaces these for that vendor.
 */
export function defaultSupplierFaqs(supplier: {
  name: string;
  country: string | null;
  shippingSpeed: string | null;
  paymentMethods: readonly string[];
  coupon: { code: string; percentOff: number } | null;
}): FaqItem[] {
  const { name } = supplier;

  return [
    {
      question: `Does ${site.name} sell ${name}'s products?`,
      answer: `No. ${site.name} is a comparison tool. We list ${name}'s publicly published prices so they can be compared with other suppliers, but every order is placed on ${name}'s own site, under their terms. Questions about orders, payment, shipping or product quality go to ${name} directly.`,
    },
    {
      question: `Does ${name} publish certificates of analysis?`,
      answer: `Where ${name} publishes a COA we can open, it is linked from the relevant listing and included in our lab reports directory. Listings without a linked document show no COA rather than implying one exists. A certificate describes a single batch, so check that the lot matches what you receive.`,
    },
    {
      question: supplier.shippingSpeed
        ? `How long does ${name} take to ship?`
        : `What are ${name}'s shipping terms?`,
      answer: supplier.shippingSpeed
        ? `${name} states: ${supplier.shippingSpeed}. Shipping terms are set and fulfilled by the supplier, not by ${site.name}, and can change without notice, so confirm current terms at their checkout${supplier.country ? `. Orders ship from ${supplier.country}` : ''}.`
        : `${name} has not published shipping terms we can quote here. Shipping is arranged entirely by the supplier, so check their own shipping page or checkout for current costs and delivery times${supplier.country ? `. The supplier operates from ${supplier.country}` : ''}.`,
    },
    {
      question: `What payment methods does ${name} accept?`,
      answer:
        supplier.paymentMethods.length > 0
          ? `${name} lists: ${supplier.paymentMethods.join(', ')}. Payment is handled entirely on the supplier's own site; ${site.name} never processes payments or handles payment details.`
          : `${name} has not published a payment-method list we can quote here. Payment options appear at their checkout and are handled entirely by the supplier; ${site.name} never processes payments or handles payment details.`,
    },
    {
      question: supplier.coupon
        ? `Is there a discount code for ${name}?`
        : `How current are the ${name} prices shown here?`,
      answer: supplier.coupon
        ? `Yes. The code ${supplier.coupon.code} is listed for ${supplier.coupon.percentOff}% off, and prices shown on this site already reflect it. You still need to enter the code at ${name}'s checkout for the discount to apply. Codes are set by the supplier and can expire or carry conditions.`
        : `Each listing carries the time its price was last observed. That is the honest limit of what we can promise: the figure was correct when recorded, not necessarily right now. Confirm the current price on ${name}'s own product page before buying.`,
    },
  ];
}

/**
 * FAQs for a vendor's coupon page. Only called for vendors that have a code, so
 * the answers can name it. Nothing here claims a condition we haven't confirmed:
 * where we hold no rule we say the vendor sets it.
 */
export function defaultCouponFaqs(supplier: {
  name: string;
  coupon: { code: string; percentOff: number };
}): FaqItem[] {
  const { name, coupon } = supplier;

  return [
    {
      question: `What is the ${name} coupon code?`,
      answer: `The code ${site.name} lists for ${name} is ${coupon.code}, for ${coupon.percentOff}% off eligible orders. Codes are set by the supplier, so confirm the discount in ${name}'s cart before you pay.`,
    },
    {
      question: `How do I use the ${name} promo code?`,
      answer: `Open ${name}'s store, add products to your cart, then paste ${coupon.code} into the promo, discount or coupon field at checkout. Check that the order summary shows the saving before you complete the purchase.`,
    },
    {
      question: `Why isn't my ${name} code working?`,
      answer: `Suppliers can change, limit or withdraw a code at any time. It may carry conditions such as a minimum order, first-time-customer status or excluded products, and some codes can't be combined with other offers. Check the exact wording at ${name}'s checkout, and let us know if ${coupon.code} stops working so we can recheck it.`,
    },
    {
      question: `Are the ${name} prices on ${site.name} already discounted?`,
      answer: `Where a listing has no sale price of its own, the prices ${site.name} shows for ${name} already reflect the ${coupon.percentOff}% code, with the original price alongside. You still have to enter ${coupon.code} at ${name}'s checkout for the discount to apply.`,
    },
    // Four coupon-only questions; the affiliate disclosure is stated on the
    // coupon page itself, next to the code, rather than tucked into an FAQ.
  ];
}

/**
 * FAQs for a vendor's reviews page. Built from the vendor's own record so each
 * answer names what we actually hold (the rating, its source, the lab count)
 * and says so plainly where we hold nothing.
 */
export function defaultReviewFaqs(supplier: {
  name: string;
  reviewRating: number | null;
  reviewCountText: string | null;
  sourceLabel: string;
}): FaqItem[] {
  const { name } = supplier;

  return [
    {
      question: `What is ${name}'s overall rating?`,
      answer:
        supplier.reviewRating !== null
          ? `${name} is rated ${supplier.reviewRating.toFixed(1)} out of 5${supplier.reviewCountText ? ` from ${supplier.reviewCountText} reviews` : ''} on ${supplier.sourceLabel}. Ratings change as new reviews arrive, so open the source for the live figure.`
          : `We don't hold a rating for ${name} yet, so none is shown here rather than an estimate. If a public review page exists for ${name}, let us know and we will add it.`,
    },
    {
      question: `Where do the ${name} reviews come from?`,
      answer: `They are drawn from ${supplier.sourceLabel}, summarised and linked to their source. ${site.name} does not write, edit or verify reviews, and does not sell ${name}'s products.`,
    },
    {
      question: `Does a good rating mean ${name}'s products are lab-verified?`,
      answer: `No. A review rating describes customer experience, not product testing. Check ${name}'s lab reports and the certificates of analysis linked from its listings, and remember a certificate describes one batch.`,
    },
    {
      question: `Can I buy from ${name} through ${site.name}?`,
      answer: `No. ${site.name} is a comparison tool. Orders are placed on ${name}'s own site, under its terms, and some links to it are affiliate links, which never change the price you pay or the rating shown.`,
    },
  ];
}
