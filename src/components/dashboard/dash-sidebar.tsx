'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Package,
  Heart,
  MapPin,
  Settings,
  Shield,
  Bell,
  User,
  LogOut,
  ShoppingBag,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

export const dashNavItems = [
  { href: '/account/dashboard', label: 'Overview',       icon: LayoutDashboard, group: 'main' },
  { href: '/account/orders',    label: 'Orders',          icon: Package,         group: 'main' },
  { href: '/account/wishlist',  label: 'Wishlist',        icon: Heart,           group: 'main' },
  { href: '/account/addresses', label: 'Addresses',       icon: MapPin,          group: 'main' },
  { href: '/account/profile',   label: 'Profile',         icon: User,            group: 'settings' },
  { href: '/account/settings',  label: 'Account',         icon: Settings,        group: 'settings' },
  { href: '/account/security',  label: 'Security',        icon: Shield,          group: 'settings' },
  { href: '/account/notifications', label: 'Notifications', icon: Bell,          group: 'settings' }
] as const;

const groups = [
  { key: 'main',     label: 'My Account' },
  { key: 'settings', label: 'Settings' }
];

type DashSidebarProps = {
  userName?: string | null;
  userEmail?: string | null;
  userImage?: string | null;
  onNavigate?: () => void;
};

export function DashSidebar({ userName, userEmail, userImage, onNavigate }: DashSidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="flex h-full flex-col">
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-white/6">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-fuchsia-600">
          <ShoppingBag className="h-4 w-4 text-white" />
        </div>
        <span className="font-display text-sm font-bold tracking-tight">
          Aurelia<span className="text-violet-400"> Store</span>
        </span>
      </div>

      {/* Nav groups */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {groups.map((group) => {
          const items = dashNavItems.filter((i) => i.group === group.key);
          return (
            <div key={group.key}>
              <p className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-widest text-foreground/30">
                {group.label}
              </p>
              <ul className="space-y-0.5">
                {items.map((item) => {
                  const active = pathname === item.href || pathname.startsWith(item.href + '/');
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={onNavigate}
                        className={cn(
                          'group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150',
                          active
                            ? 'bg-violet-500/12 text-violet-400'
                            : 'text-foreground/55 hover:bg-foreground/6 hover:text-foreground'
                        )}
                      >
                        {active && (
                          <motion.div
                            layoutId="sidebar-active"
                            className="absolute inset-0 rounded-xl bg-violet-500/12"
                            transition={{ type: 'spring', stiffness: 380, damping: 35 }}
                          />
                        )}
                        <item.icon
                          className={cn(
                            'relative z-10 h-4 w-4 shrink-0 transition-colors',
                            active ? 'text-violet-400' : 'text-foreground/40 group-hover:text-foreground/70'
                          )}
                        />
                        <span className="relative z-10">{item.label}</span>
                        {active && (
                          <ChevronRight className="relative z-10 ml-auto h-3.5 w-3.5 text-violet-400/60" />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </nav>

      {/* User footer */}
      <div className="border-t border-white/6 p-3">
        <div className="flex items-center gap-3 rounded-xl p-2">
          {userImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={userImage} alt={userName ?? ''} className="h-8 w-8 rounded-full object-cover ring-2 ring-violet-500/30" />
          ) : (
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-fuchsia-600 text-xs font-bold text-white">
              {userName?.charAt(0)?.toUpperCase() ?? 'U'}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-foreground">{userName ?? 'Customer'}</p>
            <p className="truncate text-[10px] text-foreground/40">{userEmail ?? ''}</p>
          </div>
          <button
            type="button"
            aria-label="Sign out"
            onClick={() => signOut({ callbackUrl: '/' })}
            className="rounded-lg p-1.5 text-foreground/35 transition-colors hover:bg-foreground/8 hover:text-rose-400"
          >
            <LogOut className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
}
