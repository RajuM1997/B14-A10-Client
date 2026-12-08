'use client';

import { useState } from 'react';
import { DashboardShell } from '@/components/DashboardShell';
import { useApp } from '@/providers/AppProviders';
import { apiFetch } from '@/lib/api';
import { toast } from 'sonner';

const buyerNav = [
  { href: '/dashboard/buyer', label: 'Overview' },
  { href: '/dashboard/buyer/purchases', label: 'My Purchases' },
  { href: '/dashboard/buyer/downloads', label: 'My Downloads' },
  { href: '/dashboard/buyer/reviews', label: 'My Reviews' },
  { href: '/dashboard/buyer/profile', label: 'Profile' },
];

export default function BuyerProfilePage() {
  const { user, refreshUser } = useApp();
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await apiFetch('/users/me', {
        method: 'PATCH',
        body: JSON.stringify({ name, phone, bio }),
      });
      await refreshUser();
      toast.success('Profile updated');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Update failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <DashboardShell allowedRoles={['buyer', 'seller', 'admin']} title="Buyer Dashboard" navItems={buyerNav}>
      <h1 className="text-2xl font-bold text-white">Profile Settings</h1>
      <form onSubmit={handleSave} className="mt-6 max-w-xl space-y-4 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
        <div>
          <label className="text-xs text-zinc-400">Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white" />
        </div>
        <div>
          <label className="text-xs text-zinc-400">Phone</label>
          <input value={phone} onChange={(e) => setPhone(e.target.value)} className="mt-1 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white" />
        </div>
        <div>
          <label className="text-xs text-zinc-400">Bio</label>
          <textarea rows={3} value={bio} onChange={(e) => setBio(e.target.value)} className="mt-1 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white" />
        </div>
        <button type="submit" disabled={saving} className="rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white">
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </DashboardShell>
  );
}
