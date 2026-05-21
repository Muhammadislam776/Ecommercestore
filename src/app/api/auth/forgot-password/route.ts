import { NextResponse, type NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { forgotPasswordSchema } from '@/lib/auth-schemas';
import { buildResetUrl, generateResetToken, hashResetToken } from '@/lib/password-reset';

export async function POST(request: NextRequest) {
  try {
    const body = forgotPasswordSchema.parse(await request.json());
    const email = body.email.toLowerCase();
    const user = await prisma.user.findUnique({ where: { email } });

    if (user?.passwordHash) {
      const token = generateResetToken();
      const hashedToken = hashResetToken(token);
      const expires = new Date(Date.now() + 1000 * 60 * 60);

      await prisma.verificationToken.deleteMany({ where: { identifier: email } });
      await prisma.verificationToken.create({
        data: {
          identifier: email,
          token: hashedToken,
          expires
        }
      });

      const origin = process.env.NEXT_PUBLIC_APP_URL || request.nextUrl.origin;
      const resetUrl = buildResetUrl(origin, token);

      if (process.env.NODE_ENV !== 'production') {
        console.log(`[auth] password reset link for ${email}: ${resetUrl}`);
        return NextResponse.json({ message: 'If an account exists, a reset link has been generated.', resetUrl });
      }
    }

    return NextResponse.json({ message: 'If an account exists, a reset link has been sent.' });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to start password reset.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
