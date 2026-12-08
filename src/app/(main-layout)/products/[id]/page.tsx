'use client';

import { useParams, useRouter } from 'next/navigation';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { Star, Zap, FileText, HardDrive } from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { Product } from '@/types';
import { useApp } from '@/providers/AppProviders';
import { toast } from 'sonner';

interface ProductDetailsResponse {
  product: Product;
  seller: { name: string; storeName?: string; storeDescription?: string; image?: string } | null;
  reviews: Array<{
    _id: string;
    rating: number;
    comment: string;
    buyerName?: string;
    createdAt: string;
  }>;
}

export default function ProductDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const qc = useQueryClient();
  const { user } = useApp();
  const [buying, setBuying] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  const { data, isLoading, error } = useQuery({
    queryKey: ['product', id],
    queryFn: () => apiFetch<ProductDetailsResponse>(`/products/${id}`),
  });

  if (isLoading) {
    return <div className="mx-auto max-w-6xl px-4 py-16"><div className="h-96 animate-pulse rounded-2xl bg-zinc-900" /></div>;
  }

  if (error || !data) {
    return <div className="mx-auto max-w-6xl px-4 py-16 text-center text-rose-400">Product not found.</div>;
  }

  const { product, seller, reviews } = data;
  const hasDiscount = product.discountPrice !== undefined && product.discountPrice < product.regularPrice;
  const price = hasDiscount ? product.discountPrice! : product.regularPrice;

  const handleBuyNow = async () => {
    if (!user) {
      router.push(`/login?redirect=/products/${product._id}`);
      return;
    }
    setBuying(true);
    try {
      const res = await apiFetch<{ checkoutUrl: string }>('/orders/checkout', {
        method: 'POST',
        body: JSON.stringify({
          productIds: [product._id],
          gateway: 'sslcommerz',
        }),
      });
      window.location.href = res.checkoutUrl;
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Checkout failed');
      setBuying(false);
    }
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingReview(true);
    try {
      await apiFetch('/reviews', {
        method: 'POST',
        body: JSON.stringify({ productId: product._id, rating, comment }),
      });
      toast.success('Review submitted!');
      setComment('');
      qc.invalidateQueries({ queryKey: ['product', id] });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Could not submit review');
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">
            <img src={product.thumbnail} alt={product.name} className="w-full object-cover" />
          </div>
          {product.previewImages?.length > 0 && (
            <div className="grid grid-cols-3 gap-3">
              {product.previewImages.map((img, i) => (
                <img key={i} src={img} alt="Preview" className="h-24 w-full rounded-xl border border-zinc-800 object-cover" />
              ))}
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div>
            <span className="rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-400">
              {product.categoryName || 'Digital Asset'}
            </span>
            <h1 className="mt-3 text-3xl font-bold text-white">{product.name}</h1>
            <div className="mt-2 flex items-center gap-4 text-sm text-zinc-400">
              <span className="flex items-center gap-1 text-amber-400">
                <Star className="h-4 w-4 fill-amber-400" />
                {product.rating.toFixed(1)} ({product.reviewCount} reviews)
              </span>
              <span>{product.totalSales} sales</span>
            </div>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-extrabold text-white">${price?.toFixed(2)}</span>
            {hasDiscount && (
              <span className="text-lg text-zinc-500 line-through">${product.regularPrice.toFixed(2)}</span>
            )}
          </div>

          <p className="text-sm leading-relaxed text-zinc-300">{product.fullDescription}</p>

          <div className="grid grid-cols-2 gap-3 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4 text-sm">
            <div className="flex items-center gap-2 text-zinc-300">
              <FileText className="h-4 w-4 text-indigo-400" />
              Format: {product.fileType}
            </div>
            <div className="flex items-center gap-2 text-zinc-300">
              <HardDrive className="h-4 w-4 text-indigo-400" />
              Size: {product.fileSize}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {product.tags.map((t) => (
              <span key={t} className="rounded-lg border border-zinc-800 bg-zinc-900 px-2.5 py-1 text-xs text-zinc-400">
                #{t}
              </span>
            ))}
          </div>

          <div className="flex gap-3 pt-2">
            <button
              onClick={handleBuyNow}
              disabled={buying}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-50"
            >
              <Zap className="h-4 w-4" />
              {buying ? 'Initiating Checkout...' : 'Buy Now'}
            </button>
          </div>

          {seller && (
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-4">
              <p className="text-xs uppercase text-zinc-500">Creator</p>
              <p className="mt-1 font-semibold text-white">{seller.storeName || seller.name}</p>
              {seller.storeDescription && <p className="mt-1 text-xs text-zinc-400">{seller.storeDescription}</p>}
            </div>
          )}
        </div>
      </div>

      {/* Verified Reviews */}
      <section className="mt-16 border-t border-zinc-800 pt-10">
        <h2 className="text-2xl font-bold text-white">Verified Buyer Reviews</h2>

        {user && (
          <form onSubmit={handleReviewSubmit} className="mt-6 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 space-y-3 max-w-xl">
            <p className="text-sm font-medium text-white">Leave a review (verified purchasers only)</p>
            <select
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              className="rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-white"
            >
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>{n} Stars</option>
              ))}
            </select>
            <textarea
              required
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share your experience with this digital asset..."
              className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white"
            />
            <button
              type="submit"
              disabled={submittingReview}
              className="rounded-xl bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
            >
              {submittingReview ? 'Submitting...' : 'Submit Review'}
            </button>
          </form>
        )}

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {reviews.length === 0 ? (
            <p className="text-sm text-zinc-400">No reviews yet.</p>
          ) : (
            reviews.map((r) => (
              <div key={r._id} className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5">
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400" />
                  ))}
                </div>
                <p className="mt-2 text-sm text-zinc-300">{r.comment}</p>
                <p className="mt-3 text-xs text-zinc-500">{r.buyerName || 'Verified Buyer'}</p>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
