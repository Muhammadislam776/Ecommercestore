import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';

type CartEmptyStateProps = {
  title?: string;
  description?: string;
};

export function CartEmptyState({ title = 'Your cart is empty', description = 'Browse the catalog to add premium products to your bag.' }: CartEmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-border/70 bg-card/40 px-6 py-16 text-center">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-muted text-muted-foreground">
        <ShoppingBag className="h-7 w-7" />
      </div>
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">{description}</p>
      <Button asChild className="mt-6 rounded-full">
        <Link href="/products">Browse products</Link>
      </Button>
    </div>
  );
}