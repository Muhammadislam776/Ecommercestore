import { StripePaymentCheckout } from '@/components/checkout/StripePaymentCheckout';

export default function PaymentPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto mb-8 max-w-3xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-500">Stripe payment</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Complete your secure payment</h1>
        <p className="mt-4 text-base text-muted-foreground">
          This embedded checkout keeps the user in your storefront while Stripe processes the final charge.
        </p>
      </div>

      <StripePaymentCheckout />
    </section>
  );
}
