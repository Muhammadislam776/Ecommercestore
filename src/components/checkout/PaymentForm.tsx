'use client';

import type { FieldErrors, UseFormRegister } from 'react-hook-form';
import { Controller, type Control } from 'react-hook-form';
import { Badge } from '@/components/ui/badge';
import { FormInput, FormLabel } from '@/components/ui/form';
import { cn } from '@/lib/utils';
import type { CheckoutFormValues } from '@/lib/checkout';

type PaymentFormProps = {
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

const paymentOptions = [
  { value: 'card', label: 'Card', description: 'Visa, Mastercard, Amex' },
  { value: 'apple_pay', label: 'Apple Pay', description: 'One-tap checkout on supported devices' },
  { value: 'paypal', label: 'PayPal', description: 'Checkout with your PayPal account' }
] as const;

export function PaymentForm({ register, control, errors }: PaymentFormProps) {
  return (
    <div className="space-y-5">
      <div className="space-y-3">
        <FormLabel required>Payment method</FormLabel>
        <Controller
          control={control}
          name="paymentMethod"
          render={({ field }) => (
            <div className="grid gap-3 sm:grid-cols-3">
              {paymentOptions.map((option) => {
                const selected = field.value === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => field.onChange(option.value)}
                    className={cn(
                      'rounded-3xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      selected ? 'border-sky-500/50 bg-sky-500/10 shadow-glow' : 'border-border/70 bg-background/55 hover:border-sky-500/30 hover:bg-background/80'
                    )}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-semibold">{option.label}</p>
                      {selected ? <Badge className="bg-emerald-500 text-white">Selected</Badge> : null}
                    </div>
                    <p className="mt-2 text-xs leading-5 text-muted-foreground">{option.description}</p>
                  </button>
                );
              })}
            </div>
          )}
        />
        <ErrorText message={errors.paymentMethod?.message} />
      </div>

      <div className="space-y-2">
        <FormLabel required>Cardholder name</FormLabel>
        <FormInput {...register('cardholderName')} error={Boolean(errors.cardholderName)} placeholder="Avery Johnson" />
        <ErrorText message={errors.cardholderName?.message} />
      </div>

      <div className="rounded-2xl border border-border/70 bg-sky-500/5 p-4 text-sm leading-6 text-muted-foreground">
        Payment details are handled through a secure Stripe session after order review.
      </div>
    </div>
  );
}
