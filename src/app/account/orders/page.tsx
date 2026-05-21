'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Package,
  Truck,
  CheckCircle2,
  XCircle,
  Clock,
  ExternalLink,
  Copy,
  ChevronDown,
  ChevronUp,
  MapPin,
} from 'lucide-react';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { SectionHeader } from '@/components/dashboard/section-header';
import { BadgeStatus } from '@/components/dashboard/badge-status';
import { mockOrders } from '@/lib/dashboard-data';
import type { DashOrder } from '@/lib/dashboard-data';
import { formatCurrency, formatDate } from '@/lib/format';
import type { OrderStatus } from '@prisma/client';

/* ─── Types ───────────────────────────────────────────────────────────────── */

type FilterTab = 'ALL' | 'ACTIVE' | 'COMPLETED' | 'CANCELED';

const TABS: { label: string; value: FilterTab }[] = [
  { label: 'All', value: 'ALL' },
  { label: 'Active', value: 'ACTIVE' },
  { label: 'Completed', value: 'COMPLETED' },
  { label: 'Canceled', value: 'CANCELED' },
];

function matchesFilter(order: DashOrder, tab: FilterTab): boolean {
  if (tab === 'ALL') return true;
  if (tab === 'ACTIVE') return order.status === 'PENDING' || order.status === 'PAID' || order.status === 'SHIPPED';
  if (tab === 'COMPLETED') return order.status === 'COMPLETED';
  if (tab === 'CANCELED') return order.status === 'CANCELED' || order.status === 'REFUNDED';
  return true;
}

/* ─── Tracking Timeline ───────────────────────────────────────────────────── */

type TrackingStep = {
  label: string;
  icon: React.ElementType;
  done: boolean;
  active: boolean;
};

function TrackingTimeline({ status }: { status: OrderStatus }) {
  const steps: TrackingStep[] = [
    {
      label: 'Order Placed',
      icon: Package,
      done: true,
      active: false,
    },
    {
      label: 'Payment Confirmed',
      icon: CheckCircle2,
      done: status !== 'PENDING',
      active: status === 'PAID',
    },
    {
      label: 'Shipped',
      icon: Truck,
      done: status === 'SHIPPED' || status === 'COMPLETED',
      active: status === 'SHIPPED',
    },
    {
      label: 'Delivered',
      icon: CheckCircle2,
      done: status === 'COMPLETED',
      active: false,
    },
  ];

  return (
    <div className="relative flex items-center gap-0">
      {steps.map((step, i) => {
        const Icon = step.icon;
        const isLast = i === steps.length - 1;
        return (
          <div key={step.label} className="flex flex-1 flex-col items-center">
            <div className="relative flex w-full items-center">
              {/* Connector left */}
              {i > 0 && (
                <div
                  className={`h-0.5 flex-1 transition-all duration-700 ${
                    step.done
                      ? 'bg-gradient-to-r from-violet-500 to-fuchsia-500'
                      : 'bg-border/40'
                  }`}
                />
              )}

              {/* Step dot */}
              <div className="relative shrink-0">
                {step.active ? (
                  <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 shadow-lg shadow-violet-500/30">
                    <Icon className="h-4 w-4 text-white" />
                    {/* Pulse ring */}
                    <span className="absolute inset-0 rounded-full animate-ping bg-violet-500/40" />
                  </div>
                ) : step.done ? (
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500">
                    <Icon className="h-4 w-4 text-white" />
                  </div>
                ) : (
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-border/50 bg-card">
                    <Icon className="h-4 w-4 text-foreground/25" />
                  </div>
                )}
              </div>

              {/* Connector right */}
              {!isLast && (
                <div
                  className={`h-0.5 flex-1 transition-all duration-700 ${
                    steps[i + 1].done
                      ? 'bg-gradient-to-r from-fuchsia-500 to-violet-500'
                      : 'bg-border/40'
                  }`}
                />
              )}
            </div>

            <p
              className={`mt-2 text-center text-[10px] font-semibold leading-tight ${
                step.done || step.active ? 'text-foreground/70' : 'text-foreground/25'
              }`}
            >
              {step.label}
            </p>
          </div>
        );
      })}
    </div>
  );
}

/* ─── Order Card ──────────────────────────────────────────────────────────── */

