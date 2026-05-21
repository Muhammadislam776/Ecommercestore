import { auth } from '@/auth';
import { connectMongo } from '@/lib/mongodb';
import { ApiError, createApiResponse, handleApiError } from '@/lib/api-handler';
import { Cart } from '@/models/Cart';

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      throw new ApiError('Authentication required.', 401);
    }

    await connectMongo();
    const cart = await Cart.findOne({ user: session.user.id }).populate('items.product').lean();
    return createApiResponse({ cart: cart ?? null });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PUT(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      throw new ApiError('Authentication required.', 401);
    }

    const body = (await request.json()) as { items?: Array<{ productId: string; quantity: number; variantLabel?: string }> };

    if (!Array.isArray(body.items) || body.items.length === 0) {
      throw new ApiError('Cart items are required.', 400);
    }

    await connectMongo();
    const cart = await Cart.findOneAndUpdate(
      { user: session.user.id },
      {
        user: session.user.id,
        items: body.items.map((item) => ({
          product: item.productId,
          quantity: item.quantity,
          variantLabel: item.variantLabel ?? ''
        }))
      },
      { new: true, upsert: true, runValidators: true }
    ).populate('items.product');

    return createApiResponse({ cart }, 200);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      throw new ApiError('Authentication required.', 401);
    }

    await connectMongo();
    await Cart.findOneAndDelete({ user: session.user.id });
    return createApiResponse({ success: true });
  } catch (error) {
    return handleApiError(error);
  }
}