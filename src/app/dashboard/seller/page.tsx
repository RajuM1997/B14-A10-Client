'use client';

import { useQuery } from '@tanstack/react-query';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';
import { DashboardShell } from '@/components/DashboardShell';
import { apiFetch } from '@/lib/api';

const sellerNav = [
  { href: '/dashboard/seller', label: 'Overview' },
  { href: '/dashboard/seller/products', label: 'My Products' },
  { href: '/dashboard/seller/products/add', label: 'Add Product' },
  { href: '/dashboard/seller/sales', label: 'Sales & Earnings' },
  { href: '/dashboard/seller/reviews', label: 'Reviews' },
];

interface SellerOverview {
  totalProducts: number;
  approvedProducts: number;
  pendingProducts: number;
  rejectedProducts: number;
  totalSales: number;
  estimatedEarnings: number;
  avgRating: number;
  monthlyChart: Array<{ month: string; sales: number; earnings: number }>;
  bestSelling: Array<{ _id: string; name: string; totalSales: number }>;
}

export default function SellerDashboardPage() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['seller-overview'],
    queryFn: () => apiFetch<SellerOverview>('/seller/overview'),
  });

  return (
    <DashboardShell allowedRoles={['seller', 'admin']} title="Seller Dashboard" navItems={sellerNav}>
      <h1 className="text-2xl font-bold text-[var(--text)]">Seller Overview</h1>
      {error && <p className="mt-4 text-sm text-rose-500">Failed to load seller analytics.</p>}

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: 'Total Products', value: data?.totalProducts ?? 0 },
          { label: 'Approved', value: data?.approvedProducts ?? 0 },
          { label: 'Total Sales', value: data?.totalSales ?? 0 },
          { label: 'Net Earnings (90%)', value: `$${(data?.estimatedEarnings ?? 0).toFixed(2)}` },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <p className="text-xs text-[var(--muted)]">{s.label}</p>
            <p className="mt-2 text-2xl font-bold text-[var(--text)]">{isLoading ? '—' : s.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <h2 className="text-base font-semibold text-[var(--text)]">Monthly Earnings ($)</h2>
          <div className="mt-4 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data?.monthlyChart || []}>
                <XAxis dataKey="month" stroke="#71717a" fontSize={12} />
                <YAxis stroke="#71717a" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', color: '#fff' }} />
                <Bar dataKey="earnings" fill="#6366f1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <h2 className="text-base font-semibold text-[var(--text)]">Monthly Sales Count</h2>
          <div className="mt-4 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data?.monthlyChart || []}>
                <XAxis dataKey="month" stroke="#71717a" fontSize={12} />
                <YAxis stroke="#71717a" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', color: '#fff' }} />
                <Line type="monotone" dataKey="sales" stroke="#10b981" strokeWidth={2.5} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 lg:col-span-2">
          <h2 className="text-base font-semibold text-[var(--text)]">Best-Selling Products</h2>
          <div className="mt-4 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data?.bestSelling || []}>
                <XAxis dataKey="name" stroke="#71717a" fontSize={12} />
                <YAxis stroke="#71717a" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', color: '#fff' }} />
                <Bar dataKey="totalSales" fill="#f59e0b" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
