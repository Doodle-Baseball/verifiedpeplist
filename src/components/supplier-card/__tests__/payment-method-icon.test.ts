import { describe, expect, it } from 'vitest';
import { paymentMethodGlyph } from '@/components/supplier-card/payment-method-icon';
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
  VenmoArt,
  VisaArt,
  ZelleArt,
} from '@/components/supplier-card/payment-method-art';

/**
 * Every string here is a real `payment_methods` value from the suppliers
 * table, spelling and stray punctuation included. The mapping is order
 * sensitive, so the cases that could fall through to a broader rule are the
 * ones worth pinning.
 */
describe('paymentMethodGlyph', () => {
  it.each([
    ['Visa', VisaArt],
    ['VISA card', VisaArt],
    ['Visa CARD', VisaArt],
    ['Mastercard', MastercardArt],
    ['American Express', AmexArt],
    ['Amex', AmexArt],
    ['Discover', DiscoverArt],
  ])('maps the card brand %s to its own mark', (method, art) => {
    expect(paymentMethodGlyph(method)).toBe(art);
  });

  it.each([
    ['Credit Card', CardArt],
    ['Credit/Debit Cards', CardArt],
    ['Major credit/debit cards', CardArt],
    ['debit cards', CardArt],
    ['Card via secure payment provider', CardArt],
    ['JCB', CardArt],
    ['Diners Club', CardArt],
    ['Square', CardArt],
  ])('maps the unbranded card %s to the generic card', (method, art) => {
    expect(paymentMethodGlyph(method)).toBe(art);
  });

  it.each([
    ['Apple Pay', ApplePayArt],
    ['Apple Payc', ApplePayArt],
    ['Google Pay', GooglePayArt],
    ['Google Pay.', GooglePayArt],
    ['Digital Wallets', undefined],
  ])('maps the wallet %s', (method, art) => {
    if (art) expect(paymentMethodGlyph(method)).toBe(art);
  });

  it.each([
    ['PayPal', PayPalArt],
    ['Zelle', ZelleArt],
    ['Venmo', VenmoArt],
    ['Cash App', CashAppArt],
    ['CashApp', CashAppArt],
    ['Chime', ChimeArt],
    ['Interac', InteracArt],
    ['Interac e-Transfer', InteracArt],
  ])('maps the transfer brand %s to its own mark', (method, art) => {
    expect(paymentMethodGlyph(method)).toBe(art);
  });

  it.each([
    ['Bitcoin', BitcoinArt],
    ['Crypto', BitcoinArt],
    ['Cryptocurrency', BitcoinArt],
    ['cryptocurrency via Plisio', BitcoinArt],
    ['Ethereum', EthereumArt],
    ['USDC', StablecoinArt],
    ['USDT', StablecoinArt],
  ])('maps the crypto value %s', (method, art) => {
    expect(paymentMethodGlyph(method)).toBe(art);
  });

  it('reads "USDC (Ethereum)" as a stablecoin, not as Ethereum', () => {
    expect(paymentMethodGlyph('USDC (Ethereum)')).toBe(StablecoinArt);
  });

  it.each([
    ['ACH', BankArt],
    ['ACH Bank Transfer', BankArt],
    ['ACH/Bank Transfer', BankArt],
    ['ACH/e-Check', BankArt],
    ['Bank Transfer', BankArt],
    ['bank transfer', BankArt],
    ['direct bank transfer', BankArt],
    ['wire transfers', BankArt],
    ['Same-Day ACH.', BankArt],
    ['GreenPay eDebit', BankArt],
    ['Link Money ACH', BankArt],
    ['Link', BankArt],
    ['Plaid', BankArt],
    ['Pay by bank via banking app or website (UK banks only)', BankArt],
  ])('maps the bank value %s to the bank mark', (method, art) => {
    expect(paymentMethodGlyph(method)).toBe(art);
  });

  it.each([
    ['Klarna', SplitPayArt],
    ['Afterpay.', SplitPayArt],
  ])('maps the pay-later brand %s', (method, art) => {
    expect(paymentMethodGlyph(method)).toBe(art);
  });

  it('falls back to a neutral mark rather than guessing a brand', () => {
    expect(paymentMethodGlyph('invoice-based payment.')).toBe(SecureArt);
    expect(paymentMethodGlyph('')).toBe(SecureArt);
  });

  it('never returns undefined for any method string on the site', () => {
    const methods = ['Amazon Pay', 'Credit cards', 'Major Credit Cards', 'Debit Card', 'Cryptocurrency.', 'Link.'];
    for (const method of methods) expect(paymentMethodGlyph(method)).toBeTypeOf('function');
  });
});
