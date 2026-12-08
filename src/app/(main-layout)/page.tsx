'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import {
  Search,
  Sparkles,
  ShieldCheck,
  Zap,
  Download,
  Star,
  ArrowRight,
  Layers,
  Code2,
  Palette,
} from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { Product } from '@/types';
import { ProductCard } from '@/components/ProductCard';

interface HighlightsResponse {
  featured: Product[];
  trending: Product[];
  creators: Array<{
    _id: string;
    name: string;
    storeName?: string;
    image?: string;
    productCount: number;
    totalSales: number;
  }>;
  recentReviews: Array<{
    _id: string;
    rating: number;
    comment: string;
    buyerName?: string;
    productName?: string;
  }>;
}

interface AIResponse {
  summary: string;
  source: string;
  recommendations: Array<{
    productId: string;
    name: string;
    reason: string;
    price: number;
    thumbnail: string;
    categoryName?: string;
    rating: number;
  }>;
}

export default function HomePage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [aiQuery, setAiQuery] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState<AIResponse | null>(null);
  const [aiError, setAiError] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['home-highlights'],
    queryFn: () => apiFetch<HighlightsResponse>('/products/highlights'),
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/explore?search=${encodeURIComponent(searchQuery.trim())}`);
  };

  const handleAiRecommend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuery.trim()) return;
    setAiLoading(true);
    setAiError('');
    try {
      const res = await apiFetch<AIResponse>('/ai/recommend', {
        method: 'POST',
        body: JSON.stringify({ query: aiQuery.trim() }),
      });
      setAiResult(res);
    } catch (err) {
      setAiError(err instanceof Error ? err.message : 'Failed to get AI recommendations');
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="space-y-20 pb-20">
      {/* 1. Hero / Banner */}
      <section className="relative overflow-hidden border-b border-zinc-800 bg-gradient-to-b from-indigo-950/40 via-zinc-950 to-zinc-950 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-medium text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" />
              Curated Digital Assets for Modern Builders
            </span>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
              Ship Faster with Premium <span className="text-indigo-400">Digital Products</span>
            </h1>
            <p className="mt-5 text-base text-zinc-400 sm:text-lg">
              Discover verified UI kits, Next.js templates, 3D assets, and design systems crafted by independent creators.
            </p>

            <form onSubmit={handleSearch} className="mt-8 flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by product name, Figma, React, 3D..."
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-900 py-3.5 pl-11 pr-4 text-sm text-white placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white hover:bg-indigo-500"
              >
                Explore Products
              </button>
            </form>

            <div className="mt-10 grid grid-cols-3 gap-4 text-left">
              {[
                { icon: Layers, label: 'UI Kits & Figma', desc: 'Design systems' },
                { icon: Code2, label: 'Code Templates', desc: 'Next.js & SaaS' },
                { icon: Palette, label: '3D & Icons', desc: 'Ready to export' },
              ].map((item) => (
                <div key={item.label} className="rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-4">
                  <item.icon className="h-5 w-5 text-indigo-400" />
                  <p className="mt-2 text-sm font-semibold text-white">{item.label}</p>
                  <p className="text-xs text-zinc-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. AI Product Advisor */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="rounded-2xl border border-indigo-500/30 bg-zinc-900/70 p-6 sm:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="flex items-center gap-2 text-xl font-bold text-white">
                <Sparkles className="h-5 w-5 text-indigo-400" />
                AI Asset Finder
              </h2>
              <p className="mt-1 text-sm text-zinc-400">
                Describe what you are building and our AI will recommend matching PixelMart assets.
              </p>
            </div>
            <form onSubmit={handleAiRecommend} className="flex w-full max-w-xl gap-2">
              <input
                type="text"
                value={aiQuery}
                onChange={(e) => setAiQuery(e.target.value)}
                placeholder="e.g. I need a dark mode SaaS dashboard UI kit in Figma"
                className="flex-1 rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none"
              />
              <button
                type="submit"
                disabled={aiLoading}
                className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-500 disabled:opacity-50"
              >
                {aiLoading ? 'Thinking...' : 'Ask AI'}
              </button>
            </form>
          </div>

          {aiError && <p className="mt-4 text-sm text-rose-400">{aiError}</p>}

          {aiResult && (
            <div className="mt-6 space-y-4 border-t border-zinc-800 pt-6">
              <p className="text-sm text-indigo-300">{aiResult.summary}</p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {aiResult.recommendations.map((rec) => (
                  <Link
                    key={rec.productId}
                    href={`/products/${rec.productId}`}
                    className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 hover:border-indigo-500/50"
                  >
                    <p className="font-semibold text-white">{rec.name}</p>
                    <p className="mt-1 text-xs text-zinc-400">{rec.reason}</p>
                    <p className="mt-3 text-sm font-bold text-indigo-400">${rec.price.toFixed(2)}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. Featured Products (6) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white">Featured Products</h2>
            <p className="mt-1 text-sm text-zinc-400">Hand-picked approved assets ready for instant download.</p>
          </div>
          <Link href="/explore" className="flex items-center gap-1 text-sm font-medium text-indigo-400 hover:text-indigo-300">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {isLoading ? (
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-80 animate-pulse rounded-2xl bg-zinc-900" />
            ))}
          </div>
        ) : data?.featured?.length ? (
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.featured.slice(0, 6).map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-10 text-center text-sm text-zinc-400">
            No approved products yet. Sellers can submit products from their dashboard.
          </div>
        )}
      </section>

      {/* 4. Trending Products */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="text-2xl font-bold text-white">Trending Now</h2>
        <p className="mt-1 text-sm text-zinc-400">Most popular assets based on verified sales.</p>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data?.trending?.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      </section>

      {/* 5. Featured Creators */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="text-2xl font-bold text-white">Featured Creators</h2>
        <p className="mt-1 text-sm text-zinc-400">Top studios and independent designers on PixelMart.</p>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {data?.creators?.map((c) => (
            <div key={c._id} className="flex items-center gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-600/20 text-lg font-bold text-indigo-400">
                {c.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="font-semibold text-white">{c.storeName || c.name}</p>
                <p className="text-xs text-zinc-400">{c.productCount} published products</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Why Choose PixelMart */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="text-2xl font-bold text-white">Why Choose PixelMart</h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: 'Verified Quality & Security',
              desc: 'Every product is reviewed by admins before publishing, with secure Stripe checkout.',
            },
            {
              icon: Download,
              title: 'Protected Instant Downloads',
              desc: 'Short-lived signed download links ensure only verified buyers access your digital files.',
            },
            {
              icon: Zap,
              title: '90% Creator Revenue Share',
              desc: 'Creators keep 90% of every sale with transparent analytics and real-time earnings.',
            },
          ].map((item) => (
            <div key={item.title} className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
              <item.icon className="h-6 w-6 text-indigo-400" />
              <h3 className="mt-4 text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm text-zinc-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Customer Reviews */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="text-2xl font-bold text-white">Verified Customer Reviews</h2>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {data?.recentReviews?.map((r) => (
            <div key={r._id} className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
              <div className="flex items-center gap-1 text-amber-400">
                {Array.from({ length: r.rating }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-amber-400" />
                ))}
              </div>
              <p className="mt-3 text-sm text-zinc-300">&ldquo;{r.comment}&rdquo;</p>
              <p className="mt-4 text-xs font-medium text-zinc-400">
                {r.buyerName || 'Verified Buyer'} · {r.productName || 'Digital Asset'}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Become a Seller CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-r from-indigo-950/60 to-zinc-900 p-8 sm:p-12">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h2 className="text-2xl font-bold text-white sm:text-3xl">Ready to sell your digital creations?</h2>
              <p className="mt-2 text-sm text-zinc-300">
                Join PixelMart as a creator, upload your templates or UI kits, and earn 90% on every sale.
              </p>
            </div>
            <Link
              href="/become-seller"
              className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-500"
            >
              Become a Seller
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
