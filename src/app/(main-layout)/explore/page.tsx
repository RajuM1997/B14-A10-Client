'use client';

import { Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { apiFetch } from '@/lib/api';
import { Category, Product } from '@/types';
import { ProductCard } from '@/components/ProductCard';
import { Search } from 'lucide-react';

interface ExploreResult {
  products: Product[];
  totalCount: number;
  currentPage: number;
  totalPages: number;
  pageSize: number;
}

function ExploreContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || '';
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';
  const rating = searchParams.get('rating') || '';
  const fileType = searchParams.get('fileType') || '';
  const sort = searchParams.get('sort') || 'recent';
  const page = searchParams.get('page') || '1';

  const updateParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    if (key !== 'page') params.set('page', '1');
    router.push(`/explore?${params.toString()}`);
  };

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: () => apiFetch<Category[]>('/categories'),
  });

  const { data, isLoading } = useQuery({
    queryKey: ['explore', search, category, minPrice, maxPrice, rating, fileType, sort, page],
    queryFn: () =>
      apiFetch<ExploreResult>(`/products/explore?${searchParams.toString()}`),
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Explore Digital Products</h1>
          <p className="mt-1 text-sm text-zinc-400">
            {data ? `${data.totalCount} approved assets available` : 'Loading catalog...'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              defaultValue={search}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  updateParam('search', (e.target as HTMLInputElement).value);
                }
              }}
              placeholder="Search assets..."
              className="rounded-xl border border-zinc-800 bg-zinc-900 py-2 pl-9 pr-4 text-sm text-white focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <select
            value={sort}
            onChange={(e) => updateParam('sort', e.target.value)}
            className="rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-white"
          >
            <option value="recent">Recently Added</option>
            <option value="best_selling">Best Selling</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-4">
        <aside className="space-y-5 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 h-fit">
          <div>
            <label className="text-xs font-semibold uppercase text-zinc-400">Category</label>
            <select
              value={category}
              onChange={(e) => updateParam('category', e.target.value)}
              className="mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-white"
            >
              <option value="">All Categories</option>
              {categories?.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs font-semibold uppercase text-zinc-400">Min $</label>
              <input
                type="number"
                value={minPrice}
                onChange={(e) => updateParam('minPrice', e.target.value)}
                className="mt-1 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase text-zinc-400">Max $</label>
              <input
                type="number"
                value={maxPrice}
                onChange={(e) => updateParam('maxPrice', e.target.value)}
                className="mt-1 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-white"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold uppercase text-zinc-400">Min Rating</label>
            <select
              value={rating}
              onChange={(e) => updateParam('rating', e.target.value)}
              className="mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-white"
            >
              <option value="">Any Rating</option>
              <option value="4">4★ & above</option>
              <option value="3">3★ & above</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold uppercase text-zinc-400">File Type</label>
            <select
              value={fileType}
              onChange={(e) => updateParam('fileType', e.target.value)}
              className="mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-white"
            >
              <option value="">All Types</option>
              <option value="FIG">Figma (FIG)</option>
              <option value="ZIP">Code / Archive (ZIP)</option>
              <option value="PDF">E-Book / Guide (PDF)</option>
              <option value="BLEND">3D Blender (BLEND)</option>
            </select>
          </div>

          <button
            onClick={() => router.push('/explore')}
            className="w-full rounded-xl border border-zinc-700 py-2 text-xs font-medium text-zinc-300 hover:bg-zinc-800"
          >
            Reset Filters
          </button>
        </aside>

        <div className="lg:col-span-3">
          {isLoading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-80 animate-pulse rounded-2xl bg-zinc-900" />
              ))}
            </div>
          ) : data?.products.length ? (
            <>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {data.products.map((p) => (
                  <ProductCard key={p._id} product={p} />
                ))}
              </div>

              {data.totalPages > 1 && (
                <div className="mt-10 flex items-center justify-center gap-2">
                  {Array.from({ length: data.totalPages }).map((_, idx) => {
                    const pNum = String(idx + 1);
                    return (
                      <button
                        key={pNum}
                        onClick={() => updateParam('page', pNum)}
                        className={`rounded-lg px-3.5 py-1.5 text-sm font-medium ${
                          String(data.currentPage) === pNum
                            ? 'bg-indigo-600 text-white'
                            : 'border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white'
                        }`}
                      >
                        {pNum}
                      </button>
                    );
                  })}
                </div>
              )}
            </>
          ) : (
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-12 text-center text-sm text-zinc-400">
              No products matched your filters.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-10 text-zinc-400">Loading...</div>}>
      <ExploreContent />
    </Suspense>
  );
}
