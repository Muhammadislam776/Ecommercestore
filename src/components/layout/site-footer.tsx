import Link from 'next/link';
import type { Route } from 'next';
import { navigation, siteConfig } from '@/lib/constants';

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-background/80">
      <div className="container grid gap-10 py-12 md:grid-cols-[1.5fr_1fr_1fr]">
        <div className="space-y-4">
          <div className="font-display text-2xl font-semibold tracking-tight">Aurelia Commerce</div>
          <p className="max-w-md text-sm text-muted-foreground">Premium eCommerce infrastructure for brands that care about conversion, speed, and design discipline.</p>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">Explore</h3>
          <div className="flex flex-col gap-2 text-sm">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href as Route} className="transition-colors hover:text-primary">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">Contact</h3>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <a href={siteConfig.links.support} className="transition-colors hover:text-primary">Support</a>
            <a href={siteConfig.links.github} className="transition-colors hover:text-primary">GitHub</a>
          </div>
        </div>
      </div>
    </footer>
  );
}