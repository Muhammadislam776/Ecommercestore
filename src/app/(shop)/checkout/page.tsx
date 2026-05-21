import { ButtonLink } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckoutForm } from '@/components/checkout/CheckoutForm';

export default function CheckoutPage() {
  return (
    <div className="container space-y-8 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <section className="space-y-5">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-sky-500">Checkout</p>
          <h1 className="text-balance font-display text-4xl font-semibold tracking-tight sm:text-5xl">A premium checkout built for conversion.</h1>
          <p className="max-w-2xl text-muted-foreground">
            Complete your purchase in a polished multi-step flow with autosave, live totals, delivery options, coupon support, and secure payment routing.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <Card className="border-border/70 bg-card/70">
            <CardContent className="text-sm text-muted-foreground">
              Minimal friction with clear step-by-step guidance and autosaved progress.
            </CardContent>
          </Card>
          <Card className="border-border/70 bg-card/70">
            <CardContent className="text-sm text-muted-foreground">
              Sticky order summary on desktop and streamlined stacking on mobile.
            </CardContent>
          </Card>
          <Card className="border-border/70 bg-card/70">
            <CardContent className="text-sm text-muted-foreground">
              Order submits to the checkout API and hands off to Stripe when available.
            </CardContent>
          </Card>
        </div>
      </section>

      <CheckoutForm />

      <div className="flex justify-end">
        <ButtonLink href="/products" variant="outline" className="rounded-full">
          Continue shopping
        </ButtonLink>
      </div>
    </div>
  );
}
