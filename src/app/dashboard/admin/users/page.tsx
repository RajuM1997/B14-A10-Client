'use client';

import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { DashboardShell } from '@/components/DashboardShell';
import { apiFetch } from '@/lib/api';
import { AppUser } from '@/types';
import { toast } from 'sonner';

const adminNav = [
  { href: '/dashboard/admin', label: 'Overview' },
  { href: '/dashboard/admin/users', label: 'Users' },
  { href: '/dashboard/admin/sellers', label: 'Seller Applications' },
  { href: '/dashboard/admin/products', label: 'Products' },
  { href: '/dashboard/admin/orders', label: 'Orders & Payments' },
  { href: '/dashboard/admin/reviews', label: 'Reviews' },
];

export default function AdminUsersPage() {
  const qc = useQueryClient();
  const [search, setSearch] = useState('');

  const { data: users } = useQuery({
    queryKey: ['admin-users', search],
    queryFn: () => apiFetch<AppUser[]>(`/admin/users?search=${encodeURIComponent(search)}`),
  });

  const updateUser = async (id: string, body: Record<string, string>) => {
    try {
      await apiFetch(`/admin/users/${id}`, { method: 'PATCH', body: JSON.stringify(body) });
      toast.success('User updated');
      qc.invalidateQueries({ queryKey: ['admin-users'] });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Update failed');
    }
  };

  return (
    <DashboardShell allowedRoles={['admin']} title="Admin Dashboard" navItems={adminNav}>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-white">User Management</h1>
        <input
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2 text-sm text-white"
        />
      </div>

      <div className="mt-6 space-y-3">
        {users?.map((u) => (
          <div key={u._id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4">
            <div>
              <p className="font-semibold text-white">{u.name}</p>
              <p className="text-xs text-zinc-400">{u.email} · Role: {u.role} · Status: {u.status}</p>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={u.role}
                onChange={(e) => updateUser(u._id, { role: e.target.value })}
                className="rounded-lg border border-zinc-700 bg-zinc-950 px-2.5 py-1.5 text-xs text-white"
              >
                <option value="buyer">Buyer</option>
                <option value="seller">Seller</option>
                <option value="admin">Admin</option>
              </select>
              <button
                onClick={() => updateUser(u._id, { status: u.status === 'active' ? 'blocked' : 'active' })}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                  u.status === 'active'
                    ? 'border border-rose-500/30 text-rose-400 hover:bg-rose-500/10'
                    : 'border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10'
                }`}
              >
                {u.status === 'active' ? 'Block' : 'Unblock'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </DashboardShell>
  );
}
