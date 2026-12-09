import type { SVGProps } from 'react';
import { cn } from '@/lib/cn';
import {
  AmexArt,
  ApplePayArt,
  BankArt,
  BitcoinArt,
  CardArt,
  CashAppArt,
  ChimeArt,
  DiscoverArt,
  EthereumArt,
  GooglePayArt,
  InteracArt,
  MastercardArt,
  PayPalArt,
  SecureArt,
  SplitPayArt,
  StablecoinArt,
  TransferArt,
  VenmoArt,
  VisaArt,
  WalletArt,
  ZelleArt,
} from '@/components/supplier-card/payment-method-art';

type Art = (props: SVGProps<SVGSVGElement>) => React.ReactElement;

/**
 * Suppliers write their payment methods as free text ("Amex", "Credit/Debit
 * Cards", "Link Money ACH", "USDC (Ethereum)"), so each one is matched on what
 * the wording points at. Order matters, and the named brands are tested before
 * the categories they belong to: "Cash App" must not fall to the card rule on
 * the word "card", "USDC (Ethereum)" is a stablecoin before it is Ethereum,
 * and "Link Money ACH" is a bank transfer before it is anything else.
 */
const CATEGORY_RULES: readonly { pattern: RegExp; art: Art }[] = [
  // Named brands.
  { pattern: /\busdc\b|\busdt\b|stablecoin|\bdai\b/i, art: StablecoinArt },
  { pattern: /bitcoin|\bbtc\b/i, art: BitcoinArt },
  { pattern: /ethereum|\beth\b/i, art: EthereumArt },
  { pattern: /apple ?pay/i, art: ApplePayArt },
  { pattern: /google ?pay|samsung ?pay/i, art: GooglePayArt },
  { pattern: /paypal/i, art: PayPalArt },
  { pattern: /zelle/i, art: ZelleArt },
  { pattern: /venmo/i, art: VenmoArt },
  { pattern: /cash ?app/i, art: CashAppArt },
  { pattern: /chime/i, art: ChimeArt },
  { pattern: /interac/i, art: InteracArt },
  { pattern: /klarna|afterpay|affirm|sezzle|buy now|instal?ments?/i, art: SplitPayArt },
  { pattern: /american express|\bamex\b/i, art: AmexArt },
  { pattern: /mastercard|master card/i, art: MastercardArt },
  { pattern: /discover/i, art: DiscoverArt },
  { pattern: /\bvisa\b/i, art: VisaArt },
  // Categories, for everything unbranded.
  { pattern: /crypto|litecoin|monero|coinbase|plisio|\bxmr\b|\bltc\b/i, art: BitcoinArt },
  { pattern: /contactless|tap to pay/i, art: ApplePayArt },
  { pattern: /wallet/i, art: WalletArt },
  { pattern: /wise|remitly|peer.?to.?peer|p2p|western union|moneygram/i, art: TransferArt },
  { pattern: /bank|\bach\b|wire|e-?check|echeck|direct debit|transfer|plaid|\blink\b|edebit|e-?debit/i, art: BankArt },
  { pattern: /\bjcb\b|diners|card|credit|debit|square|stripe/i, art: CardArt },
];

/** Nothing matched: a neutral mark, never a guessed brand. */
const FALLBACK_ART: Art = SecureArt;

export function paymentMethodGlyph(method: string): Art {
  for (const rule of CATEGORY_RULES) {
    if (rule.pattern.test(method)) return rule.art;
  }
  return FALLBACK_ART;
}

/**
 * The mark fills the tile edge to edge: each icon draws its own rounded body,
 * lit top band and gloss, so there is no container border or ring here. The
 * drop shadow is the only thing the wrapper contributes, and it is what sits
 * the icon on the page rather than printing it flat.
 */
export function PaymentMethodIcon({ method, className }: { method: string; className?: string }) {
  const Glyph = paymentMethodGlyph(method);

  return (
    <Glyph
      aria-hidden="true"
      className={cn('h-11 w-11 shrink-0 drop-shadow-md', className)}
    />
  );
}
