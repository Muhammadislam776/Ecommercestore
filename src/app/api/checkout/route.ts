import { NextResponse, type NextRequest } from 'next/server';
import { auth } from '@/auth';
import { connectMongo } from '@/lib/mongodb';
import { ApiError, handleApiError } from '@/lib/api-handler';
import { stripe } from '@/lib/stripe';
import { buildCheckoutLineItems, stripeCheckoutPayloadSchema, buildMongoOrderDraft } from '@/lib/stripe-orders';
import { Order } from '@/models/Order';

export async function POST(request: NextRequest) {
  try {
    const authSession = await auth();
    if (!authSession?.user?.id) {
      throw new ApiError('Authentication required.', 401);
    }

    const body = stripeCheckoutPayloadSchema.parse(await request.json());
    await connectMongo();

    const origin = request.headers.get('origin') || process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

    if (!stripe) {
      return NextResponse.json({ url: `${origin}/success?checkout=mock` });
    }

    const [draftOrder] = await Order.create([
      {
        ...buildMongoOrderDraft(body, authSession.user.id, 'checkout'),
        paymentMethod: 'checkout'
      }
    ]);

    const checkoutSession = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: buildCheckoutLineItems(body.items),
      mode: 'payment',
      customer_email: body.customer.email,
      success_url: `${origin}/success?order_id=${draftOrder._id}&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/cart`,
      payment_intent_data: {
        receipt_email: body.customer.email,
        metadata: {
          orderId: draftOrder._id.toString()
        }
      },
      metadata: {
        orderId: draftOrder._id.toString(),
        itemCount: body.items.length.toString(),
        customerName: body.customer.name,
        customerPhone: body.customer.phone,
        shippingName: body.shippingAddress.name,
        shippingLine1: body.shippingAddress.line1,
        shippingCity: body.shippingAddress.city,
        shippingState: body.shippingAddress.state,
        shippingPostalCode: body.shippingAddress.postalCode,
        shippingCountry: body.shippingAddress.country,
        deliveryMethod: body.deliveryMethod,
        paymentMethod: body.paymentMethod,
        couponCode: body.couponCode ?? '',
        notes: body.notes ?? ''
      }
    });

    await Order.findByIdAndUpdate(draftOrder._id, {
      stripeSessionId: checkoutSession.id,
      receiptEmail: body.customer.email
    });

    return NextResponse.json({ url: checkoutSession.url, orderId: draftOrder._id, sessionId: checkoutSession.id });
  } catch (error) {
    return handleApiError(error);
  }
}
