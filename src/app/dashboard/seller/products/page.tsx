'use client';

import { useQuery, useQueryClient } from '@tanstack/react-query';
import Link from 'next/link';
import { DashboardShell } from '@/components/DashboardShell';
import { apiFetch } from '@/lib/api';
import { Product } from '@/types';
import { toast } from 'sonner';

const sellerNav = [
  { href: '/dashboard/seller', label: 'Overview' },
  { href: '/dashboard/seller/products', label: 'My Products' },
  { href: '/dashboard/seller/products/add', label: 'Add Product' },
  { href: '/dashboard/seller/sales', label: 'Sales & Earnings' },
  { href: '/dashboard/seller/reviews', label: 'Reviews' },
];

export default function SellerProductsPage() {
  const qc = useQueryClient();
  const { data: products } = useQuery({
    queryKey: ['seller-products'],
    queryFn: () => apiFetch<Product[]>('/seller/products'),
  });

  const handleDelete = async (id: string) => {
    try {
      await apiFetch(`/seller/products/${id}`, { method: 'DELETE' });
      toast.success('Product deleted');
      qc.invalidateQueries({ queryKey: ['seller-products'] });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Delete failed');
    }
  };
  return (
    <DashboardShell allowedRoles={['seller', 'admin']} title="Seller Dashboard" navItems={sellerNav}>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">My Products</h1>
        <Link href="/dashboard/seller/products/add" className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white">
          + Add Product
        </Link>
      </div>

      <div className="mt-6 space-y-4">
        {products?.length ? (
          products.map((p) => (
            <div key={p._id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4">
              <div className="flex items-center gap-4">
                <img src={p.thumbnail} alt={p.name} className="h-14 w-20 rounded-xl object-cover" />
                <div>
                  <p className="font-semibold text-white">{p.name}</p>
                  <p className="text-xs text-zinc-400">
                    ${p.regularPrice.toFixed(2)} · Status: <span className="uppercase text-indigo-400">{p.status}</span>
                  </p>
                  {p.rejectionReason && (
                    <p className="mt-1 text-xs text-rose-400">Rejection reason: {p.rejectionReason}</p>
                  )}
                </div>
              </div>
              <div className="flex gap-2">

                <Link
                  href={`/dashboard/seller/products/${p._id}/edit`}
                  className="rounded-lg border border-indigo-500/30 px-3 py-1.5 text-xs text-indigo-400 hover:bg-indigo-500/10"
                >
                  Edit
                </Link>

                <button onClick={() => handleDelete(p._id)} className="rounded-lg border border-rose-500/30 px-3 py-1.5 text-xs text-rose-400 hover:bg-rose-500/10">
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-sm text-zinc-400">No products yet.</p>
        )}
      </div>
    </DashboardShell>
  );
}
