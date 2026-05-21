import bcrypt from 'bcryptjs';
import { NextResponse, type NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { resetPasswordSchema } from '@/lib/auth-schemas';
import { hashResetToken } from '@/lib/password-reset';

export async function POST(request: NextRequest) {
  try {
    const body = resetPasswordSchema.parse(await request.json());
    const hashedToken = hashResetToken(body.token);

    const tokenRecord = await prisma.verificationToken.findUnique({
      where: { token: hashedToken }
    });

    if (!tokenRecord || tokenRecord.expires < new Date()) {
      return NextResponse.json({ error: 'The reset link is invalid or expired.' }, { status: 400 });
    }

    const passwordHash = await bcrypt.hash(body.password, 12);

    await prisma.user.update({
      where: { email: tokenRecord.identifier },
      data: { passwordHash }
    });

    await prisma.verificationToken.delete({
      where: { token: hashedToken }
    });

    return NextResponse.json({ message: 'Password updated successfully.' });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to reset password.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
