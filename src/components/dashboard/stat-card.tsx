'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

type StatCardProps = {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: ReactNode;
  iconBg?: string;
  trend?: number;
  delay?: number;
  accent?: string;
};

export function StatCard({
  title,
  value,
  subtitle,
  icon,
  iconBg = 'bg-violet-500/15',
  trend,
  delay = 0,
  accent
}: StatCardProps) {
  const trendUp = trend !== undefined && trend > 0;
  const trendDown = trend !== undefined && trend < 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: 'easeOut' }}
      className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card/80 p-5 backdrop-blur-sm transition-shadow hover:shadow-lg hover:shadow-black/5"
    >
      {/* Subtle hover gradient */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-500/0 to-fuchsia-500/0 opacity-0 transition-opacity duration-500 group-hover:from-violet-500/4 group-hover:to-fuchsia-500/4 group-hover:opacity-100" />

      <div className="relative flex items-start justify-between">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-foreground/40">{title}</p>
          <div className="space-y-1">
            <p className={cn('font-display text-3xl font-bold tracking-tight', accent)}>
              {value}
            </p>
            {subtitle && (
              <p className="text-xs text-foreground/45">{subtitle}</p>
            )}
          </div>
        </div>

        <div className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-xl', iconBg)}>
          {icon}
        </div>
      </div>

      {/* Trend indicator */}
      {trend !== undefined && (
        <div className={cn(
          'mt-4 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold',
          trendUp ? 'bg-emerald-500/10 text-emerald-500' : trendDown ? 'bg-rose-500/10 text-rose-500' : 'bg-foreground/6 text-foreground/40'
        )}>
          <span>{trendUp ? '↑' : trendDown ? '↓' : '→'}</span>
          <span>{Math.abs(trend)}% vs last month</span>
        </div>
      )}
    </motion.div>
  );
}
