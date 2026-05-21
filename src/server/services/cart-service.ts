import { prisma } from '@/lib/prisma';
import type { CartItem } from '@/types/commerce';

type CartWithProducts = Awaited<ReturnType<typeof getUserCart>>;

export async function getUserCart(userId: string) {
  return prisma.cart.findUnique({
    where: { userId },
    include: {
      items: {
        include: {
          product: true
        }
      }
    }
  });
}

export async function syncUserCart(userId: string, items: CartItem[], couponCode: string | null) {
  const existingCart = await prisma.cart.findUnique({ where: { userId } });

  const cart = existingCart
    ? await prisma.cart.update({
        where: { id: existingCart.id },
        data: {
          items: {
            deleteMany: {},
            create: items.map((item) => ({
              productId: item.productId,
              variantKey: item.variantKey ?? 'default',
              quantity: item.quantity,
              size: item.size,
              color: item.color,
              variantLabel: item.variantLabel
            }))
          }
        },
        include: {
          items: {
            include: {
              product: true
            }
          }
        }
      })
    : await prisma.cart.create({
        data: {
          userId,
          items: {
            create: items.map((item) => ({
              productId: item.productId,
              variantKey: item.variantKey ?? 'default',
              quantity: item.quantity,
              size: item.size,
              color: item.color,
              variantLabel: item.variantLabel
            }))
          }
        },
        include: {
          items: {
            include: {
              product: true
            }
          }
        }
      });

  return {
    cart,
    couponCode
  };
}

export function mapCartToItems(cart: CartWithProducts): CartItem[] {
  if (!cart) {
    return [];
  }

  return cart.items
    .map((item) => {
      if (!item.product) {
        return null;
      }

      return {
        productId: item.productId,
        variantKey: item.variantKey,
        name: item.product.name,
        slug: item.product.slug,
        price: item.product.price,
        quantity: item.quantity,
        accentFrom: item.product.accentFrom,
        accentTo: item.product.accentTo,
        size: item.size ?? undefined,
        color: item.color ?? undefined,
        variantLabel: item.variantLabel ?? undefined
      } satisfies CartItem;
    })
    .filter(Boolean) as CartItem[];
}