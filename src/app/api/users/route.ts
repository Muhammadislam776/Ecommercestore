import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { auth } from '@/auth';
import { connectMongo } from '@/lib/mongodb';
import { ApiError, createApiResponse, handleApiError } from '@/lib/api-handler';
import { User } from '@/models/User';

const registerUserSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  role: z.enum(['user', 'admin']).optional(),
  address: z
    .object({
      label: z.string().optional(),
      fullName: z.string().min(2),
      line1: z.string().min(4),
      line2: z.string().optional(),
      city: z.string().min(2),
      state: z.string().min(2),
      postalCode: z.string().min(3),
      country: z.string().min(2),
      phone: z.string().optional(),
      isDefault: z.boolean().optional()
    })
    .optional()
});

export async function GET() {
  try {
    const session = await auth();
    if (session?.user?.role !== 'admin') {
      throw new ApiError('Admin access required.', 403);
    }

    await connectMongo();
    const users = await User.find({}, { password: 0 }).sort({ createdAt: -1 }).lean();
    return createApiResponse({ users });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    await connectMongo();
    const payload = registerUserSchema.parse(await request.json());
    const existing = await User.findOne({ email: payload.email }).lean();

    if (existing) {
      throw new ApiError('A user with this email already exists.', 409);
    }

    const password = await bcrypt.hash(payload.password, 12);
    const [user] = await User.create([
      {
        name: payload.name,
        email: payload.email,
        password,
        role: payload.role ?? 'user',
        addresses: payload.address ? [payload.address] : []
      }
    ]);

    return createApiResponse(
      {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          addresses: user.addresses
        }
      },
      201
    );
  } catch (error) {
    return handleApiError(error);
  }
}
