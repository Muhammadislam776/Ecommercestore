'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { AnimatePresence, motion } from 'framer-motion';
import { ShieldCheck, Sparkles } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CartEmptyState } from '@/components/cart/CartEmptyState';
import { CheckoutStepper } from '@/components/checkout/CheckoutStepper';
import { CustomerInformationForm } from '@/components/checkout/CustomerInformationForm';
import { DeliveryOptionsForm } from '@/components/checkout/DeliveryOptionsForm';
import { OrderSummary } from '@/components/checkout/OrderSummary';
import { PaymentForm } from '@/components/checkout/PaymentForm';
import { ShippingForm } from '@/components/checkout/ShippingForm';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { calculateCheckoutTotals, checkoutDefaults, checkoutSchema, checkoutStepFields, checkoutSteps, type CheckoutFormValues } from '@/lib/checkout';
import { useCartStore } from '@/store/cart-store';

type DraftState = {
  values?: Partial<CheckoutFormValues>;
  step?: number;
};

const DRAFT_KEY = 'aurelia-checkout-draft';
const LAST_STEP_INDEX = checkoutSteps.length - 1;

export function CheckoutForm() {
  const router = useRouter();
  const { data: session } = useSession();
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const [step, setStep] = useState(0);
  const [isHydrating, setIsHydrating] = useState(true);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    control,
    handleSubmit,
    trigger,
    reset,
    getValues,
    setValue,
    watch,
    formState: { errors, isSubmitting }
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: checkoutDefaults,
    mode: 'onBlur'
  });

  const watchedValues = watch();
  const totals = calculateCheckoutTotals(items, {
    deliveryMethod: watchedValues.deliveryMethod,
    couponCode: watchedValues.couponCode
  });

  useEffect(() => {
    const draft = window.localStorage.getItem(DRAFT_KEY);

    if (draft) {
      try {
        const parsed = JSON.parse(draft) as DraftState;
        reset({ ...checkoutDefaults, ...parsed.values });
        if (typeof parsed.step === 'number') {
          setStep(Math.min(LAST_STEP_INDEX, Math.max(0, parsed.step)));
        }
      } catch {
        window.localStorage.removeItem(DRAFT_KEY);
      }
    }

    setIsHydrating(false);
  }, [reset]);

  useEffect(() => {
    if (session?.user?.name && !getValues('customerName')) {
      setValue('customerName', session.user.name, { shouldDirty: false });
    }

    if (session?.user?.email && !getValues('email')) {
      setValue('email', session.user.email, { shouldDirty: false });
    }
  }, [getValues, session?.user?.email, session?.user?.name, setValue]);

  useEffect(() => {
    if (isHydrating) {
      return;
    }

    const timer = window.setTimeout(() => {
      window.localStorage.setItem(DRAFT_KEY, JSON.stringify({ values: watchedValues, step }));
    }, 220);

    return () => window.clearTimeout(timer);
  }, [isHydrating, step, watchedValues]);

  useEffect(() => {
    if (watchedValues.customerName && !watchedValues.shippingName) {
      setValue('shippingName', watchedValues.customerName, { shouldDirty: false });
    }
  }, [setValue, watchedValues.customerName, watchedValues.shippingName]);

  const goNext = async () => {
    const fields = checkoutStepFields[checkoutSteps[step].id];
    const valid = await trigger(fields as never);

    if (!valid) {
      return;
    }

    setSubmitError(null);
    setStep((current) => Math.min(LAST_STEP_INDEX, current + 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goBack = () => {
    setSubmitError(null);
    setStep((current) => Math.max(0, current - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const onSubmit = async (values: CheckoutFormValues) => {
    setSubmitError(null);

    if (items.length === 0) {
      setSubmitError('Your cart is empty. Add items before checking out.');
      router.push('/cart');
      return;
    }

    const checkoutPayload = {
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
      notes: values.notes || null,
      totals
    };

    window.localStorage.setItem(DRAFT_KEY, JSON.stringify({ values, step }));

    if (values.paymentMethod === 'card') {
      router.push('/checkout/payment');
      return;
    }

    const response = await fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(checkoutPayload)
    });

    const payload = (await response.json()) as { url?: string; error?: string };

    if (!response.ok || !payload.url) {
      throw new Error(payload.error ?? 'Unable to start checkout.');
    }

    window.localStorage.removeItem(DRAFT_KEY);
    clearCart();
    window.location.href = payload.url;
  };

  const handleFinalSubmit = handleSubmit(onSubmit);

  if (isHydrating) {
    return (
      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <Card className="border-border/70 bg-card/70">
          <CardContent className="space-y-4 p-6">
            <div className="h-7 w-44 animate-pulse rounded-full bg-muted" />
            <div className="h-36 animate-pulse rounded-3xl bg-muted/60" />
            <div className="h-36 animate-pulse rounded-3xl bg-muted/60" />
          </CardContent>
        </Card>
        <Card className="sticky top-24 border-border/70 bg-card/70">
          <CardContent className="space-y-4 p-6">
            <div className="h-6 w-32 animate-pulse rounded-full bg-muted" />
            <div className="h-24 animate-pulse rounded-3xl bg-muted/60" />
            <div className="h-24 animate-pulse rounded-3xl bg-muted/60" />
          </CardContent>
        </Card>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center rounded-3xl border border-dashed border-border/70 bg-card/50 p-8 text-center">
        <CartEmptyState title="Your checkout is empty" description="Add products to your bag, then return here to complete checkout." />
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6 lg:grid-cols-[1.12fr_0.88fr]">
      <div className="space-y-6">
        <CheckoutStepper currentStep={step + 1} />

        <Card className="border-border/70 bg-card/80 shadow-glow backdrop-blur-xl">
          <CardContent className="space-y-6 p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4 border-b border-border/60 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-500">Step {step + 1}</p>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight">{checkoutSteps[step].title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{checkoutSteps[step].description}</p>
              </div>
              <div className="hidden items-center gap-2 rounded-full border border-border/70 px-3 py-2 text-xs text-muted-foreground sm:flex">
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
                Protected checkout
              </div>
            </div>

            {submitError ? <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-500">{submitError}</div> : null}

            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.22 }}
                className="space-y-5"
              >
                {step === 0 ? <CustomerInformationForm register={register} errors={errors} /> : null}
                {step === 1 ? <ShippingForm register={register} errors={errors} /> : null}
                {step === 2 ? <DeliveryOptionsForm register={register} control={control} errors={errors} /> : null}
                {step === 3 ? <PaymentForm register={register} control={control} errors={errors} /> : null}
                {step === 4 ? (
                  <div className="space-y-4">
                    <div className="rounded-3xl border border-border/70 bg-sky-500/5 p-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-500 text-white shadow-glow">
                          <Sparkles className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-semibold">Review and place your order</p>
                          <p className="text-sm text-muted-foreground">Your cart, shipping, and payment preferences are summarized on the right.</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3 rounded-3xl border border-border/70 bg-background/50 p-5 text-sm text-muted-foreground">
                      <p>
                        <span className="font-medium text-foreground">Customer:</span> {watchedValues.customerName || '—'}
                      </p>
                      <p>
                        <span className="font-medium text-foreground">Email:</span> {watchedValues.email || '—'}
                      </p>
                      <p>
                        <span className="font-medium text-foreground">Address:</span>{' '}
                        {[watchedValues.addressLine1, watchedValues.city, watchedValues.state].filter(Boolean).join(', ') || '—'}
                      </p>
                      <p>
                        <span className="font-medium text-foreground">Delivery:</span> {watchedValues.deliveryMethod || '—'}
                      </p>
                    </div>
                  </div>
                ) : null}
              </motion.div>
            </AnimatePresence>
          </CardContent>
        </Card>
      </div>

      <div className="lg:sticky lg:top-24 lg:self-start">
        <OrderSummary
          items={items}
          totals={totals}
          register={register}
          errors={errors}
          isSubmitting={isSubmitting}
          step={step}
          onContinue={step < 4 ? goNext : handleFinalSubmit}
          onBack={step > 0 ? goBack : undefined}
        />
      </div>
    </form>
  );
}