function OrderCard({ order, index }: { order: DashOrder; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  function handleCopyTracking() {
    if (!order.tracking) return;
    navigator.clipboard.writeText(order.tracking).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  const isShipped =
    order.status === 'SHIPPED' ||
    order.status === 'PAID' ||
    order.status === 'PENDING' ||
    order.status === 'COMPLETED';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.07, ease: 'easeOut' }}
    >
      <Card className="overflow-hidden border-border/60 bg-card/80 backdrop-blur-sm transition-all hover:border-violet-500/25">
        {/* ── Collapsed header ─────────────────────────────────────── */}
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-inset"
          aria-expanded={expanded}
          aria-controls={`order-body-${order.id}`}
        >
          <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
            {/* Left group */}
            <div className="flex items-center gap-4">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                  order.status === 'CANCELED' || order.status === 'REFUNDED'
                    ? 'bg-rose-500/10'
                    : 'bg-violet-500/10'
                }`}
              >
                {order.status === 'CANCELED' || order.status === 'REFUNDED' ? (
                  <XCircle className="h-5 w-5 text-rose-400" />
                ) : order.status === 'COMPLETED' ? (
                  <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                ) : (
                  <Package className="h-5 w-5 text-violet-400" />
                )}
              </div>
              <div>
                <p className="font-mono text-sm font-semibold tracking-wide text-foreground/80">
                  #{order.id}
                </p>
                <div className="flex items-center gap-2 mt-0.5">
                  <Clock className="h-3 w-3 text-foreground/30" />
                  <span className="text-xs text-foreground/40">
                    {formatDate(order.createdAt)}
                  </span>
                </div>
              </div>
            </div>

            {/* Right group */}
            <div className="flex items-center gap-4 sm:gap-5">
              <BadgeStatus status={order.status} size="sm" />
              <span className="font-display text-base font-bold text-foreground">
                {formatCurrency(order.total)}
              </span>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-border/60 bg-card/60 text-foreground/40 transition-colors hover:text-foreground/70">
                {expanded ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </div>
            </div>
          </div>
        </button>

        {/* ── Expandable body ───────────────────────────────────────── */}
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              id={`order-body-${order.id}`}
              key="body"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.32, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <div className="border-t border-border/40 px-5 py-5 space-y-6">

                {/* Tracking timeline (for non-canceled orders) */}
                {isShipped && order.status !== 'COMPLETED' && (
                  <div>
                    <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-foreground/35">
                      Order Progress
                    </p>
                    <TrackingTimeline status={order.status} />
                  </div>
                )}

                {/* Items list */}
                <div>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-foreground/35">
                    Items Ordered
                  </p>
                  <div className="divide-y divide-border/30 rounded-xl border border-border/40 bg-background/40 overflow-hidden">
                    {order.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between px-4 py-3 gap-4"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="h-9 w-9 shrink-0 rounded-lg bg-foreground/6 flex items-center justify-center">
                            <Package className="h-4 w-4 text-foreground/30" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-foreground/80 truncate">
                              {item.name}
                            </p>
                            <p className="text-xs text-foreground/35">
                              Qty: {item.quantity}
                            </p>
                          </div>
                        </div>
                        <span className="shrink-0 text-sm font-bold text-foreground/70">
                          {formatCurrency(item.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Shipping Address */}
                {order.shippingAddress && (
                  <div>
                    <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-foreground/35">
                      Shipping Address
                    </p>
                    <div className="flex items-start gap-3 rounded-xl border border-border/40 bg-background/40 px-4 py-3">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-fuchsia-400" />
                      <div className="text-sm text-foreground/60 space-y-0.5">
                        <p className="font-semibold text-foreground/75">
                          {order.shippingAddress.name}
                          <span className="ml-2 rounded-full border border-border/50 px-2 py-0.5 text-[10px] font-medium text-foreground/40">
                            {order.shippingAddress.label}
                          </span>
                        </p>
                        <p>{order.shippingAddress.line1}</p>
                        {order.shippingAddress.line2 && <p>{order.shippingAddress.line2}</p>}
                        <p>
                          {order.shippingAddress.city}, {order.shippingAddress.state}{' '}
                          {order.shippingAddress.postalCode}, {order.shippingAddress.country}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Tracking number */}
                {order.tracking && (
                  <div>
                    <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-foreground/35">
                      Tracking Number
                    </p>
                    <div className="flex items-center gap-3 rounded-xl border border-border/40 bg-background/40 px-4 py-3">
                      <Truck className="h-4 w-4 shrink-0 text-violet-400" />
                      <code className="flex-1 font-mono text-sm text-foreground/70 select-all">
                        {order.tracking}
                      </code>
                      <button
                        type="button"
                        onClick={handleCopyTracking}
                        className="flex items-center gap-1.5 rounded-lg border border-border/50 bg-card/60 px-3 py-1.5 text-xs font-semibold text-foreground/50 transition-all hover:border-violet-500/40 hover:text-violet-400 hover:bg-violet-500/5 active:scale-95"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        {copied ? 'Copied!' : 'Copy'}
                      </button>
                      <Link
                        href={`https://www.ups.com/track?tracknum=${order.tracking}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 rounded-lg border border-border/50 bg-card/60 px-3 py-1.5 text-xs font-semibold text-foreground/50 transition-all hover:border-fuchsia-500/40 hover:text-fuchsia-400 hover:bg-fuchsia-500/5"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Track
                      </Link>
                    </div>
                  </div>
                )}

                {/* Order Summary */}
                <div>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-foreground/35">
                    Order Summary
                  </p>
                  <div className="rounded-xl border border-border/40 bg-background/40 overflow-hidden">
                    <div className="divide-y divide-border/30">
                      <div className="flex justify-between px-4 py-2.5 text-sm">
                        <span className="text-foreground/50">Subtotal</span>
                        <span className="font-medium text-foreground/70">{formatCurrency(order.subtotal)}</span>
                      </div>
                      <div className="flex justify-between px-4 py-2.5 text-sm">
                        <span className="text-foreground/50">Shipping</span>
                        <span className="font-medium text-foreground/70">
                          {order.shipping === 0 ? 'Free' : formatCurrency(order.shipping)}
                        </span>
                      </div>
                      <div className="flex justify-between px-4 py-2.5 text-sm">
                        <span className="text-foreground/50">Tax</span>
                        <span className="font-medium text-foreground/70">{formatCurrency(order.tax)}</span>
                      </div>
                      <div className="flex justify-between px-4 py-3 bg-violet-500/5">
                        <span className="font-bold text-foreground/80">Total</span>
                        <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">
                          {formatCurrency(order.total)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </motion.div>
  );
}

