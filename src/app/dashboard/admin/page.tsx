'use client';

import { useQuery } from '@tanstack/react-query';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';
import { DashboardShell } from '@/components/DashboardShell';
import { apiFetch } from '@/lib/api';

const adminNav = [
  { href: '/dashboard/admin', label: 'Overview' },
  { href: '/dashboard/admin/users', label: 'Users' },
  { href: '/dashboard/admin/sellers', label: 'Seller Applications' },
  { href: '/dashboard/admin/products', label: 'Products' },
  { href: '/dashboard/admin/orders', label: 'Orders & Payments' },
  { href: '/dashboard/admin/reviews', label: 'Reviews' },
];

const PIE_COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ec4899', '#06b6d4', '#8b5cf6'];

interface AdminOverview {
  totalUsers: number;
  totalSellers: number;
  totalBuyers: number;
  totalProducts: number;
  pendingApprovals: number;
  totalOrders: number;
  grossRevenue: number;
  monthlyChart: Array<{ month: string; sales: number; revenue: number }>;
  categoryDistribution: Array<{ name: string; count: number }>;
}

export default function AdminDashboardPage() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['admin-overview'],
    queryFn: () => apiFetch<AdminOverview>('/admin/overview'),
  });

  const userRoleData = [
    { role: 'Buyers', count: data?.totalBuyers ?? 0 },
    { role: 'Sellers', count: data?.totalSellers ?? 0 },
  ];

  return (
    <DashboardShell allowedRoles={['admin']} title="Admin Dashboard" navItems={adminNav}>
      <h1 className="text-2xl font-bold text-[var(--text)]">Platform Overview</h1>

      {error && <p className="mt-4 text-sm text-rose-500">Failed to load admin analytics.</p>}

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: 'Total Users', value: data?.totalUsers ?? 0 },
          { label: 'Sellers / Buyers', value: `${data?.totalSellers ?? 0} / ${data?.totalBuyers ?? 0}` },
          { label: 'Pending Products', value: data?.pendingApprovals ?? 0 },
          { label: 'Verified Revenue', value: `$${(data?.grossRevenue ?? 0).toFixed(2)}` },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <p className="text-xs text-[var(--muted)]">{s.label}</p>
            <p className="mt-2 text-2xl font-bold text-[var(--text)]">{isLoading ? '—' : s.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <h2 className="text-base font-semibold text-[var(--text)]">Monthly Verified Revenue ($)</h2>
          <div className="mt-4 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data?.monthlyChart || []}>
                <XAxis dataKey="month" stroke="#71717a" fontSize={12} />
                <YAxis stroke="#71717a" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', color: '#fff' }} />
                <Bar dataKey="revenue" fill="#6366f1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <h2 className="text-base font-semibold text-[var(--text)]">Monthly Orders / Sales</h2>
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

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <h2 className="text-base font-semibold text-[var(--text)]">Product Category Distribution</h2>
          <div className="mt-4 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data?.categoryDistribution || []}
                  dataKey="count"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={85}
                  label
                >
                  {(data?.categoryDistribution || []).map((_, idx) => (
                    <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', color: '#fff' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <h2 className="text-base font-semibold text-[var(--text)]">User Role Breakdown</h2>
          <div className="mt-4 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={userRoleData}>
                <XAxis dataKey="role" stroke="#71717a" fontSize={12} />
                <YAxis stroke="#71717a" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', color: '#fff' }} />
                <Bar dataKey="count" fill="#f59e0b" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
