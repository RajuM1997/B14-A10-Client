import Link from 'next/link';

export default function PaymentCancelledPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center">
      <h1 className="text-3xl font-bold text-amber-400">Payment Cancelled</h1>
      <p className="mt-3 text-sm text-zinc-400">You cancelled the checkout session. Your cart items are still saved.</p>
      <Link href="/cart" className="mt-6 inline-block rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white">
        Return to Cart
      </Link>
    </div>
  );
}
