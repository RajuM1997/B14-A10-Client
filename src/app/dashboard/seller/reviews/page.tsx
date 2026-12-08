'use client';

import { useQuery } from '@tanstack/react-query';
import { DashboardShell } from '@/components/DashboardShell';
import { apiFetch } from '@/lib/api';

const sellerNav = [
  { href: '/dashboard/seller', label: 'Overview' },
  { href: '/dashboard/seller/products', label: 'My Products' },
  { href: '/dashboard/seller/products/add', label: 'Add Product' },
  { href: '/dashboard/seller/sales', label: 'Sales & Earnings' },
  { href: '/dashboard/seller/reviews', label: 'Reviews' },
];

export default function SellerReviewsPage() {
  const { data: reviews } = useQuery({
    queryKey: ['seller-reviews'],
    queryFn: () => apiFetch<Array<{ _id: string; productName: string; buyerName: string; rating: number; comment: string }>>('/seller/reviews'),
  });

  return (
    <DashboardShell allowedRoles={['seller', 'admin']} title="Seller Dashboard" navItems={sellerNav}>
      <h1 className="text-2xl font-bold text-white">Product Reviews</h1>
      <div className="mt-6 space-y-4">
        {reviews?.length ? (
          reviews.map((r) => (
            <div key={r._id} className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4">
              <p className="font-semibold text-white">{r.productName}</p>
              <p className="text-xs text-amber-400">{r.rating} / 5 Stars · {r.buyerName}</p>
              <p className="mt-1 text-sm text-zinc-300">{r.comment}</p>
            </div>
          ))
        ) : (
          <p className="text-sm text-zinc-400">No reviews on your products yet.</p>
        )}
      </div>
    </DashboardShell>
  );
}
