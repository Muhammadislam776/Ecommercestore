'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { Elements, PaymentElement, useElements, useStripe } from '@stripe/react-stripe-js';
import { AlertCircle, CreditCard, Loader2, ShieldCheck } from 'lucide-react';
import { stripePromise } from '@/lib/stripe-client';
import { clearPaymentDraft } from '@/lib/payment-artifacts';
import { calculateCheckoutTotals, checkoutDefaults, type CheckoutFormValues } from '@/lib/checkout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useCartStore } from '@/store/cart-store';

const DRAFT_KEY = 'aurelia-checkout-draft';

type DraftState = {
  values?: Partial<CheckoutFormValues>;
};

type IntentResponse = {
  clientSecret?: string;
  orderId?: string;
  error?: string;
};

function PaymentFormInner() {
  const router = useRouter();
  const stripe = useStripe();
  const elements = useElements();
  const clearCart = useCartStore((state) => state.clearCart);
  const items = useCartStore((state) => state.items);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const totals = useMemo(() => {
    return calculateCheckoutTotals(items, {
      deliveryMethod: 'standard',
      couponCode: undefined
    });
  }, [items]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!stripe || !elements) {
      setError('Stripe is still loading.');
      return;
    }

    setIsSubmitting(true);

    const { error: submitError } = await elements.submit();
    if (submitError) {
      setError(submitError.message ?? 'Unable to submit payment details.');
      setIsSubmitting(false);
      return;
    }

    const result = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/success`
      },
      redirect: 'if_required'
    });

    if (result.error) {
      setError(result.error.message ?? 'Payment confirmation failed.');
      setIsSubmitting(false);
      return;
    }

    clearPaymentDraft();
    clearCart();
    router.push('/success?payment=confirmed');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card className="border-border/70 bg-card/80 shadow-glow backdrop-blur-xl">
        <CardContent className="space-y-5 p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4 border-b border-border/60 pb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-500">Secure payment</p>
              <h1 className="mt-1 text-2xl font-semibold tracking-tight">Complete your card payment</h1>
              <p className="mt-1 text-sm text-muted-foreground">Enter your payment details to finalize the order securely with Stripe.</p>
            </div>
            <div className="hidden items-center gap-2 rounded-full border border-border/70 px-3 py-2 text-xs text-muted-foreground sm:flex">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              Encrypted with Stripe
            </div>
          </div>

          {error ? (
            <div className="flex items-start gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-500">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          ) : null}

          <div className="rounded-3xl border border-border/70 bg-background/60 p-5">
            <PaymentElement options={{ layout: 'tabs' }} />
          </div>

          <Button type="submit" size="lg" className="w-full" disabled={!stripe || !elements || isSubmitting}>
            {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <CreditCard className="mr-2 h-4 w-4" />}
            Pay {totals.total.toFixed(2)} USD
          </Button>
        </CardContent>
      </Card>
    </form>
  );
}

export function StripePaymentCheckout() {
  const { data: session, status } = useSession();
  const items = useCartStore((state) => state.items);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (status === 'loading') {
      return;
    }

    if (!session?.user?.id) {
      setError('You must be signed in to complete payment.');
      setIsLoading(false);
      return;
    }

    if (items.length === 0) {
      setError('Your cart is empty.');
      setIsLoading(false);
      return;
    }

    const draftRaw = window.localStorage.getItem(DRAFT_KEY);
    if (!draftRaw) {
      setError('Your checkout details expired. Return to checkout and try again.');
      setIsLoading(false);
      return;
    }

    let draft: DraftState | null = null;
    try {
      draft = JSON.parse(draftRaw) as DraftState;
    } catch {
      setError('Your checkout details could not be read.');
      setIsLoading(false);
      return;
    }

    const values = { ...checkoutDefaults, ...draft?.values };

    fetch('/api/payments/create-intent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        items,
        customer: {
          name: values.customerName,
          email: values.email,
          phone: values.phone
        },
        shippingAddress: {
          name: values.shippingName,
          line1: values.addressLine1,
          line2: values.addressLine2 || undefined,
          city: values.city,
          state: values.state,
          postalCode: values.postalCode,
          country: values.country
        },
        deliveryMethod: values.deliveryMethod,
        paymentMethod: values.paymentMethod,
        couponCode: values.couponCode || null,
        notes: values.notes || null
      })
    })
      .then(async (response) => {
        const payload = (await response.json()) as IntentResponse;
        if (!response.ok || !payload.clientSecret) {
          throw new Error(payload.error ?? 'Unable to initialize Stripe payment.');
        }
        setClientSecret(payload.clientSecret);
      })
      .catch((fetchError: unknown) => {
        setError(fetchError instanceof Error ? fetchError.message : 'Unable to initialize Stripe payment.');
      })
      .finally(() => setIsLoading(false));
  }, [items, session?.user?.id, status]);

  if (isLoading) {
    return (
      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <Card className="border-border/70 bg-card/70">
          <CardContent className="space-y-4 p-6">
            <div className="h-7 w-44 animate-pulse rounded-full bg-muted" />
            <div className="h-40 animate-pulse rounded-3xl bg-muted/60" />
            <div className="h-28 animate-pulse rounded-3xl bg-muted/60" />
          </CardContent>
        </Card>
        <Card className="border-border/70 bg-card/70">
          <CardContent className="space-y-4 p-6">
            <div className="h-6 w-32 animate-pulse rounded-full bg-muted" />
            <div className="h-24 animate-pulse rounded-3xl bg-muted/60" />
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error) {
    return (
      <Card className="border-border/70 bg-card/80">
        <CardContent className="space-y-4 p-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-500/10 text-rose-500">
            <AlertCircle className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl font-semibold">Payment unavailable</h2>
            <p className="mt-2 text-sm text-muted-foreground">{error}</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!clientSecret || !stripePromise) {
    return null;
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <Elements stripe={stripePromise} options={{ clientSecret, appearance: { theme: 'stripe' } }}>
        <PaymentFormInner />
      </Elements>

      <Card className="sticky top-24 border-border/70 bg-card/80 shadow-soft backdrop-blur-xl lg:self-start">
        <CardContent className="space-y-5 p-6 sm:p-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-500">Order summary</p>
            <h2 className="mt-1 text-xl font-semibold tracking-tight">Review before paying</h2>
          </div>
          <div className="space-y-3 rounded-3xl border border-border/70 bg-background/50 p-5 text-sm text-muted-foreground">
            <p>{items.length} item(s) ready for checkout.</p>
            <p>Shipping, tax, and discounts were locked in during checkout.</p>
          </div>
          <div className="rounded-3xl border border-border/70 bg-sky-500/5 p-5 text-sm text-muted-foreground">
            <p className="font-medium text-foreground">Protected payment</p>
            <p className="mt-2">Stripe Elements handles card capture without exposing raw card details to your server.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
