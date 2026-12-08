'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const tranId = searchParams.get('tran_id');

  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center">
      <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-400" />
      <h1 className="mt-4 text-3xl font-bold text-[var(--text)]">Payment Successful!</h1>
      <p className="mt-3 text-sm text-[var(--muted)]">
        {tranId
          ? `Transaction ${tranId} has been verified by the server. Your digital downloads are unlocked.`
          : 'Your payment has been processed.'}
      </p>
      <div className="mt-8 flex justify-center gap-4">
        <Link href="/dashboard/buyer/downloads" className="rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white">
          Go to My Downloads
        </Link>
        <Link href="/explore" className="rounded-xl border border-[var(--border)] px-6 py-2.5 text-sm font-semibold text-[var(--text)]">
          Continue Exploring
        </Link>
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-lg px-4 py-24 text-center text-[var(--muted)]">Loading...</div>}>
      <PaymentSuccessContent />
    </Suspense>
  );
}
