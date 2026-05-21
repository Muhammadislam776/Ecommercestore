'use client';

import { useState } from 'react';
import { Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCartStore } from '@/store/cart-store';

type CartCouponFormProps = {
  onApply?: (code: string | null) => void;
};

export function CartCouponForm({ onApply }: CartCouponFormProps) {
  const appliedCode = useCartStore((state) => state.couponCode);
  const setCouponCode = useCartStore((state) => state.setCouponCode);
  const [code, setCode] = useState(appliedCode ?? '');

  const handleApply = () => {
    const nextCode = code.trim().toUpperCase();
    const normalized = nextCode.length > 0 ? nextCode : null;
    setCouponCode(normalized);
    onApply?.(normalized);
  };

  return (
    <div className="space-y-3 rounded-2xl border border-border/70 bg-background/50 p-4">
      <div className="flex items-center gap-2 text-sm font-medium">
        <Tag className="h-4 w-4 text-sky-500" />
        Coupon code
      </div>
      <div className="flex gap-2">
        <Input value={code} onChange={(event) => setCode(event.target.value)} placeholder="WELCOME10" className="rounded-full" />
        <Button type="button" onClick={handleApply} className="rounded-full">
          Apply
        </Button>
      </div>
      {appliedCode ? <p className="text-xs text-muted-foreground">Applied code: {appliedCode}</p> : null}
    </div>
  );
}