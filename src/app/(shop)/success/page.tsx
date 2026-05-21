import Link from 'next/link';
import { auth } from '@/auth';
import { connectMongo } from '@/lib/mongodb';
import { Order } from '@/models/Order';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default async function SuccessPage({ searchParams }: { searchParams?: Record<string, string | string[] | undefined> }) {
  const session = await auth();
  const orderId = typeof searchParams?.order_id === 'string' ? searchParams.order_id : null;
  let order: Awaited<ReturnType<typeof Order.findById>> | null = null;

  if (session?.user?.id && orderId) {
    await connectMongo();
    order = await Order.findById(orderId).lean();
  }

  const sessionId = typeof searchParams?.session_id === 'string' ? searchParams.session_id : null;
  const paymentIntent = typeof searchParams?.payment_intent === 'string' ? searchParams.payment_intent : null;

  return (
    <section className="mx-auto flex min-h-[70vh] max-w-3xl items-center px-4 py-16 sm:px-6 lg:px-8">
      <Card className="w-full border-border/70 bg-card/80 shadow-glow backdrop-blur-xl">
        <CardContent className="space-y-6 p-8 text-center sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-500">
            <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-500">Payment successful</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight">Your order is confirmed</h1>
            <p className="mt-3 text-sm text-muted-foreground">
              Thanks for shopping with us. Your payment has been processed and your order is now being prepared.
            </p>
          </div>

          <div className="grid gap-3 rounded-3xl border border-border/70 bg-background/60 p-5 text-left text-sm text-muted-foreground sm:grid-cols-2">
            <p>
              <span className="font-medium text-foreground">Order ID:</span> {order?._id?.toString() ?? orderId ?? 'Pending'}
            </p>
            <p>
              <span className="font-medium text-foreground">Payment:</span> {paymentIntent ?? sessionId ?? order?.stripePaymentIntentId ?? order?.stripeSessionId ?? 'Confirmed'}
            </p>
            <p>
              <span className="font-medium text-foreground">Status:</span> {order?.paymentStatus ?? 'paid'}
            </p>
            <p>
              <span className="font-medium text-foreground">Email:</span> {order?.customerEmail ?? session?.user?.email ?? '—'}
            </p>
          </div>

          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/shop">Continue shopping</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/orders">View orders</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
