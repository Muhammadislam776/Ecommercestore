'use client';

import type { FieldErrors, UseFormRegister } from 'react-hook-form';
import { Controller, type Control } from 'react-hook-form';
import { Check, Truck, Zap, MoonStar } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { FormInput, FormLabel } from '@/components/ui/form';
import { cn } from '@/lib/utils';
import { deliveryOptions, type CheckoutFormValues } from '@/lib/checkout';

type DeliveryOptionsFormProps = {
  register: UseFormRegister<CheckoutFormValues>;
  control: Control<CheckoutFormValues>;
  errors: FieldErrors<CheckoutFormValues>;
};

function ErrorText({ message }: { message?: string }) {
  if (!message) {
    return null;
  }

  return <p className="text-xs font-medium text-rose-500">{message}</p>;
}

const optionIcons = {
  standard: Truck,
  express: Zap,
  overnight: MoonStar
};

export function DeliveryOptionsForm({ register, control, errors }: DeliveryOptionsFormProps) {
  return (
    <div className="space-y-5">
      <div className="space-y-3">
        <FormLabel required>Delivery speed</FormLabel>
        <Controller
          control={control}
          name="deliveryMethod"
          render={({ field }) => (
            <div className="grid gap-3">
              {deliveryOptions.map((option) => {
                const Icon = optionIcons[option.value];
                const selected = field.value === option.value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => field.onChange(option.value)}
                    className={cn(
                      'flex items-start justify-between gap-4 rounded-3xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      selected ? 'border-sky-500/50 bg-sky-500/10 shadow-glow' : 'border-border/70 bg-background/55 hover:border-sky-500/30 hover:bg-background/80'
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <div className={cn('flex h-11 w-11 items-center justify-center rounded-2xl border', selected ? 'border-sky-500 bg-sky-500 text-white' : 'border-border bg-card text-muted-foreground')}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-semibold">{option.label}</p>
                          {selected ? <Check className="h-4 w-4 text-emerald-500" /> : null}
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">{option.description}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{option.amount === 0 ? 'Free' : `$${(option.amount / 100).toFixed(2)}`}</p>
                      <p className="mt-1 text-xs text-muted-foreground">ETA {option.eta}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        />
        <ErrorText message={errors.deliveryMethod?.message} />
      </div>

      <div className="space-y-2">
        <FormLabel>Coupon code</FormLabel>
        <FormInput {...register('couponCode')} placeholder="WELCOME10" />
        <p className="text-xs text-muted-foreground">Try WELCOME10, SAVE25, or FREESHIP.</p>
      </div>

      <div className="rounded-2xl border border-border/70 bg-background/60 p-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold">Delivery promise</p>
            <p className="text-sm text-muted-foreground">Premium packaging with live ETA updates at checkout.</p>
          </div>
          <Badge className="bg-sky-500 text-white">Fast dispatch</Badge>
        </div>
      </div>
    </div>
  );
}
