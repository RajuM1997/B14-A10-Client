
'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { DashboardShell } from '@/components/DashboardShell';
import { apiFetch } from '@/lib/api';
import { Category, Product } from '@/types';
import { toast } from 'sonner';

const sellerNav = [
    { href: '/dashboard/seller', label: 'Overview' },
    { href: '/dashboard/seller/products', label: 'My Products' },
    { href: '/dashboard/seller/products/add', label: 'Add Product' },
    { href: '/dashboard/seller/sales', label: 'Sales & Earnings' },
    { href: '/dashboard/seller/reviews', label: 'Reviews' },
];

export default function EditProductPage() {
    const router = useRouter();
    const params = useParams();
    const productId = params.id as string;

    const [name, setName] = useState('');
    const [categoryId, setCategoryId] = useState('');
    const [shortDescription, setShortDescription] = useState('');
    const [fullDescription, setFullDescription] = useState('');
    const [thumbnail, setThumbnail] = useState('');
    const [regularPrice, setRegularPrice] = useState('');
    const [fileType, setFileType] = useState('ZIP');
    const [tags, setTags] = useState('');
    const [digitalFileKey, setDigitalFileKey] = useState('');
    const [fileSize, setFileSize] = useState('');

    const [uploading, setUploading] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [initialized, setInitialized] = useState(false);

    const {
        data: product,
        isLoading: productLoading,
        isError,
    } = useQuery({
        queryKey: ['seller-product', productId],
        queryFn: () => apiFetch<Product>(`/products/seller/single/${productId}`),
        enabled: !!productId,
    });
    const { data: categories } = useQuery({
        queryKey: ['categories'],
        queryFn: () => apiFetch<Category[]>('/categories'),
    });

    // Populate form with existing product data
    useEffect(() => {
        if (product && !initialized) {
            setName(product.name || '');
            setCategoryId(product.categoryId || '');
            setShortDescription(product.shortDescription || '');
            setFullDescription(product.fullDescription || '');
            setThumbnail(product.thumbnail || '');
            setRegularPrice(String(product.regularPrice ?? ''));
            setFileType(product.fileType || 'ZIP');
            setTags(product.tags?.join(', ') || '');
            setDigitalFileKey(product.digitalFileKey || '');
            setFileSize(product.fileSize || '');

            setInitialized(true);
        }
    }, [product, initialized]);

    const handleFileUpload = async (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploading(true);

        try {
            const form = new FormData();
            form.append('file', file);

            const res = await apiFetch<{
                fileKey: string;
                size: string;
            }>('/seller/upload', {
                method: 'POST',
                body: form,
            });

            setDigitalFileKey(res.fileKey);
            setFileSize(res.size);

            toast.success('New digital file uploaded successfully');
        } catch (err) {
            toast.error(
                err instanceof Error ? err.message : 'File upload failed'
            );
        } finally {
            setUploading(false);
            e.target.value = '';
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!digitalFileKey) {
            toast.error('Digital product file is required');
            return;
        }

        if (Number(regularPrice) <= 0) {
            toast.error('Please enter a valid product price');
            return;
        }

        setSubmitting(true);

        try {
            await apiFetch(`/seller/products/${productId}`, {
                method: 'PATCH',
                body: JSON.stringify({
                    name,
                    categoryId,
                    shortDescription,
                    fullDescription,
                    thumbnail,
                    previewImages: [thumbnail],
                    digitalFileKey,
                    regularPrice: Number(regularPrice),
                    tags: tags
                        .split(',')
                        .map((tag) => tag.trim())
                        .filter(Boolean),
                    fileType,
                    fileSize: fileSize || '10 MB',
                }),
            });

            toast.success('Product updated successfully');
            router.push('/dashboard/seller/products');
        } catch (err) {
            toast.error(
                err instanceof Error ? err.message : 'Failed to update product'
            );
        } finally {
            setSubmitting(false);
        }
    };

    if (productLoading) {
        return (
            <DashboardShell
                allowedRoles={['seller', 'admin']}
                title="Seller Dashboard"
                navItems={sellerNav}
            >
                <div className="py-20 text-center text-zinc-400">
                    Loading product information...
                </div>
            </DashboardShell>
        );
    }

    if (isError || !product) {
        return (
            <DashboardShell
                allowedRoles={['seller', 'admin']}
                title="Seller Dashboard"
                navItems={sellerNav}
            >
                <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-6 text-center">
                    <p className="text-rose-400">Product not found or you don't have permission to edit it.</p>
                    <button
                        onClick={() => router.push('/dashboard/seller/products')}
                        className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-sm text-white"
                    >
                        Back to Products
                    </button>
                </div>
            </DashboardShell>
        );
    }

    return (
        <DashboardShell
            allowedRoles={['seller', 'admin']}
            title="Seller Dashboard"
            navItems={sellerNav}
        >
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-bold text-white">
                        Edit Digital Product
                    </h1>
                    <p className="mt-1 text-sm text-zinc-400">
                        Update your product information and digital asset.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => router.push('/dashboard/seller/products')}
                    className="rounded-xl border border-zinc-700 px-4 py-2 text-sm text-zinc-300 hover:bg-zinc-800"
                >
                    Back to Products
                </button>
            </div>

            <form
                onSubmit={handleSubmit}
                className="mt-6 max-w-2xl space-y-5 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6"
            >
                <div>
                    <label className="mb-2 block text-sm font-medium text-zinc-300">
                        Product Name
                    </label>
                    <input
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Product Name"
                        className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white"
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium text-zinc-300">
                        Category
                    </label>
                    <select
                        required
                        value={categoryId}
                        onChange={(e) => setCategoryId(e.target.value)}
                        className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white"
                    >
                        <option value="">Select Category</option>
                        {categories?.map((category) => (
                            <option key={category._id} value={category._id}>
                                {category.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium text-zinc-300">
                        Short Description
                    </label>
                    <input
                        required
                        value={shortDescription}
                        onChange={(e) => setShortDescription(e.target.value)}
                        placeholder="Short Description"
                        className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white"
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium text-zinc-300">
                        Full Description
                    </label>
                    <textarea
                        required
                        rows={5}
                        value={fullDescription}
                        onChange={(e) => setFullDescription(e.target.value)}
                        placeholder="Full Description"
                        className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white"
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium text-zinc-300">
                        Thumbnail Image URL
                    </label>
                    <input
                        required
                        type="url"
                        value={thumbnail}
                        onChange={(e) => setThumbnail(e.target.value)}
                        placeholder="Thumbnail Image URL"
                        className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white"
                    />

                    {thumbnail && (
                        <img
                            src={thumbnail}
                            alt="Product thumbnail preview"
                            className="mt-3 h-32 w-48 rounded-xl border border-zinc-700 object-cover"
                        />
                    )}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                        <label className="mb-2 block text-sm font-medium text-zinc-300">
                            Regular Price ($)
                        </label>
                        <input
                            required
                            type="number"
                            min="0.01"
                            step="0.01"
                            value={regularPrice}
                            onChange={(e) => setRegularPrice(e.target.value)}
                            placeholder="Price ($)"
                            className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-zinc-300">
                            File Type
                        </label>
                        <input
                            required
                            value={fileType}
                            onChange={(e) => setFileType(e.target.value)}
                            placeholder="e.g. FIG, ZIP, PDF"
                            className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white"
                        />
                    </div>
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium text-zinc-300">
                        Tags
                    </label>
                    <input
                        required
                        value={tags}
                        onChange={(e) => setTags(e.target.value)}
                        placeholder="Tags (comma separated)"
                        className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white"
                    />
                </div>

                <div className="rounded-xl border border-zinc-700 bg-zinc-950 p-4">
                    <label className="block text-sm font-medium text-zinc-300">
                        Digital Product File (Private Storage)
                    </label>

                    <p className="mt-1 text-xs text-zinc-500">
                        Upload a new file only if you want to replace the existing one.
                    </p>

                    {digitalFileKey && (
                        <div className="mt-3 rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-3">
                            <p className="text-xs font-medium text-emerald-400">
                                Current file is available
                            </p>
                            <p className="mt-1 break-all text-xs text-zinc-400">
                                {digitalFileKey}
                            </p>
                            {fileSize && (
                                <p className="mt-1 text-xs text-zinc-500">
                                    File size: {fileSize}
                                </p>
                            )}
                        </div>
                    )}

                    <input
                        type="file"
                        onChange={handleFileUpload}
                        disabled={uploading}
                        className="mt-3 block w-full text-sm text-zinc-400 file:mr-4 file:rounded-lg file:border-0 file:bg-indigo-600 file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-indigo-700"
                    />

                    {uploading && (
                        <p className="mt-2 text-xs text-indigo-400">
                            Uploading new file...
                        </p>
                    )}
                </div>

                <div className="flex flex-wrap gap-3 border-t border-zinc-800 pt-5">
                    <button
                        type="submit"
                        disabled={submitting || uploading}
                        className="rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {submitting ? 'Updating...' : 'Update Product'}
                    </button>

                    <button
                        type="button"
                        onClick={() => router.push('/dashboard/seller/products')}
                        className="rounded-xl border border-zinc-700 px-6 py-2.5 text-sm font-semibold text-zinc-300 hover:bg-zinc-800"
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </DashboardShell>
    );
}
