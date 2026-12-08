
'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Download, FileArchive } from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { apiFetch } from '@/lib/api';
import { toast } from 'sonner';

const buyerNav = [
  { href: '/dashboard/buyer', label: 'Overview' },
  { href: '/dashboard/buyer/purchases', label: 'My Purchases' },
  { href: '/dashboard/buyer/downloads', label: 'My Downloads' },
  { href: '/dashboard/buyer/reviews', label: 'My Reviews' },
  { href: '/dashboard/buyer/profile', label: 'Profile' },
];

interface DownloadItem {
  orderId: string;
  orderNumber: string;
  productId: string;
  name: string;
  thumbnail: string;
  fileType: string;
  purchasedAt: string;
}

const formatDate = (date?: string) => {
  if (!date) return 'N/A';

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return 'N/A';

  return parsed.toLocaleDateString('en-BD', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export default function BuyerDownloadsPage() {
  const [downloadingProductId, setDownloadingProductId] =
    useState<string | null>(null);

  const { data: downloads, isLoading, isError } = useQuery({
    queryKey: ['buyer-downloads'],
    queryFn: () => apiFetch<DownloadItem[]>('/buyer/downloads'),
  });

  const handleDownload = async (productId: string) => {
    try {
      setDownloadingProductId(productId);

      const res = await apiFetch<{ downloadUrl: string }>(
        `/buyer/downloads/${productId}/sign`
      );

      if (!res.downloadUrl) {
        throw new Error('Download URL was not generated.');
      }

      const apiRoot = (
        process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'
      ).replace(/\/api$/, '');

      const downloadUrl = res.downloadUrl.startsWith('http')
        ? res.downloadUrl
        : `${apiRoot}${res.downloadUrl}`;

      window.open(downloadUrl, '_blank', 'noopener,noreferrer');

    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : 'Download failed'
      );
    } finally {
      setDownloadingProductId(null);
    }
  };

  return (
    <DashboardShell
      allowedRoles={['buyer', 'seller', 'admin']}
      title="Buyer Dashboard"
      navItems={buyerNav}
    >
      <div>
        <h1 className="text-2xl font-bold text-white">My Downloads</h1>

        <p className="mt-1 text-sm text-zinc-400">
          Protected short-lived download links for your verified purchases.
        </p>
      </div>

      <div className="mt-6 space-y-4">
        {isLoading ? (
          [1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-24 animate-pulse rounded-2xl bg-zinc-900"
            />
          ))
        ) : isError ? (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
            <p className="text-sm text-red-400">
              Failed to load your downloads. Please try again.
            </p>
          </div>
        ) : downloads?.length ? (
          downloads.map((d) => (
            <div
              key={`${d.orderId}-${d.productId}`}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4 sm:flex-row sm:items-center"
            >
              <div className="flex min-w-0 items-center gap-4">
                <img
                  src={d.thumbnail}
                  alt={d.name}
                  className="h-14 w-20 shrink-0 rounded-xl object-cover"
                />

                <div className="min-w-0">
                  <p className="truncate font-semibold text-white">
                    {d.name}
                  </p>

                  <p className="mt-1 text-xs text-zinc-400">
                    {d.fileType} · Order #{d.orderNumber}
                  </p>

                  <p className="mt-1 text-xs text-zinc-500">
                    Purchased: {formatDate(d.purchasedAt)}
                  </p>
                </div>
              </div>

              <button
                onClick={() => handleDownload(d.productId)}
                disabled={downloadingProductId === d.productId}
                className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {downloadingProductId === d.productId ? (
                  <>
                    <FileArchive className="h-4 w-4 animate-pulse" />
                    Preparing...
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" />
                    Download
                  </>
                )}
              </button>
            </div>
          ))
        ) : (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-8 text-center">
            <Download className="mx-auto h-8 w-8 text-zinc-600" />

            <p className="mt-3 text-sm text-zinc-400">
              No downloadable products yet.
            </p>
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
