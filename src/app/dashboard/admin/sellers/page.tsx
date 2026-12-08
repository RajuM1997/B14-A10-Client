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

export default function AdminSellersPage() {
  const qc = useQueryClient();
  const { data: apps } = useQuery({
    queryKey: ['admin-seller-apps'],
    queryFn: () =>
      apiFetch<Array<{ _id: string; storeName: string; storeDescription: string; userName: string; userEmail: string; status: string }>>(
        '/admin/seller-applications'
      ),
  });

  const handleReview = async (id: string, status: 'approved' | 'rejected') => {
    let rejectionReason: string | undefined;
    if (status === 'rejected') {
      rejectionReason = window.prompt('Enter mandatory rejection reason:') || '';
      if (!rejectionReason.trim()) return;
    }
    try {
      await apiFetch(`/admin/seller-applications/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status, rejectionReason }),
      });
      toast.success(`Application ${status}`);
      qc.invalidateQueries({ queryKey: ['admin-seller-apps'] });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Action failed');
    }
  };

  return (
    <DashboardShell allowedRoles={['admin']} title="Admin Dashboard" navItems={adminNav}>
      <h1 className="text-2xl font-bold text-white">Seller Applications</h1>
      <div className="mt-6 space-y-4">
        {apps?.map((a) => (
          <div key={a._id} className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-white">{a.storeName}</p>
                <p className="text-xs text-zinc-400">
                  {a.userName} ({a.userEmail}) · Status: <span className="uppercase text-indigo-400">{a.status}</span>
                </p>
                <p className="mt-2 text-sm text-zinc-300">{a.storeDescription}</p>
              </div>
              {a.status === 'pending' && (
                <div className="flex gap-2">
                  <button onClick={() => handleReview(a._id, 'approved')} className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white">
                    Approve
                  </button>
                  <button onClick={() => handleReview(a._id, 'rejected')} className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white">
                    Reject
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </DashboardShell>
  );
}
