'use client';

import { useQuery, useQueryClient } from '@tanstack/react-query';
import { DashboardShell } from '@/components/DashboardShell';
import { apiFetch } from '@/lib/api';
import { toast } from 'sonner';

const buyerNav = [
  { href: '/dashboard/buyer', label: 'Overview' },
  { href: '/dashboard/buyer/purchases', label: 'My Purchases' },
  { href: '/dashboard/buyer/downloads', label: 'My Downloads' },
  { href: '/dashboard/buyer/reviews', label: 'My Reviews' },
  { href: '/dashboard/buyer/profile', label: 'Profile' },
];

interface BuyerReview {
  _id: string;
  productName?: string;
  rating: number;
  comment: string;
  status: string;
}

export default function BuyerReviewsPage() {
  const qc = useQueryClient();
  const { data: reviews } = useQuery({
    queryKey: ['buyer-reviews'],
    queryFn: () => apiFetch<BuyerReview[]>('/buyer/reviews'),
  });

  const handleDelete = async (id: string) => {
    try {
      await apiFetch(`/reviews/${id}`, { method: 'DELETE' });
      toast.success('Review deleted');
      qc.invalidateQueries({ queryKey: ['buyer-reviews'] });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to delete');
    }
  };

  return (
    <DashboardShell allowedRoles={['buyer', 'seller', 'admin']} title="Buyer Dashboard" navItems={buyerNav}>
      <h1 className="text-2xl font-bold text-white">My Reviews</h1>
      <div className="mt-6 space-y-4">
        {reviews?.length ? (
          reviews.map((r) => (
            <div key={r._id} className="flex items-center justify-between rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4">
              <div>
                <p className="font-semibold text-white">{r.productName || 'Product'}</p>
                <p className="text-xs text-amber-400">{r.rating} / 5 Stars</p>
                <p className="mt-1 text-sm text-zinc-300">{r.comment}</p>
              </div>
              <button onClick={() => handleDelete(r._id)} className="rounded-lg border border-rose-500/30 px-3 py-1.5 text-xs text-rose-400 hover:bg-rose-500/10">
                Delete
              </button>
            </div>
          ))
        ) : (
          <p className="text-sm text-zinc-400">You have not written any reviews yet.</p>
        )}
      </div>
    </DashboardShell>
  );
}
