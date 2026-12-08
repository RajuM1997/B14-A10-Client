'use client';

import { useQuery, useQueryClient } from '@tanstack/react-query';
import { DashboardShell } from '@/components/DashboardShell';
import { apiFetch } from '@/lib/api';
import { Product } from '@/types';
import { toast } from 'sonner';

const adminNav = [
  { href: '/dashboard/admin', label: 'Overview' },
  { href: '/dashboard/admin/users', label: 'Users' },
  { href: '/dashboard/admin/sellers', label: 'Seller Applications' },
  { href: '/dashboard/admin/products', label: 'Products' },
  { href: '/dashboard/admin/orders', label: 'Orders & Payments' },
  { href: '/dashboard/admin/reviews', label: 'Reviews' },
];

export default function AdminProductsPage() {
  const qc = useQueryClient();
  const { data: products } = useQuery({
    queryKey: ['admin-products'],
    queryFn: () => apiFetch<Product[]>('/admin/products'),
  });

  const updateStatus = async (id: string, status: 'approved' | 'rejected' | 'archived') => {
    let rejectionReason: string | undefined;
    if (status === 'rejected') {
      rejectionReason = window.prompt('Enter mandatory rejection reason:') || '';
      if (!rejectionReason.trim()) return;
    }
    try {
      await apiFetch(`/admin/products/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status, rejectionReason }),
      });
      toast.success(`Product ${status}`);
      qc.invalidateQueries({ queryKey: ['admin-products'] });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Update failed');
    }
  };

  return (
    <DashboardShell allowedRoles={['admin']} title="Admin Dashboard" navItems={adminNav}>
      <h1 className="text-2xl font-bold text-white">Product Moderation</h1>
      <div className="mt-6 space-y-4">
        {products?.map((p) => (
          <div key={p._id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4">
            <div className="flex items-center gap-4">
              <img src={p.thumbnail} alt={p.name} className="h-14 w-20 rounded-xl object-cover" />
              <div>
                <p className="font-semibold text-white">{p.name}</p>
                <p className="text-xs text-zinc-400">
                  ${p.regularPrice.toFixed(2)} · Status: <span className="uppercase text-indigo-400">{p.status}</span>
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => updateStatus(p._id, 'approved')} className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white">
                Approve
              </button>
              <button onClick={() => updateStatus(p._id, 'rejected')} className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white">
                Reject
              </button>
              <button onClick={() => updateStatus(p._id, 'archived')} className="rounded-lg border border-zinc-700 px-3 py-1.5 text-xs text-zinc-300">
                Archive
              </button>
            </div>
          </div>
        ))}
      </div>
    </DashboardShell>
  );
}
