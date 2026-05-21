import { prisma } from '@/lib/prisma';
import type { ReviewFormPayload, ReviewItem, ReviewPage, ReviewSort, ReviewSummary } from '@/types/reviews';

type ReviewAuthor = {
  id: string;
  name: string | null | undefined;
  image: string | null | undefined;
};

const DEFAULT_PAGE_SIZE = 4;

function sanitizeText(value: string) {
  return value.trim().replace(/\s+/g, ' ');
}

function validateReviewBody(payload: ReviewFormPayload) {
  const title = sanitizeText(payload.title);
  const body = sanitizeText(payload.body);

  if (payload.rating < 1 || payload.rating > 5) {
    throw new Error('Rating must be between 1 and 5.');
  }

  if (title.length < 3 || title.length > 80) {
    throw new Error('Review title must be between 3 and 80 characters.');
  }

  if (body.length < 20 || body.length > 1000) {
    throw new Error('Review body must be between 20 and 1000 characters.');
  }

  if (payload.images.length > 4) {
    throw new Error('You can upload up to 4 review images.');
  }
}

function mapReview(review: {
  id: string;
  rating: number;
  title: string;
  body: string;
  verifiedPurchase: boolean;
  helpfulVotesCount: number;
  authorName: string;
  authorImage: string | null;
  createdAt: Date;
  images: { id: string; url: string; alt: string | null; position: number }[];
  votes?: { userId: string }[];
}): ReviewItem {
  return {
    id: review.id,
    rating: review.rating,
    title: review.title,
    body: review.body,
    verifiedPurchase: review.verifiedPurchase,
    helpfulVotesCount: review.helpfulVotesCount,
    authorName: review.authorName,
    authorImage: review.authorImage,
    createdAt: review.createdAt.toISOString(),
    images: review.images
      .slice()
      .sort((left, right) => left.position - right.position)
      .map((image) => ({ id: image.id, url: image.url, alt: image.alt, position: image.position }))
  };
}

function buildSummary(data: {
  totalReviews: number;
  averageRating: number | null;
  verifiedReviews: number;
  ratingCounts: Partial<Record<1 | 2 | 3 | 4 | 5, number>>;
}): ReviewSummary {
  const ratingCounts = {
    1: data.ratingCounts[1] ?? 0,
    2: data.ratingCounts[2] ?? 0,
    3: data.ratingCounts[3] ?? 0,
    4: data.ratingCounts[4] ?? 0,
    5: data.ratingCounts[5] ?? 0
  } as const;

  const positiveReviews = ratingCounts[4] + ratingCounts[5];

  return {
    averageRating: Number((data.averageRating ?? 0).toFixed(1)),
    totalReviews: data.totalReviews,
    verifiedReviews: data.verifiedReviews,
    recommendedPercent: data.totalReviews > 0 ? Math.round((positiveReviews / data.totalReviews) * 100) : 0,
    ratingCounts
  };
}

async function getProductForReview(slug: string) {
  return prisma.product.findUnique({
    where: { slug },
    select: {
      id: true,
      slug: true,
      name: true
    }
  });
}

async function getSummaryByProductId(productId: string): Promise<ReviewSummary> {
  const [aggregate, verifiedReviews, groupBy] = await Promise.all([
    prisma.review.aggregate({
      where: { productId, isApproved: true },
      _avg: { rating: true },
      _count: { rating: true }
    }),
    prisma.review.count({
      where: { productId, isApproved: true, verifiedPurchase: true }
    }),
    prisma.review.groupBy({
      by: ['rating'],
      where: { productId, isApproved: true },
      _count: { rating: true }
    })
  ]);

  const ratingCounts = groupBy.reduce(
    (accumulator, entry) => {
      accumulator[entry.rating as 1 | 2 | 3 | 4 | 5] = entry._count.rating;
      return accumulator;
    },
    { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 } as Record<1 | 2 | 3 | 4 | 5, number>
  );

  return buildSummary({
    totalReviews: aggregate._count.rating,
    averageRating: aggregate._avg.rating,
    verifiedReviews,
    ratingCounts
  });
}

function buildOrderBy(sort: ReviewSort) {
  switch (sort) {
    case 'helpful':
      return [{ helpfulVotesCount: 'desc' as const }, { createdAt: 'desc' as const }];
    case 'highest':
      return [{ rating: 'desc' as const }, { createdAt: 'desc' as const }];
    case 'lowest':
      return [{ rating: 'asc' as const }, { createdAt: 'desc' as const }];
    case 'newest':
    default:
      return [{ createdAt: 'desc' as const }];
  }
}

async function getViewerHelpfulReviewIds(reviewIds: string[], userId?: string) {
  if (!userId || reviewIds.length === 0) {
    return new Set<string>();
  }

  const votes = await prisma.reviewVote.findMany({
    where: {
      userId,
      reviewId: { in: reviewIds },
      helpful: true
    },
    select: {
      reviewId: true
    }
  });

  return new Set(votes.map((vote) => vote.reviewId));
}