/* ─── Empty State ─────────────────────────────────────────────────────────── */

function EmptyState({ tab }: { tab: FilterTab }) {
  const messages: Record<FilterTab, string> = {
    ALL: "You haven't placed any orders yet.",
    ACTIVE: "No active orders right now.",
    COMPLETED: "No completed orders to show.",
    CANCELED: "No canceled orders.",
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-border/40 bg-card/60 py-16 text-center"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10">
        <Package className="h-7 w-7 text-violet-400" />
      </div>
      <div>
        <p className="font-display text-base font-bold text-foreground/70">{messages[tab]}</p>
        <p className="mt-1 text-sm text-foreground/35">
          {tab === 'ALL'
            ? 'Head to the store and start shopping!'
            : 'Check another filter or browse new arrivals.'}
        </p>
      </div>
      <Link
        href="/products"
        className="mt-1 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 transition-shadow"
      >
        Browse Products
      </Link>
    </motion.div>
  );
}

/* ─── Page ────────────────────────────────────────────────────────────────── */

export default function OrdersPage() {
  const [activeTab, setActiveTab] = useState<FilterTab>('ALL');

  const filtered = mockOrders.filter((o) => matchesFilter(o, activeTab));

  return (
    <div className="space-y-8 pb-16">

      {/* ── Header ──────────────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      >
        <SectionHeader
          title="Order History"
          subtitle={`${mockOrders.length} order${mockOrders.length !== 1 ? 's' : ''} across all time`}
        />
      </motion.div>

      {/* ── Filter Tabs ─────────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.38, delay: 0.08, ease: 'easeOut' }}
        className="flex items-center gap-2 flex-wrap"
        role="tablist"
        aria-label="Order filter tabs"
      >
        {TABS.map((tab) => {
          const count =
            tab.value === 'ALL'
              ? mockOrders.length
              : mockOrders.filter((o) => matchesFilter(o, tab.value)).length;
          const isActive = activeTab === tab.value;
          return (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.value)}
              className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                isActive
                  ? 'bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white shadow-lg shadow-violet-500/25'
                  : 'border border-border/60 bg-card/60 text-foreground/50 hover:border-violet-500/30 hover:text-foreground/80 hover:bg-violet-500/5'
              }`}
            >
              {tab.label}
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none ${
                  isActive
                    ? 'bg-white/20 text-white'
                    : 'bg-foreground/8 text-foreground/40'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </motion.div>

      {/* ── Orders List ─────────────────────────────────────────────────── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="space-y-4"
        >
          {filtered.length === 0 ? (
            <EmptyState tab={activeTab} />
          ) : (
            filtered.map((order, i) => (
              <OrderCard key={order.id} order={order} index={i} />
            ))
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
