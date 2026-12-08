'use client';

import { useQuery } from '@tanstack/react-query';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { DashboardShell } from '@/components/DashboardShell';
import { apiFetch } from '@/lib/api';
import { Order } from '@/types';

const buyerNav = [
  { href: '/dashboard/buyer', label: 'Overview' },
  { href: '/dashboard/buyer/purchases', label: 'My Purchases' },
  { href: '/dashboard/buyer/downloads', label: 'My Downloads' },
  { href: '/dashboard/buyer/reviews', label: 'My Reviews' },
  { href: '/dashboard/buyer/profile', label: 'Profile' },
];

interface BuyerOverview {
  totalPurchases: number;
  totalSpent: number;
  downloadableCount: number;
  totalReviews: number;
  recentOrders: Order[];
}

export default function BuyerDashboardPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['buyer-overview'],
    queryFn: () => apiFetch<BuyerOverview>('/buyer/overview'),
  });

  const orderChartData = (data?.recentOrders || []).map((o) => ({
    order: o.orderNumber.slice(-6),
    amount: o.totalAmount,
  }));

  return (
    <DashboardShell allowedRoles={['buyer', 'seller', 'admin']} title="Buyer Dashboard" navItems={buyerNav}>
      <h1 className="text-2xl font-bold text-[var(--text)]">Buyer Overview</h1>
      {isLoading ? (
        <div className="mt-6 h-32 animate-pulse rounded-2xl bg-[var(--surface-muted)]" />
      ) : (
        <>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: 'Total Purchases', value: data?.totalPurchases ?? 0 },
              { label: 'Total Spent', value: `$${(data?.totalSpent ?? 0).toFixed(2)}` },
              { label: 'Downloadable Assets', value: data?.downloadableCount ?? 0 },
              { label: 'Total Reviews', value: data?.totalReviews ?? 0 },
            ].map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
                <p className="text-xs text-[var(--muted)]">{stat.label}</p>
                <p className="mt-2 text-2xl font-bold text-[var(--text)]">{stat.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
            <h2 className="text-base font-semibold text-[var(--text)]">Recent Purchase History ($)</h2>
            {orderChartData.length === 0 ? (
              <p className="mt-4 text-sm text-[var(--muted)]">No purchase history yet.</p>
            ) : (
              <div className="mt-4 h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={orderChartData}>
                    <XAxis dataKey="order" stroke="#71717a" fontSize={12} />
                    <YAxis stroke="#71717a" fontSize={12} />
                    <Tooltip contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', color: '#fff' }} />
                    <Bar dataKey="amount" fill="#6366f1" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        </>
      )}
    </DashboardShell>
  );
}
