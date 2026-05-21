import { z } from 'zod';
import { auth } from '@/auth';
import { connectMongo } from '@/lib/mongodb';
import { ApiError, createApiResponse, handleApiError } from '@/lib/api-handler';
import { Order } from '@/models/Order';

const orderSchema = z.object({
  userId: z.string().optional(),
  products: z.array(
    z.object({
      productId: z.string().min(1),
      title: z.string().min(1),
      slug: z.string().min(1),
      price: z.number().int().nonnegative(),
      quantity: z.number().int().positive(),
      variantLabel: z.string().optional()
    })
  ).min(1),
  totalPrice: z.number().int().nonnegative(),
  paymentStatus: z.enum(['pending', 'authorized', 'paid', 'failed', 'refunded']).default('pending'),
  orderStatus: z.enum(['draft', 'processing', 'shipped', 'delivered', 'cancelled']).default('draft'),
  shippingAddress: z.object({
    fullName: z.string().min(2),
    line1: z.string().min(4),
    line2: z.string().optional(),
    city: z.string().min(2),
    state: z.string().min(2),
    postalCode: z.string().min(3),
    country: z.string().min(2),
    phone: z.string().optional()
  }),
  notes: z.string().optional()
});

export async function GET(request: Request) {
  try {
    const session = await auth();
    await connectMongo();

    const url = new URL(request.url);
    const userId = url.searchParams.get('userId');
    const adminView = session?.user?.role === 'admin';

    const filter: Record<string, unknown> = {};
    if (adminView && userId) {
      filter.user = userId;
    } else if (session?.user?.id) {
      filter.user = session.user.id;
    } else {
      throw new ApiError('Authentication required.', 401);
    }

    const orders = await Order.find(filter).sort({ createdAt: -1 }).lean();
    return createApiResponse({ orders });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      throw new ApiError('Authentication required.', 401);
    }

    await connectMongo();
    const payload = orderSchema.parse(await request.json());

    const [order] = await Order.create([
      {
        user: payload.userId ?? session.user.id,
        products: payload.products.map((product) => ({
          product: product.productId,
          title: product.title,
          slug: product.slug,
          price: product.price,
          quantity: product.quantity,
          variantLabel: product.variantLabel ?? ''
        })),
        totalPrice: payload.totalPrice,
        paymentStatus: payload.paymentStatus,
        orderStatus: payload.orderStatus,
        shippingAddress: payload.shippingAddress,
        notes: payload.notes ?? ''
      }
    ]);

    return createApiResponse({ order }, 201);
  } catch (error) {
    return handleApiError(error);
  }
}
