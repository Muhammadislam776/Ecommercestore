import { NextResponse, type NextRequest } from 'next/server';
import { auth } from '@/auth';
import { createProductReview, getReviewSnapshotBySlug } from '@/server/services/review-service';
import type { ReviewSort } from '@/types/reviews';

type RouteParams = {
  params: Promise<{ slug: string }>;
};

function readSort(value: string | null): ReviewSort {
  return value === 'helpful' || value === 'highest' || value === 'lowest' ? value : 'newest';
}

export async function GET(request: NextRequest, { params }: RouteParams) {
  const { slug } = await params;
  const searchParams = request.nextUrl.searchParams;
  const page = Number(searchParams.get('page') ?? '1');
  const pageSize = Number(searchParams.get('pageSize') ?? '4');
  const sort = readSort(searchParams.get('sort'));
  const session = await auth();

  const payload = await getReviewSnapshotBySlug({
    productSlug: slug,
    page: Number.isFinite(page) ? page : 1,
    pageSize: Number.isFinite(pageSize) ? pageSize : 4,
    sort,
    viewerUserId: session?.user?.id
  });

  return NextResponse.json(payload);
}

export async function POST(request: NextRequest, { params }: RouteParams) {
  const { slug } = await params;
  const session = await auth();

  if (!session?.user) {
    return NextResponse.json({ error: 'You must be signed in to leave a review.' }, { status: 401 });
  }

  const formData = await request.formData();
  const rating = Number(formData.get('rating'));
  const title = String(formData.get('title') ?? '');
  const body = String(formData.get('body') ?? '');
  const files = formData
    .getAll('images')
    .filter((value): value is File => value instanceof File && value.size > 0)
    .slice(0, 4);

  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return NextResponse.json({ error: 'Rating must be between 1 and 5.' }, { status: 400 });
  }

  try {
    const review = await createProductReview({
      productSlug: slug,
      author: {
        id: session.user.id,
        name: session.user.name,
        image: session.user.image
      },
      payload: {
        rating,
        title,
        body,
        images: files
      }
    });

    const snapshot = await getReviewSnapshotBySlug({
      productSlug: slug,
      page: 1,
      pageSize: 4,
      sort: 'newest',
      viewerUserId: session.user.id
    });

    return NextResponse.json({ review, summary: snapshot.summary }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to submit review.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}