export type ReviewSort = 'newest' | 'helpful' | 'highest' | 'lowest';

export type ReviewImage = {
  id: string;
  url: string;
  alt: string | null;
  position: number;
};

export type ReviewItem = {
  id: string;
  rating: number;
  title: string;
  body: string;
  verifiedPurchase: boolean;
  helpfulVotesCount: number;
  authorName: string;
  authorImage: string | null;
  createdAt: string;
  images: ReviewImage[];
  viewerHelpful?: boolean;
};

export type ReviewSummary = {
  averageRating: number;
  totalReviews: number;
  verifiedReviews: number;
  recommendedPercent: number;
  ratingCounts: Record<1 | 2 | 3 | 4 | 5, number>;
};

export type ReviewPage = {
  reviews: ReviewItem[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
  hasMore: boolean;
  sort: ReviewSort;
  summary: ReviewSummary;
};

export type ReviewFormPayload = {
  rating: number;
  title: string;
  body: string;
  images: File[];
};