export async function getReviewSnapshotBySlug(options: {
  productSlug: string;
  page?: number;
  pageSize?: number;
  sort?: ReviewSort;
  viewerUserId?: string;
}) : Promise<ReviewPage> {
  const product = await getProductForReview(options.productSlug);

  if (!product) {
    return {
      reviews: [],
      page: options.page ?? 1,
      pageSize: options.pageSize ?? DEFAULT_PAGE_SIZE,
      total: 0,
      totalPages: 0,
      hasMore: false,
      sort: options.sort ?? 'newest',
      summary: buildSummary({
        totalReviews: 0,
        averageRating: 0,
        verifiedReviews: 0,
        ratingCounts: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
      })
    };
  }

  const page = Math.max(1, options.page ?? 1);
  const pageSize = Math.min(12, Math.max(1, options.pageSize ?? DEFAULT_PAGE_SIZE));
  const sort = options.sort ?? 'newest';
  const where = { productId: product.id, isApproved: true };

  const [total, reviews, summary] = await Promise.all([
    prisma.review.count({ where }),
    prisma.review.findMany({
      where,
      orderBy: buildOrderBy(sort),
      skip: (page - 1) * pageSize,
      take: pageSize,
      select: {
        id: true,
        rating: true,
        title: true,
        body: true,
        verifiedPurchase: true,
        helpfulVotesCount: true,
        authorName: true,
        authorImage: true,
        createdAt: true,
        images: {
          select: {
            id: true,
            url: true,
            alt: true,
            position: true
          },
          orderBy: {
            position: 'asc'
          }
        }
      }
    }),
    getSummaryByProductId(product.id)
  ]);

  const reviewIds = reviews.map((review) => review.id);
  const viewerHelpfulIds = await getViewerHelpfulReviewIds(reviewIds, options.viewerUserId);

  return {
    reviews: reviews.map((review) => ({
      ...mapReview(review),
      viewerHelpful: viewerHelpfulIds.has(review.id)
    })),
    page,
    pageSize,
    total,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
    hasMore: page * pageSize < total,
    sort,
    summary
  };
}

async function fileToDataUrl(file: File) {
  const buffer = Buffer.from(await file.arrayBuffer());
  return `data:${file.type};base64,${buffer.toString('base64')}`;
}

export async function createProductReview(options: {
  productSlug: string;
  author: ReviewAuthor;
  payload: ReviewFormPayload;
}) {
  validateReviewBody(options.payload);

  const product = await getProductForReview(options.productSlug);

  if (!product) {
    throw new Error('Product not found.');
  }

  const verifiedPurchase = await prisma.orderItem.count({
    where: {
      productId: product.id,
      order: {
        userId: options.author.id,
        paymentStatus: 'PAID',
        status: {
          in: ['PAID', 'SHIPPED', 'COMPLETED']
        }
      }
    }
  });

  const created = await prisma.review.create({
    data: {
      productId: product.id,
      userId: options.author.id,
      authorName: options.author.name ?? 'Verified customer',
      authorImage: options.author.image ?? null,
      rating: options.payload.rating,
      title: sanitizeText(options.payload.title),
      body: sanitizeText(options.payload.body),
      verifiedPurchase: verifiedPurchase > 0,
      images: {
        create: await Promise.all(
          options.payload.images.map(async (image, index) => {
            if (!image.type.startsWith('image/')) {
              throw new Error('Only image files are allowed.');
            }

            if (image.size > 5 * 1024 * 1024) {
              throw new Error('Each review image must be smaller than 5MB.');
            }

            return {
              url: await fileToDataUrl(image),
              alt: image.name,
              position: index
            };
          })
        )
      }
    },
    select: {
      id: true,
      rating: true,
      title: true,
      body: true,
      verifiedPurchase: true,
      helpfulVotesCount: true,
      authorName: true,
      authorImage: true,
      createdAt: true,
      images: {
        select: {
          id: true,
          url: true,
          alt: true,
          position: true
        },
        orderBy: { position: 'asc' }
      }
    }
  });

  return mapReview(created);
}

export async function toggleHelpfulReviewVote(options: { reviewId: string; userId: string }) {
  const review = await prisma.review.findUnique({
    where: { id: options.reviewId },
    select: {
      id: true,
      helpfulVotesCount: true
    }
  });

  if (!review) {
    throw new Error('Review not found.');
  }

  const existingVote = await prisma.reviewVote.findUnique({
    where: {
      reviewId_userId: {
        reviewId: options.reviewId,
        userId: options.userId
      }
    }
  });

  if (existingVote) {
    await prisma.$transaction([
      prisma.reviewVote.delete({
        where: { id: existingVote.id }
      }),
      prisma.review.update({
        where: { id: options.reviewId },
        data: { helpfulVotesCount: Math.max(0, review.helpfulVotesCount - 1) }
      })
    ]);

    return {
      isHelpful: false,
      helpfulVotesCount: Math.max(0, review.helpfulVotesCount - 1)
    };
  }

  await prisma.$transaction([
    prisma.reviewVote.create({
      data: {
        reviewId: options.reviewId,
        userId: options.userId,
        helpful: true
      }
    }),
    prisma.review.update({
      where: { id: options.reviewId },
      data: { helpfulVotesCount: review.helpfulVotesCount + 1 }
    })
  ]);

  return {
    isHelpful: true,
    helpfulVotesCount: review.helpfulVotesCount + 1
  };
}