import { z } from 'zod';
import { auth } from '@/auth';
import { connectMongo } from '@/lib/mongodb';
import { ApiError, createApiResponse, handleApiError } from '@/lib/api-handler';
import { Product } from '@/models/Product';

const createProductSchema = z.object({
  title: z.string().min(2),
  slug: z.string().min(2),
  description: z.string().min(10),
  price: z.number().int().nonnegative(),
  images: z.array(z.string().url()).default([]),
  category: z.string().min(2),
  stock: z.number().int().nonnegative(),
  rating: z.number().min(0).max(5).optional(),
  variants: z
    .array(
      z.object({
        sku: z.string().min(1),
        name: z.string().min(1),
        options: z.record(z.string()).optional(),
        price: z.number().int().nonnegative(),
        stock: z.number().int().nonnegative(),
        isDefault: z.boolean().optional()
      })
    )
    .default([])
});

const listQuerySchema = z.object({
  q: z.string().optional(),
  category: z.string().optional(),
  limit: z.coerce.number().int().min(1).max(100).default(20)
});

export async function GET(request: Request) {
  try {
    await connectMongo();

    const url = new URL(request.url);
    const query = listQuerySchema.parse({
      q: url.searchParams.get('q') ?? undefined,
      category: url.searchParams.get('category') ?? undefined,
      limit: url.searchParams.get('limit') ?? undefined
    });

    const filter: Record<string, unknown> = { isActive: true };

    if (query.q) {
      filter.$text = { $search: query.q };
    }

    if (query.category) {
      filter.category = query.category;
    }

    const products = await Product.find(filter)
      .sort(query.q ? { score: { $meta: 'textScore' }, createdAt: -1 } : { createdAt: -1 })
      .limit(query.limit)
      .lean();

    return createApiResponse({ products });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (session?.user?.role !== 'admin') {
      throw new ApiError('Admin access required.', 403);
    }

    await connectMongo();

    const payload = createProductSchema.parse(await request.json());
    const existing = await Product.findOne({ slug: payload.slug }).lean();

    if (existing) {
      throw new ApiError('A product with that slug already exists.', 409);
    }

    const [product] = await Product.create([payload]);
    return createApiResponse({ product }, 201);
  } catch (error) {
    return handleApiError(error);
  }
}