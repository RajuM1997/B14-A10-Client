
'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import {
  ChevronDown,
  ChevronUp,
  Eye,
  ReceiptText,
} from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { apiFetch } from '@/lib/api';

const buyerNav = [
  { href: '/dashboard/buyer', label: 'Overview' },
  { href: '/dashboard/buyer/purchases', label: 'My Purchases' },
  { href: '/dashboard/buyer/downloads', label: 'My Downloads' },
  { href: '/dashboard/buyer/reviews', label: 'My Reviews' },
  { href: '/dashboard/buyer/profile', label: 'Profile' },
];

interface OrderItem {
  productId: string;
  name: string;
  thumbnail?: string;
  fileType?: string;
  price: number | null;
}

interface PaymentAudit {
  gateway?: string;
  valId?: string;
  tranId?: string;
  cardType?: string;
  amount?: number;
  currency?: string;
  verifiedAt?: string;
}

interface BuyerOrder {
  _id: string;
  orderNumber: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  totalAmount: number;
  currency: string;
  paymentGateway?: string;
  paymentStatus: string;
  orderStatus: string;
  transactionId?: string;
  paymentSessionId?: string;
  validatedAt?: string;
  paymentAudit?: PaymentAudit;
  createdAt: string;
}

const formatCurrency = (amount: number, currency = 'BDT') =>
  new Intl.NumberFormat('en-BD', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(amount ?? 0);

const formatDate = (date?: string) => {
  if (!date) return 'N/A';

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return 'N/A';

  return parsed.toLocaleString('en-BD', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
};

const statusStyle = (status?: string) => {
  switch (status?.toLowerCase()) {
    case 'paid':
    case 'completed':
    case 'confirmed':
      return 'bg-emerald-500/10 text-emerald-400';

    case 'pending':
      return 'bg-yellow-500/10 text-yellow-400';

    case 'failed':
    case 'cancelled':
    case 'refunded':
      return 'bg-red-500/10 text-red-400';

    default:
      return 'bg-zinc-500/10 text-zinc-400';
  }
};

export default function BuyerPurchasesPage() {
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);

  const { data: orders, isLoading, isError } = useQuery({
    queryKey: ['buyer-orders'],
    queryFn: () => apiFetch<BuyerOrder[]>('/buyer/orders'),
  });

  const toggleDetails = (id: string) => {
    setExpandedOrderId((current) => (current === id ? null : id));
  };

  return (
    <DashboardShell
      allowedRoles={['buyer', 'seller', 'admin']}
      title="Buyer Dashboard"
      navItems={buyerNav}
    >
      <div>
        <h1 className="text-2xl font-bold text-white">My Purchases</h1>
        <p className="mt-1 text-sm text-zinc-400">
          View your purchase history, order status and transaction information.
        </p>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/60">
        {isLoading ? (
          <div className="space-y-4 p-5">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-16 animate-pulse rounded-xl bg-zinc-800"
              />
            ))}
          </div>
        ) : isError ? (
          <p className="p-6 text-sm text-red-400">
            Failed to load your purchases. Please try again.
          </p>
        ) : orders?.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead className="border-b border-zinc-800 bg-zinc-950/60">
                <tr className="text-xs uppercase tracking-wider text-zinc-400">
                  <th className="px-5 py-4">Order ID</th>
                  <th className="px-5 py-4">Purchase Date</th>
                  <th className="px-5 py-4">Products</th>
                  <th className="px-5 py-4">Total Amount</th>
                  <th className="px-5 py-4">Payment</th>
                  <th className="px-5 py-4">Order Status</th>
                  <th className="px-5 py-4 text-right">Details</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-zinc-800">
                {orders.map((order) => {
                  const isExpanded = expandedOrderId === order._id;

                  return (
                    <>
                      <tr key={order._id} className="text-sm">
                        <td className="px-5 py-4 font-medium text-white">
                          #{order.orderNumber}
                        </td>

                        <td className="px-5 py-4 text-zinc-400">
                          {formatDate(order.createdAt)}
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex max-w-[230px] flex-wrap gap-1.5">
                            {order.items.map((item) => (
                              <span
                                key={item.productId}
                                className="rounded-lg border border-zinc-800 bg-zinc-950 px-2 py-1 text-xs text-zinc-300"
                              >
                                {item.name}
                              </span>
                            ))}
                          </div>
                        </td>

                        <td className="whitespace-nowrap px-5 py-4 font-semibold text-white">
                          {formatCurrency(order.totalAmount, order.currency)}
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-medium uppercase ${statusStyle(order.paymentStatus)}`}
                          >
                            {order.paymentStatus}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-medium uppercase ${statusStyle(order.orderStatus)}`}
                          >
                            {order.orderStatus}
                          </span>
                        </td>

                        <td className="px-5 py-4 text-right">
                          <button
                            onClick={() => toggleDetails(order._id)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 px-3 py-2 text-xs font-medium text-zinc-300 transition hover:border-indigo-500 hover:text-white"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            View
                            {isExpanded ? (
                              <ChevronUp className="h-3.5 w-3.5" />
                            ) : (
                              <ChevronDown className="h-3.5 w-3.5" />
                            )}
                          </button>
                        </td>
                      </tr>

                      {isExpanded && (
                        <tr key={`${order._id}-details`}>
                          <td colSpan={7} className="bg-zinc-950/50 p-5">
                            <div className="grid gap-6 md:grid-cols-2">
                              {/* Order Information */}
                              <div>
                                <h3 className="mb-4 flex items-center gap-2 font-semibold text-white">
                                  <ReceiptText className="h-4 w-4 text-indigo-400" />
                                  Order Information
                                </h3>

                                <div className="space-y-3 text-sm">
                                  <div className="flex justify-between gap-3">
                                    <span className="text-zinc-400">Order ID</span>
                                    <span className="text-right text-white">
                                      {order.orderNumber}
                                    </span>
                                  </div>

                                  <div className="flex justify-between gap-3">
                                    <span className="text-zinc-400">Subtotal</span>
                                    <span className="text-white">
                                      {formatCurrency(order.subtotal, order.currency)}
                                    </span>
                                  </div>

                                  <div className="flex justify-between gap-3">
                                    <span className="text-zinc-400">Discount</span>
                                    <span className="text-emerald-400">
                                      -{formatCurrency(order.discount, order.currency)}
                                    </span>
                                  </div>

                                  <div className="flex justify-between gap-3 border-t border-zinc-800 pt-3">
                                    <span className="font-medium text-zinc-300">
                                      Total Paid
                                    </span>
                                    <span className="font-bold text-white">
                                      {formatCurrency(order.totalAmount, order.currency)}
                                    </span>
                                  </div>

                                  <div className="flex justify-between gap-3">
                                    <span className="text-zinc-400">Purchase Date</span>
                                    <span className="text-right text-white">
                                      {formatDate(order.createdAt)}
                                    </span>
                                  </div>
                                </div>
                              </div>

                              {/* Transaction Information */}
                              <div>
                                <h3 className="mb-4 font-semibold text-white">
                                  Transaction Information
                                </h3>

                                <div className="space-y-3 text-sm">
                                  <div className="flex justify-between gap-3">
                                    <span className="text-zinc-400">Gateway</span>
                                    <span className="text-white">
                                      {order.paymentGateway || order.paymentAudit?.gateway || 'N/A'}
                                    </span>
                                  </div>

                                  <div className="flex justify-between gap-3">
                                    <span className="text-zinc-400">Transaction ID</span>
                                    <span className="max-w-[220px] break-all text-right text-white">
                                      {order.transactionId || 'N/A'}
                                    </span>
                                  </div>

                                  <div className="flex justify-between gap-3">
                                    <span className="text-zinc-400">Validation ID</span>
                                    <span className="max-w-[220px] break-all text-right text-white">
                                      {order.paymentAudit?.valId || 'N/A'}
                                    </span>
                                  </div>

                                  <div className="flex justify-between gap-3">
                                    <span className="text-zinc-400">Payment Method</span>
                                    <span className="text-right text-white">
                                      {order.paymentAudit?.cardType || 'N/A'}
                                    </span>
                                  </div>

                                  <div className="flex justify-between gap-3">
                                    <span className="text-zinc-400">Payment Amount</span>
                                    <span className="text-white">
                                      {formatCurrency(
                                        order.paymentAudit?.amount ?? order.totalAmount,
                                        order.paymentAudit?.currency || order.currency
                                      )}
                                    </span>
                                  </div>

                                  <div className="flex justify-between gap-3">
                                    <span className="text-zinc-400">Validated At</span>
                                    <span className="text-right text-white">
                                      {formatDate(
                                        order.validatedAt ||
                                        order.paymentAudit?.verifiedAt
                                      )}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Purchased Products */}
                            <div className="mt-6 border-t border-zinc-800 pt-5">
                              <h3 className="mb-3 font-semibold text-white">
                                Purchased Products
                              </h3>

                              <div className="space-y-3">
                                {order.items.map((item) => (
                                  <div
                                    key={item.productId}
                                    className="flex items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-900 p-3"
                                  >
                                    <div>
                                      <p className="text-sm font-medium text-white">
                                        {item.name}
                                      </p>
                                      <p className="mt-1 text-xs text-zinc-500">
                                        {item.fileType || 'Digital Product'}
                                      </p>
                                    </div>

                                    <span className="whitespace-nowrap text-sm text-zinc-300">
                                      {item.price == null
                                        ? 'N/A'
                                        : formatCurrency(item.price, order.currency)}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="p-8 text-center text-sm text-zinc-400">
            No purchases yet.
          </p>
        )}
      </div>
    </DashboardShell>
  );
}
