import { NextResponse, type NextRequest } from 'next/server';
import { auth } from '@/auth';
import { toggleHelpfulReviewVote } from '@/server/services/review-service';

type RouteParams = {
  params: Promise<{ reviewId: string }>;
};

export async function POST(_request: NextRequest, { params }: RouteParams) {
  const { reviewId } = await params;
  const session = await auth();

  if (!session?.user) {
    return NextResponse.json({ error: 'You must be signed in to vote helpful.' }, { status: 401 });
  }

  try {
    const result = await toggleHelpfulReviewVote({
      reviewId,
      userId: session.user.id
    });

    return NextResponse.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to update vote.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}