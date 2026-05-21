import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function CheckoutCancelPage() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-3xl items-center px-4 py-16 sm:px-6 lg:px-8">
      <Card className="w-full border-border/70 bg-card/80 shadow-glow backdrop-blur-xl">
        <CardContent className="space-y-6 p-8 text-center sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-500">
            <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 9v4" />
              <path d="M12 17h.01" />
              <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
            </svg>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-500">Payment cancelled</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight">Your checkout was not completed</h1>
            <p className="mt-3 text-sm text-muted-foreground">
              No charge was captured. You can return to your cart, update your details, and try again whenever you're ready.
            </p>
          </div>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/cart">Back to cart</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/checkout">Return to checkout</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
