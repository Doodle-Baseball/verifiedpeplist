import Link from 'next/link';
import { supplierGoPath } from '@/lib/go-links';
import { ExternalIcon } from '@/components/icons/icons';
import { PaymentMethodIcon } from '@/components/supplier-card/payment-method-icon';

export function PaymentModalContent({
  supplierName,
  supplierSlug,
  paymentMethods,
}: {
  supplierName: string;
  supplierSlug: string;
  paymentMethods: readonly string[];
}) {
  return (
    <div className="space-y-4">
      <ul className="space-y-2.5">
        {paymentMethods.map((method) => (
          <li
            key={method}
            className="flex items-center gap-3 rounded-chip border border-line bg-gradient-to-b from-surface-sunken to-surface p-3.5 shadow-card"
          >
            <PaymentMethodIcon method={method} />
            <p className="font-bold text-content">{method}</p>
          </li>
        ))}
      </ul>

      <Link
        href={supplierGoPath(supplierSlug, 'website')}
        target="_blank"
        rel="nofollow sponsored noopener"
        className="inline-flex w-full items-center justify-center gap-2 rounded-chip bg-brand px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-strong"
      >
        Continue
        <span className="font-semibold">{supplierName}</span>
        <ExternalIcon className="h-4 w-4" />
      </Link>
    </div>
  );
}
