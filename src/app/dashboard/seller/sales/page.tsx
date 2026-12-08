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

interface SaleRow {
  orderNumber: string;
  productName: string;
  grossSale: number;
  commission: number;
  netEarnings: number;
  purchaseDate: string;
}

export default function SellerSalesPage() {
  const { data: sales } = useQuery({
    queryKey: ['seller-sales'],
    queryFn: () => apiFetch<SaleRow[]>('/seller/sales'),
  });

  return (
    <DashboardShell allowedRoles={['seller', 'admin']} title="Seller Dashboard" navItems={sellerNav}>
      <h1 className="text-2xl font-bold text-white">Sales & Earnings (90% Creator / 10% Platform)</h1>
      <div className="mt-6 overflow-x-auto rounded-2xl border border-zinc-800 bg-zinc-900/60">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-zinc-800 text-xs uppercase text-zinc-400">
            <tr>
              <th className="p-4">Order</th>
              <th className="p-4">Product</th>
              <th className="p-4">Gross</th>
              <th className="p-4">Platform (10%)</th>
              <th className="p-4">Net (90%)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800">
            {sales?.map((s, i) => (
              <tr key={i}>
                <td className="p-4 font-medium text-white">#{s.orderNumber}</td>
                <td className="p-4 text-zinc-300">{s.productName}</td>
                <td className="p-4 text-zinc-300">${s.grossSale.toFixed(2)}</td>
                <td className="p-4 text-zinc-400">-${s.commission.toFixed(2)}</td>
                <td className="p-4 font-semibold text-emerald-400">${s.netEarnings.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardShell>
  );
}
