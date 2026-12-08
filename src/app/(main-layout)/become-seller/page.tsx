'use client';

import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import Link from 'next/link';
import { apiFetch } from '@/lib/api';
import { useApp } from '@/providers/AppProviders';
import { toast } from 'sonner';

interface SellerApp {
  _id: string;
  storeName: string;
  status: 'pending' | 'approved' | 'rejected';
  rejectionReason?: string;
}

export default function BecomeSellerPage() {
  const { user } = useApp();
  const qc = useQueryClient();
  const [storeName, setStoreName] = useState('');
  const [storeDescription, setStoreDescription] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { data: myApp } = useQuery({
    queryKey: ['my-seller-application'],
    queryFn: () => apiFetch<SellerApp | null>('/seller-applications/me'),
    enabled: !!user,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await apiFetch('/seller-applications', {
        method: 'POST',
        body: JSON.stringify({ storeName, storeDescription, contactEmail, contactPhone, portfolioUrl }),
      });
      toast.success('Seller application submitted for admin review');
      qc.invalidateQueries({ queryKey: ['my-seller-application'] });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Submission failed');
    } finally {
      setSubmitting(false);
    }
  };

  if (!user) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="text-3xl font-bold text-white">Become a PixelMart Seller</h1>
        <p className="mt-3 text-zinc-400">Please sign in to submit your creator store application.</p>
        <Link href="/login?redirect=/become-seller" className="mt-6 inline-block rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white">
          Sign In to Apply
        </Link>
      </div>
    );
  }

  if (user.role === 'seller' || user.role === 'admin') {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="text-3xl font-bold text-white">You are already a {user.role}!</h1>
        <Link href="/dashboard/seller" className="mt-6 inline-block rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white">
          Go to Seller Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-3xl font-bold text-white">Become a Seller</h1>
      <p className="mt-2 text-sm text-zinc-400">Earn 90% on every digital product sale. Admin approval required.</p>

      {myApp && (
        <div className="mt-6 rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
          <p className="text-sm text-zinc-300">
            Latest Application (<strong>{myApp.storeName}</strong>):{' '}
            <span className="font-semibold uppercase text-indigo-400">{myApp.status}</span>
          </p>
          {myApp.rejectionReason && (
            <p className="mt-2 text-xs text-rose-400">Reason: {myApp.rejectionReason}</p>
          )}
        </div>
      )}

      {myApp?.status !== 'pending' && (
        <form onSubmit={handleSubmit} className="mt-8 space-y-4 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
          <div>
            <label className="text-xs font-medium text-zinc-300">Store Name</label>
            <input required value={storeName} onChange={(e) => setStoreName(e.target.value)} className="mt-1 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white" />
          </div>
          <div>
            <label className="text-xs font-medium text-zinc-300">Store Description</label>
            <textarea required rows={4} value={storeDescription} onChange={(e) => setStoreDescription(e.target.value)} className="mt-1 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white" />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-medium text-zinc-300">Contact Email</label>
              <input required type="email" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} className="mt-1 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white" />
            </div>
            <div>
              <label className="text-xs font-medium text-zinc-300">Contact Phone</label>
              <input required value={contactPhone} onChange={(e) => setContactPhone(e.target.value)} className="mt-1 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white" />
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-zinc-300">Portfolio URL (optional)</label>
            <input type="url" value={portfolioUrl} onChange={(e) => setPortfolioUrl(e.target.value)} className="mt-1 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white" />
          </div>
          <button type="submit" disabled={submitting} className="rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500">
            {submitting ? 'Submitting...' : 'Submit Application'}
          </button>
        </form>
      )}
    </div>
  );
}
