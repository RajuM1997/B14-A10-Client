'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { DashboardShell } from '@/components/DashboardShell';
import { apiFetch } from '@/lib/api';
import { Category } from '@/types';
import { toast } from 'sonner';

const sellerNav = [
  { href: '/dashboard/seller', label: 'Overview' },
  { href: '/dashboard/seller/products', label: 'My Products' },
  { href: '/dashboard/seller/products/add', label: 'Add Product' },
  { href: '/dashboard/seller/sales', label: 'Sales & Earnings' },
  { href: '/dashboard/seller/reviews', label: 'Reviews' },
];

export default function AddProductPage() {
  const router = useRouter();
  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: () => apiFetch<Category[]>('/categories'),
  });

  const [name, setName] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [fullDescription, setFullDescription] = useState('');
  const [thumbnail, setThumbnail] = useState('');
  const [regularPrice, setRegularPrice] = useState('29');
  const [fileType, setFileType] = useState('ZIP');
  const [tags, setTags] = useState('ui-kit, nextjs');
  const [digitalFileKey, setDigitalFileKey] = useState('');
  const [fileSize, setFileSize] = useState('');
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const form = new FormData();
      form.append('file', file);
      const res = await apiFetch<{ fileKey: string; size: string }>('/seller/upload', {
        method: 'POST',
        body: form,
      });
      setDigitalFileKey(res.fileKey);
      setFileSize(res.size);
      toast.success('Digital asset uploaded securely');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!digitalFileKey) {
      toast.error('Please upload the digital product file first');
      return;
    }
    setSubmitting(true);
    try {
      await apiFetch('/seller/products', {
        method: 'POST',
        body: JSON.stringify({
          name,
          categoryId,
          shortDescription,
          fullDescription,
          thumbnail,
          previewImages: [thumbnail],
          digitalFileKey,
          regularPrice: Number(regularPrice),
          tags: tags.split(',').map((t) => t.trim()).filter(Boolean),
          fileType,
          fileSize: fileSize || '10 MB',
        }),
      });
      toast.success('Product submitted for admin approval');
      router.push('/dashboard/seller/products');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to create product');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DashboardShell allowedRoles={['seller', 'admin']} title="Seller Dashboard" navItems={sellerNav}>
      <h1 className="text-2xl font-bold text-white">Add Digital Product</h1>
      <form onSubmit={handleSubmit} className="mt-6 max-w-2xl space-y-4 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
        <input required placeholder="Product Name" value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white" />
        <select required value={categoryId} onChange={(e) => setCategoryId(e.target.value)} className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white">
          <option value="">Select Category</option>
          {categories?.map((c) => (
            <option key={c._id} value={c._id}>{c.name}</option>
          ))}
        </select>
        <input required placeholder="Short Description" value={shortDescription} onChange={(e) => setShortDescription(e.target.value)} className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white" />
        <textarea required rows={4} placeholder="Full Description" value={fullDescription} onChange={(e) => setFullDescription(e.target.value)} className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white" />
        <input required type="url" placeholder="Thumbnail Image URL" value={thumbnail} onChange={(e) => setThumbnail(e.target.value)} className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white" />

        <div className="grid grid-cols-2 gap-4">
          <input required type="number" step="0.01" placeholder="Price ($)" value={regularPrice} onChange={(e) => setRegularPrice(e.target.value)} className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white" />
          <input required placeholder="File Type (e.g. FIG, ZIP)" value={fileType} onChange={(e) => setFileType(e.target.value)} className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white" />
        </div>

        <input required placeholder="Tags (comma separated)" value={tags} onChange={(e) => setTags(e.target.value)} className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white" />

        <div>
          <label className="text-xs font-medium text-zinc-300">Digital Product File (Private Storage)</label>
          <input type="file" onChange={handleFileUpload} className="mt-1 block w-full text-sm text-zinc-400" />
          {uploading && <p className="mt-1 text-xs text-indigo-400">Uploading...</p>}
          {digitalFileKey && <p className="mt-1 text-xs text-emerald-400">Uploaded: {digitalFileKey} ({fileSize})</p>}
        </div>

        <button type="submit" disabled={submitting} className="rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white">
          {submitting ? 'Submitting...' : 'Submit Product'}
        </button>
      </form>
    </DashboardShell>
  );
}
