'use client';

import Link from 'next/link';
import { Star, ArrowRight, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { Product } from '@/types';
import { useApp } from '@/providers/AppProviders';

export function ProductCard({ product }: { product: Product }) {
  const { wishlist, toggleWishlist } = useApp();
  const hasDiscount = product.discountPrice !== undefined && product.discountPrice < product.regularPrice;
  const price = hasDiscount ? product.discountPrice! : product.regularPrice;
  const isWished = wishlist.includes(product._id);

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-xs transition-colors hover:border-indigo-500/50"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--surface-muted)]">
        <Link href={`/products/${product._id}`} className="block h-full w-full">
          <img
            src={product.thumbnail}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </Link>
        <span className="absolute left-3 top-3 rounded-full bg-zinc-950/75 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">
          {product.fileType}
        </span>
        <button
          onClick={() => toggleWishlist(product._id)}
          aria-label="Toggle wishlist"
          className="absolute right-3 top-3 rounded-full bg-zinc-950/75 p-1.5 text-white backdrop-blur transition hover:scale-110"
        >
          <Heart className={`h-3.5 w-3.5 ${isWished ? 'fill-rose-500 text-rose-500' : 'text-white'}`} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between text-xs text-[var(--muted)]">
          <span className="rounded-md bg-[var(--surface-muted)] px-2 py-0.5 font-medium">
            {product.categoryName || 'Digital Asset'}
          </span>
          <span className="flex items-center gap-1 font-medium text-amber-500">
            <Star className="h-3.5 w-3.5 fill-amber-500" />
            {product.rating.toFixed(1)}
            <span className="text-[var(--muted)]">({product.reviewCount})</span>
          </span>
        </div>

        <Link
          href={`/products/${product._id}`}
          className="mt-2.5 line-clamp-1 text-base font-semibold text-[var(--text)] group-hover:text-indigo-500"
        >
          {product.name}
        </Link>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--muted)]">{product.shortDescription}</p>

        <div className="mt-auto flex items-center justify-between border-t border-[var(--border)] pt-3.5 mt-4">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-[var(--text)]">${price?.toFixed(2)}</span>
            {hasDiscount && (
              <span className="text-xs text-[var(--muted)] line-through">${product.regularPrice.toFixed(2)}</span>
            )}
          </div>

          <Link
            href={`/products/${product._id}`}
            className="flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-500"
          >
            View
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
