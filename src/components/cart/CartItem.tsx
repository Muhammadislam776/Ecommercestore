import Link from 'next/link';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { formatCurrency } from '@/lib/format';
import type { CartItem as CartItemType } from '@/types/commerce';

const accentPalettes = [
  'bg-gradient-to-br from-sky-500 to-cyan-400',
  'bg-gradient-to-br from-emerald-500 to-teal-400',
  'bg-gradient-to-br from-amber-500 to-orange-400',
  'bg-gradient-to-br from-rose-500 to-pink-400'
];

function getAccentPalette(productId: string) {
  const index = Math.abs(productId.split('').reduce((total, character) => total + character.charCodeAt(0), 0)) % accentPalettes.length;
  return accentPalettes[index];
}

type CartItemProps = {
  item: CartItemType;
  onDecrease: (productId: string, quantity: number) => void;
  onIncrease: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
};

export function CartItem({ item, onDecrease, onIncrease, onRemove }: CartItemProps) {
  return (
    <Card className="overflow-hidden border-border/70 bg-card/75 backdrop-blur-xl">
      <CardContent className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-6">
          <div className={`h-20 w-20 flex-shrink-0 rounded-2xl ${getAccentPalette(item.productId)}`} />
          <div>
            <Link href={`/products/${item.slug}`} className="text-lg font-semibold hover:underline decoration-sky-500">
              {item.name}
            </Link>
            <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">Stronghold SKU</p>
            <p className="mt-2 text-sm font-medium text-sky-500">{formatCurrency(item.price)} each</p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-8 sm:justify-end">
          <div className="flex items-center gap-2 rounded-full border border-border/60 bg-background/50 p-1.5">
            <Button variant="ghost" size="icon" onClick={() => onDecrease(item.productId, item.quantity - 1)} className="h-8 w-8 rounded-full">
              <Minus className="h-3 w-3" />
            </Button>
            <span className="w-6 text-center text-sm font-semibold">{item.quantity}</span>
            <Button variant="ghost" size="icon" onClick={() => onIncrease(item.productId, item.quantity + 1)} className="h-8 w-8 rounded-full">
              <Plus className="h-3 w-3" />
            </Button>
          </div>

          <div className="flex items-center gap-4">
            <span className="min-w-[80px] text-right text-lg font-semibold">{formatCurrency(item.price * item.quantity)}</span>
            <Button variant="ghost" size="icon" onClick={() => onRemove(item.productId)} className="h-10 w-10 rounded-full text-muted-foreground hover:bg-destructive/10 hover:text-destructive">
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}