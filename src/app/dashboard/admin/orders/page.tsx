'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { DashboardShell } from '@/components/DashboardShell';
import { apiFetch } from '@/lib/api';
import { Order } from '@/types';

const adminNav = [
  { href: '/dashboard/admin', label: 'Overview' },
  { href: '/dashboard/admin/users', label: 'Users' },
  { href: '/dashboard/admin/sellers', label: 'Seller Applications' },
  { href: '/dashboard/admin/products', label: 'Products' },
  { href: '/dashboard/admin/orders', label: 'Orders & Payments' },
  { href: '/dashboard/admin/reviews', label: 'Reviews' },
];

export default function AdminOrdersPage() {
  const [search, setSearch] = useState('');
  const { data: orders } = useQuery({
    queryKey: ['admin-orders', search],
    queryFn: () => apiFetch<Order[]>(`/admin/orders?search=${encodeURIComponent(search)}`),
  });

  return (
    <DashboardShell allowedRoles={['admin']} title="Admin Dashboard" navItems={adminNav}>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-white">Orders & Payments</h1>
        <input
          placeholder="Search Order ID or Email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2 text-sm text-white"
        />
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-zinc-800 bg-zinc-900/60">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-zinc-800 text-xs uppercase text-zinc-400">
            <tr>
              <th className="p-4">Order</th>
              <th className="p-4">Buyer</th>
              <th className="p-4">Gateway</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800">
            {orders?.map((o) => (
              <tr key={o._id}>
                <td className="p-4 font-medium text-white">#{o.orderNumber}</td>
                <td className="p-4 text-zinc-300">{o.buyerEmail}</td>
                <td className="p-4 uppercase text-zinc-400">{o.paymentGateway}</td>
                <td className="p-4 font-semibold text-white">${o.totalAmount.toFixed(2)}</td>
                <td className="p-4 uppercase text-indigo-400">{o.paymentStatus}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardShell>
  );
}
