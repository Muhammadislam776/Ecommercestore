import type { OrderStatus } from '@prisma/client';
import { cn } from '@/lib/utils';
import { orderStatusConfig } from '@/lib/dashboard-data';

type BadgeStatusProps = {
  status: OrderStatus;
  size?: 'sm' | 'md';
};

export function BadgeStatus({ status, size = 'md' }: BadgeStatusProps) {
  const cfg = orderStatusConfig[status];
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border font-semibold',
        cfg.bg,
        cfg.color,
        cfg.border,
        size === 'sm' ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs'
      )}
    >
      <span className={cn('h-1.5 w-1.5 rounded-full', cfg.dot)} />
      {cfg.label}
    </span>
  );
}
