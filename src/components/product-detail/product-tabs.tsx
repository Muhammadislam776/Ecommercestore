'use client';

import { useMemo, useState } from 'react';
import { CheckCircle2, Package, RefreshCcw, Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';

type ProductTabsProps = {
  description: string;
  details: string[];
  rating: number;
  reviewCount: number;
};

const tabs = [
  { id: 'description', label: 'Description' },
  { id: 'specs', label: 'Specs' },
  { id: 'shipping', label: 'Shipping' },
  { id: 'returns', label: 'Returns' },
  { id: 'reviews', label: 'Reviews' }
] as const;

export function ProductTabs({ description, details, rating, reviewCount }: ProductTabsProps) {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]['id']>('description');

  const reviewHighlights = useMemo(
    () => [
      { label: 'Fit', value: 'Excellent', icon: CheckCircle2 },
      { label: 'Comfort', value: 'Premium', icon: Star },
      { label: 'Fulfillment', value: 'Fast', icon: Package }
    ],
    []
  );

  return (
    <Card className="border-border/70 bg-card/80 backdrop-blur-xl">
      <CardContent className="space-y-6 p-6">
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                activeTab === tab.id ? 'bg-primary text-primary-foreground' : 'bg-accent text-accent-foreground hover:bg-accent/80'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'description' ? (
          <div className="space-y-4 text-sm leading-7 text-muted-foreground">
            <p>{description}</p>
            <p>
              Designed for premium retail, this product page balances storytelling with conversion, helping customers understand value without losing momentum.
            </p>
          </div>
        ) : null}

        {activeTab === 'specs' ? (
          <ul className="grid gap-3 md:grid-cols-2">
            {details.map((detail) => (
              <li key={detail} className="rounded-2xl border border-border bg-background p-4 text-sm">
                {detail}
              </li>
            ))}
          </ul>
        ) : null}

        {activeTab === 'shipping' ? (
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-background p-4">
              <h4 className="font-semibold">Shipping information</h4>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">Ships in 1-2 business days. Free shipping is available on orders above $100, with tracking automatically provided at dispatch.</p>
            </div>
            <div className="rounded-2xl border border-border bg-background p-4">
              <h4 className="font-semibold">Delivery windows</h4>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">Standard delivery: 3-5 business days. Express delivery: 1-2 business days in supported regions.</p>
            </div>
          </div>
        ) : null}

        {activeTab === 'returns' ? (
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-background p-4">
              <h4 className="font-semibold">Return policy</h4>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">Returns are accepted within 30 days for unused items in original packaging.</p>
            </div>
            <div className="rounded-2xl border border-border bg-background p-4">
              <h4 className="font-semibold">Exchange support</h4>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">Need a different size or color? Exchanges are streamlined through the account portal.</p>
            </div>
          </div>
        ) : null}

        {activeTab === 'reviews' ? (
          <div className="space-y-5">
            <div className="flex items-end justify-between gap-4 rounded-2xl border border-border bg-background p-4">
              <div>
                <div className="text-4xl font-semibold">{rating.toFixed(1)}</div>
                <p className="text-sm text-muted-foreground">Based on {reviewCount} reviews</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {reviewHighlights.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div key={item.label} className="flex items-center gap-2 rounded-full border border-border px-3 py-2 text-sm">
                      <Icon className="h-4 w-4 text-sky-500" />
                      <span>{item.label}: {item.value}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {[
                {
                  name: 'Jordan P.',
                  text: 'The finish, fit, and presentation all feel premium. Checkout flow was excellent.',
                  rating: 5
                },
                {
                  name: 'Maya R.',
                  text: 'Love the balance of design and practicality. The sizing guide was spot on.',
                  rating: 5
                }
              ].map((review) => (
                <div key={review.name} className="rounded-2xl border border-border bg-background p-4">
                  <div className="flex items-center justify-between">
                    <p className="font-medium">{review.name}</p>
                    <span className="text-sm text-amber-500">{review.rating} / 5</span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{review.text}</p>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}