import type { ReactNode, SVGProps } from 'react';

/**
 * Payment marks drawn as app icons: a filled rounded square, a lighter top
 * band and a white gloss, then the mark itself. Three flat layers rather than
 * a gradient, because an SVG <defs> gradient needs a document-unique id and
 * these render many times per page.
 *
 * All colour lives inside the SVG, never in a Tailwind class, so the tiles can
 * carry a payment brand's own colour without adding arbitrary values to
 * components. The tile has no border: depth is the gloss and the drop shadow.
 *
 * These are category and brand marks for indicating what a supplier accepts.
 * For production, prefer each brand's official asset from its brand centre;
 * these are approximations drawn to a consistent grid.
 */

const VIEW_BOX = '0 0 48 48';

/** Body, lighter top band, gloss. The mark is drawn over all three. */
function Tile({ body, top, children }: { body: string; top: string; children: ReactNode }) {
  return (
    <>
      <rect width="48" height="48" rx="13" fill={body} />
      <path d="M0 13A13 13 0 0 1 13 0h22a13 13 0 0 1 13 13v11H0z" fill={top} />
      <path d="M0 13A13 13 0 0 1 13 0h22a13 13 0 0 1 13 13v4c-7.5 3.6-15 5.4-24 5.4S7.5 20.6 0 17z" fill="#FFFFFF" fillOpacity="0.16" />
      {children}
    </>
  );
}

function Icon({ children, ...props }: SVGProps<SVGSVGElement> & { children: ReactNode }) {
  return (
    <svg viewBox={VIEW_BOX} fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      {children}
    </svg>
  );
}

/** A centred wordmark. Short marks only; anything longer stops being legible at 44px. */
function Word({ text, fill, size = 13, weight = 800, style }: { text: string; fill: string; size?: number; weight?: number; style?: 'italic' | 'normal' }) {
  return (
    <text
      x="24"
      y="24"
      textAnchor="middle"
      dominantBaseline="central"
      fontFamily="Helvetica, Arial, sans-serif"
      fontSize={size}
      fontWeight={weight}
      fontStyle={style ?? 'normal'}
      letterSpacing="0.2"
      fill={fill}
    >
      {text}
    </text>
  );
}

export const VisaArt = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <Tile body="#F2F4F8" top="#FFFFFF">
      <Word text="VISA" fill="#1A1F71" size={12.5} style="italic" />
    </Tile>
  </Icon>
);

export const MastercardArt = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <Tile body="#F2F4F8" top="#FFFFFF">
      <circle cx="19" cy="26" r="9" fill="#EB001B" />
      <circle cx="29" cy="26" r="9" fill="#F79E1B" fillOpacity="0.92" />
    </Tile>
  </Icon>
);

export const AmexArt = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <Tile body="#1577C6" top="#2E93E0">
      <Word text="AMEX" fill="#FFFFFF" size={11} />
    </Tile>
  </Icon>
);

export const DiscoverArt = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <Tile body="#F2F4F8" top="#FFFFFF">
      <circle cx="24" cy="25" r="7.5" fill="#F26E21" />
    </Tile>
  </Icon>
);

/** Generic card: the fallback for "Credit/Debit Cards" and anything unbranded. */
export const CardArt = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <Tile body="#343B4A" top="#4A5365">
      <rect x="11" y="17" width="26" height="17" rx="3.5" fill="#FFFFFF" />
      <rect x="11" y="21" width="26" height="4" fill="#343B4A" />
      <rect x="14" y="28.5" width="8" height="2.5" rx="1.25" fill="#9AA3B2" />
    </Tile>
  </Icon>
);

/** Contactless waves on near-black: Apple Pay and tap-to-pay. */
export const ApplePayArt = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <Tile body="#131316" top="#2B2B31">
      <g stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" fill="none">
        <path d="M18 17a13 13 0 0 1 0 14" />
        <path d="M24 19.5a8 8 0 0 1 0 9" />
        <path d="M30 22a3.5 3.5 0 0 1 0 4" />
      </g>
    </Tile>
  </Icon>
);

/** The same waves on white: Google Pay and other light-brand wallets. */
export const GooglePayArt = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <Tile body="#F2F4F8" top="#FFFFFF">
      <g stroke="#4285F4" strokeWidth="2.6" strokeLinecap="round" fill="none">
        <path d="M18 17a13 13 0 0 1 0 14" />
        <path d="M24 19.5a8 8 0 0 1 0 9" />
        <path d="M30 22a3.5 3.5 0 0 1 0 4" />
      </g>
    </Tile>
  </Icon>
);

