import { NextResponse, type NextRequest } from 'next/server';
import { auth } from '@/auth';
import { connectMongo } from '@/lib/mongodb';
import { ApiError, handleApiError } from '@/lib/api-handler';
import { stripe } from '@/lib/stripe';
import { Order } from '@/models/Order';
import { buildMongoOrderDraft, stripeCheckoutPayloadSchema } from '@/lib/stripe-orders';

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      throw new ApiError('Authentication required.', 401);
    }

    if (!stripe) {
      throw new ApiError('Stripe is not configured.', 503);
    }

    const body = stripeCheckoutPayloadSchema.parse(await request.json());
    await connectMongo();

    const [draftOrder] = await Order.create([
      {
        ...buildMongoOrderDraft(body, session.user.id, 'card'),
        paymentMethod: 'card'
      }
    ]);

    const paymentIntent = await stripe.paymentIntents.create({
      amount: draftOrder.totalPrice,
      currency: draftOrder.currency.toLowerCase(),
      automatic_payment_methods: { enabled: true },
      receipt_email: body.customer.email,
      metadata: {
        orderId: draftOrder._id.toString(),
        userId: session.user.id,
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
        couponCode: body.couponCode ?? '',
        notes: body.notes ?? ''
      }
    });

    await Order.findByIdAndUpdate(draftOrder._id, {
      stripePaymentIntentId: paymentIntent.id,
      receiptEmail: body.customer.email
    });

    return NextResponse.json({
      orderId: draftOrder._id,
      clientSecret: paymentIntent.client_secret
    });
  } catch (error) {
    return handleApiError(error);
  }
}
