'use client';

import { motion } from 'framer-motion';
import {
  Package,
  CreditCard,
  Heart,
  Zap,
  TrendingUp,
  ArrowRight,
  Clock,
  ShoppingBag,
  Star,
} from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { StatCard } from '@/components/dashboard/stat-card';
import { SectionHeader } from '@/components/dashboard/section-header';
import { BadgeStatus } from '@/components/dashboard/badge-status';
import {
  mockStats,
  mockOrders,
  spendChartData,
} from '@/lib/dashboard-data';
import { formatCurrency, formatDate } from '@/lib/format';

/* ─── Animation helpers ───────────────────────────────────────────────────── */

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: i * 0.08, ease: 'easeOut' },
  }),
};

const sectionFade = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
};

/* ─── Spend Chart ─────────────────────────────────────────────────────────── */

function SpendChart() {
  const max = Math.max(...spendChartData.map((d) => d.amount), 1);

  return (
    <div className="relative w-full">
      {/* Y-axis grid lines */}
      <div className="absolute inset-0 flex flex-col justify-between pointer-events-none" aria-hidden>
        {[100, 75, 50, 25, 0].map((pct) => (
          <div key={pct} className="relative flex items-center gap-2">
            <span className="w-10 shrink-0 text-right text-[10px] text-foreground/30 tabular-nums">
              {pct === 0 ? '' : `$${Math.round((max * pct) / 100 / 100)}`}
            </span>
            <div className="flex-1 border-t border-border/30" />
          </div>
        ))}
      </div>

      {/* Bars */}
      <div className="ml-12 flex items-end gap-3 h-44 pb-0">
        {spendChartData.map((d, i) => {
          const heightPct = max > 0 ? (d.amount / max) * 100 : 0;
          return (
            <div
              key={d.month}
              className="group relative flex flex-1 flex-col items-center justify-end h-full"
            >
              {/* Tooltip */}
              <div className="pointer-events-none absolute bottom-full mb-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-border/60 bg-card px-2.5 py-1.5 text-xs font-semibold shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
                <span className="text-foreground/50 mr-1">{d.month}</span>
                <span className="text-violet-400">{formatCurrency(d.amount)}</span>
              </div>

              {/* Bar */}
              <motion.div
                className="w-full rounded-t-md cursor-default relative overflow-hidden"
                style={{ height: `${heightPct}%`, minHeight: d.amount > 0 ? 4 : 0 }}
                initial={{ scaleY: 0, originY: 1 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.07, ease: 'easeOut' }}
              >
                <div
                  className="absolute inset-0 rounded-t-md"
                  style={{
                    background:
                      d.amount === 0
                        ? 'rgba(255,255,255,0.06)'
                        : 'linear-gradient(to top, #7c3aed, #ec4899)',
                  }}
                />
                {d.amount > 0 && (
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-t-md"
                    style={{ background: 'linear-gradient(to top, #6d28d9, #db2777)' }}
                  />
                )}
              </motion.div>

              {/* Month label */}
              <span className="mt-2 block text-center text-[11px] text-foreground/40 font-medium">
                {d.month}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─── Quick Actions ────────────────────────────────────────────────────────── */

const quickActions = [
  { label: 'My Orders', href: '/account/orders', icon: Package, color: 'text-violet-400', bg: 'bg-violet-500/12' },
  { label: 'Wishlist', href: '/account/wishlist', icon: Heart, color: 'text-fuchsia-400', bg: 'bg-fuchsia-500/12' },
  { label: 'Addresses', href: '/account/addresses', icon: ShoppingBag, color: 'text-sky-400', bg: 'bg-sky-500/12' },
  { label: 'My Profile', href: '/account/profile', icon: Star, color: 'text-amber-400', bg: 'bg-amber-500/12' },
];

/* ─── Page ────────────────────────────────────────────────────────────────── */

export default function DashboardPage() {
  const now = new Date();
  const hour = now.getHours();
  const greeting =
    hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const dateLabel = now.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  const recentOrders = mockOrders.slice(0, 3);

  return (
    <div className="space-y-10 pb-16">

      {/* ── Page Header ─────────────────────────────────────────────────── */}
      <motion.div
        variants={sectionFade}
        initial="hidden"
        animate="show"
        className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex items-center gap-4">
          {/* Avatar initials */}
          <div className="relative shrink-0">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white font-display text-xl font-bold shadow-lg shadow-violet-500/25 select-none">
              AJ
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-background bg-emerald-500" />
          </div>
          <div>
            <p className="text-sm font-medium text-foreground/45">{dateLabel}</p>
            <h1 className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {greeting}, Alex 👋
            </h1>
            <p className="text-sm text-foreground/45 mt-0.5">
              Here&apos;s what&apos;s happening with your Aurelia Commerce account.
            </p>
          </div>
        </div>

        {/* Points pill */}
        <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/25 bg-violet-500/10 px-4 py-2 text-sm font-semibold text-violet-400 self-start sm:self-auto">
          <Zap className="h-4 w-4" />
          {mockStats.loyaltyPoints.toLocaleString()} loyalty pts
        </div>
      </motion.div>

      {/* ── Stat Cards ──────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          title="Total Orders"
          value={mockStats.totalOrders}
          subtitle="Lifetime purchases"
          icon={<Package className="h-5 w-5 text-violet-400" />}
          iconBg="bg-violet-500/15"
          trend={mockStats.ordersTrend}
          delay={0}
          accent="text-violet-400"
        />
        <StatCard
          title="Total Spent"
          value={formatCurrency(mockStats.totalSpent)}
          subtitle="All-time investment"
          icon={<CreditCard className="h-5 w-5 text-fuchsia-400" />}
          iconBg="bg-fuchsia-500/15"
          trend={mockStats.spentTrend}
          delay={0.08}
          accent="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent"
        />
        <StatCard
          title="Wishlist"
          value={`${mockStats.wishlistCount} items`}
          subtitle="Saved for later"
          icon={<Heart className="h-5 w-5 text-rose-400" />}
          iconBg="bg-rose-500/15"
          delay={0.16}
          accent="text-rose-400"
        />
        <StatCard
          title="Loyalty Points"
          value={`${mockStats.loyaltyPoints.toLocaleString()} pts`}
          subtitle="Redeem at checkout"
          icon={<Zap className="h-5 w-5 text-amber-400" />}
          iconBg="bg-amber-500/15"
          delay={0.24}
          accent="text-amber-400"
        />
      </div>

      {/* ── Spend Chart ─────────────────────────────────────────────────── */}
      <motion.div
        custom={3}
        variants={fadeUp}
        initial="hidden"
        animate="show"
      >
        <Card className="border-border/60 bg-card/80 backdrop-blur-sm overflow-hidden">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 font-display text-base font-bold">
                <TrendingUp className="h-4 w-4 text-violet-400" />
                Spending Overview
              </CardTitle>
              <span className="text-xs text-foreground/40 font-medium">Last 6 months</span>
            </div>
            <p className="text-xs text-foreground/40 mt-0.5">Monthly spend across all orders</p>
          </CardHeader>
          <CardContent className="pt-4 pb-6 px-6">
            <SpendChart />
          </CardContent>
        </Card>
      </motion.div>

      {/* ── Recent Orders ────────────────────────────────────────────────── */}
      <motion.div
        custom={4}
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="space-y-4"
      >
        <SectionHeader
          title="Recent Orders"
          subtitle="Your latest purchases"
          action={
            <Link
              href="/account/orders"
              className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-card/60 px-3.5 py-1.5 text-xs font-semibold text-foreground/60 transition-all hover:border-violet-500/40 hover:text-violet-400 hover:bg-violet-500/5"
            >
              View All <ArrowRight className="h-3 w-3" />
            </Link>
          }
        />

        <div className="space-y-3">
          {recentOrders.map((order, i) => (
            <motion.div
              key={order.id}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              animate="show"
            >
              <Card className="group border-border/60 bg-card/80 backdrop-blur-sm transition-all hover:border-violet-500/30 hover:shadow-md hover:shadow-violet-500/5">
                <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
                  {/* Left: order info */}
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/10">
                      <Package className="h-5 w-5 text-violet-400" />
                    </div>
                    <div>
                      <p className="font-mono text-sm font-semibold text-foreground/80">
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

                  {/* Right: badge + total */}
                  <div className="flex items-center gap-4 sm:flex-row-reverse sm:gap-4">
                    <span className="font-display text-base font-bold text-foreground">
                      {formatCurrency(order.total)}
                    </span>
                    <BadgeStatus status={order.status} size="sm" />
                  </div>
                </div>

                {/* Items preview */}
                <div className="border-t border-border/40 px-5 py-3">
                  <p className="text-xs text-foreground/40 truncate">
                    {order.items.map((item) => `${item.name} ×${item.quantity}`).join(' · ')}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* ── Quick Actions ────────────────────────────────────────────────── */}
      <motion.div
        custom={5}
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="space-y-4"
      >
        <SectionHeader title="Quick Actions" subtitle="Jump to any section" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {quickActions.map((action, i) => (
            <motion.div
              key={action.label}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              animate="show"
            >
              <Link href={action.href}>
                <Card className="group cursor-pointer border-border/60 bg-card/80 backdrop-blur-sm transition-all hover:border-violet-500/30 hover:shadow-md hover:shadow-violet-500/5 hover:-translate-y-0.5">
                  <div className="flex flex-col items-center gap-3 p-5 text-center">
                    <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${action.bg} transition-transform group-hover:scale-110`}>
                      <action.icon className={`h-5 w-5 ${action.color}`} />
                    </div>
                    <span className="text-sm font-semibold text-foreground/75 group-hover:text-foreground transition-colors">
                      {action.label}
                    </span>
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