export const PayPalArt = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <Tile body="#F2F4F8" top="#FFFFFF">
      <path d="M17 14h8.5c4.4 0 6.8 2.3 6.1 6.2-.6 3.6-3.4 5.8-7.3 5.8h-3.2l-1.2 7.4h-5z" fill="#27346A" />
      <path d="M21.5 18h8.5c4.4 0 6.8 2.3 6.1 6.2-.6 3.6-3.4 5.8-7.3 5.8H25.6L24.4 37.4h-5z" fill="#2790C3" fillOpacity="0.9" />
    </Tile>
  </Icon>
);

export const BitcoinArt = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <Tile body="#E8870F" top="#F8A530">
      <Word text="₿" fill="#FFFFFF" size={24} weight={700} />
    </Tile>
  </Icon>
);

export const EthereumArt = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <Tile body="#5A68D6" top="#7C88E8">
      <path d="M24 10l8 13-8 4.6-8-4.6z" fill="#FFFFFF" />
      <path d="M24 29.6l8-4.8-8 12-8-12z" fill="#FFFFFF" fillOpacity="0.75" />
    </Tile>
  </Icon>
);

/** Stablecoins: USDC, USDT and anything dollar-pegged. */
export const StablecoinArt = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <Tile body="#1E72C4" top="#3B92E0">
      <circle cx="24" cy="25" r="10" fill="none" stroke="#FFFFFF" strokeWidth="2.4" />
      <Word text="$" fill="#FFFFFF" size={14} />
    </Tile>
  </Icon>
);

export const BankArt = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <Tile body="#2B3245" top="#424B63">
      <path d="M24 13l12 6.5v2.5H12v-2.5z" fill="#FFFFFF" />
      <rect x="15.5" y="24" width="3" height="8" rx="0.8" fill="#FFFFFF" />
      <rect x="22.5" y="24" width="3" height="8" rx="0.8" fill="#FFFFFF" />
      <rect x="29.5" y="24" width="3" height="8" rx="0.8" fill="#FFFFFF" />
      <rect x="12" y="33.5" width="24" height="3" rx="1.2" fill="#FFFFFF" />
    </Tile>
  </Icon>
);

export const ZelleArt = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <Tile body="#6A1BD1" top="#8B3DEB">
      <Word text="Z" fill="#FFFFFF" size={21} weight={700} />
    </Tile>
  </Icon>
);

export const VenmoArt = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <Tile body="#0074DE" top="#2E9BFF">
      <Word text="V" fill="#FFFFFF" size={20} weight={700} style="italic" />
    </Tile>
  </Icon>
);

export const CashAppArt = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <Tile body="#00B843" top="#1FD866">
      <Word text="$" fill="#FFFFFF" size={21} weight={700} />
    </Tile>
  </Icon>
);

export const ChimeArt = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <Tile body="#18B46A" top="#34D489">
      <path d="M31 18.5a9.5 9.5 0 1 0 0 13" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" fill="none" />
    </Tile>
  </Icon>
);

export const InteracArt = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <Tile body="#E8A200" top="#FFC53D">
      <path d="M16 21h13l-3.5-3.5M32 29H19l3.5 3.5" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </Tile>
  </Icon>
);

/** Buy now, pay later: Klarna, Afterpay and the rest. */
export const SplitPayArt = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <Tile body="#D94C7E" top="#F2799F">
      <circle cx="24" cy="25" r="10" fill="none" stroke="#FFFFFF" strokeWidth="2.6" />
      <path d="M24 19v6.5l4.5 2.5" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" fill="none" />
    </Tile>
  </Icon>
);

export const WalletArt = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <Tile body="#0F7F86" top="#2BA3AA">
      <rect x="11" y="17" width="26" height="17" rx="4" fill="#FFFFFF" />
      <rect x="25" y="23" width="12" height="6" rx="3" fill="#0F7F86" />
      <circle cx="30.5" cy="26" r="1.6" fill="#FFFFFF" />
    </Tile>
  </Icon>
);

/** Peer-to-peer and money transfer that is not one of the named brands. */
export const TransferArt = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <Tile body="#1F5FD0" top="#3F83EC">
      <path d="M16 21h13l-3.5-3.5M32 29H19l3.5 3.5" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </Tile>
  </Icon>
);

/** Nothing matched: a neutral mark, never a guessed brand. */
export const SecureArt = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <Tile body="#4A5365" top="#656F84">
      <path d="M24 13l10 4v8c0 6-4.2 10.4-10 12-5.8-1.6-10-6-10-12v-8z" fill="#FFFFFF" />
      <path d="M19.5 24.5l3.2 3.2 6-6.2" stroke="#4A5365" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </Tile>
  </Icon>
);
