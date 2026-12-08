'use client';

import { useQuery, useQueryClient } from '@tanstack/react-query';
import { DashboardShell } from '@/components/DashboardShell';
import { apiFetch } from '@/lib/api';
import { toast } from 'sonner';

const adminNav = [
  { href: '/dashboard/admin', label: 'Overview' },
  { href: '/dashboard/admin/users', label: 'Users' },
  { href: '/dashboard/admin/sellers', label: 'Seller Applications' },
  { href: '/dashboard/admin/products', label: 'Products' },
  { href: '/dashboard/admin/orders', label: 'Orders & Payments' },
  { href: '/dashboard/admin/reviews', label: 'Reviews' },
];

export default function AdminReviewsPage() {
  const qc = useQueryClient();
  const { data: reviews } = useQuery({
    queryKey: ['admin-reviews'],
    queryFn: () =>
      apiFetch<Array<{ _id: string; productName: string; buyerName: string; rating: number; comment: string; status: string }>>(
        '/admin/reviews'
      ),
  });

  const handleModerate = async (id: string) => {
    const moderationReason = window.prompt('Enter mandatory moderation reason:') || '';
    if (!moderationReason.trim()) return;
    try {
      await apiFetch(`/admin/reviews/${id}/moderate`, {
        method: 'PATCH',
        body: JSON.stringify({ moderationReason }),
      });
      toast.success('Review removed');
      qc.invalidateQueries({ queryKey: ['admin-reviews'] });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Moderation failed');
    }
  };

  return (
    <DashboardShell allowedRoles={['admin']} title="Admin Dashboard" navItems={adminNav}>
      <h1 className="text-2xl font-bold text-white">Review Moderation</h1>
      <div className="mt-6 space-y-4">
        {reviews?.map((r) => (
          <div key={r._id} className="flex items-center justify-between rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4">
            <div>
              <p className="font-semibold text-white">{r.productName} · {r.rating}★</p>
              <p className="text-xs text-zinc-400">By {r.buyerName} · Status: {r.status}</p>
              <p className="mt-1 text-sm text-zinc-300">{r.comment}</p>
            </div>
            {r.status === 'active' && (
              <button onClick={() => handleModerate(r._id)} className="rounded-lg border border-rose-500/30 px-3 py-1.5 text-xs text-rose-400">
                Remove
              </button>
            )}
          </div>
        ))}
      </div>
    </DashboardShell>
  );
}
