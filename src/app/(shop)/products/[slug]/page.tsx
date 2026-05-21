import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight } from 'lucide-react';
import { ProductDetailClient } from '@/components/product-detail/product-detail-client';
import { RelatedProducts } from '@/components/product-detail/related-products';
import { ProductReviewsSection } from '@/components/reviews/product-reviews-section';
import { getProductBySlug, getProductSlugs } from '@/data/products';
import { absoluteUrl, buildTitle } from '@/lib/seo';

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getProductSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: buildTitle('Product not found') };
  }

  const price = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: product.currency,
    maximumFractionDigits: 0
  }).format(product.price / 100);

  return {
    title: buildTitle(product.name),
    description: `${product.description} Available from ${price}.`,
    alternates: {
      canonical: absoluteUrl(`/products/${product.slug}`)
    },
    openGraph: {
      title: product.name,
      description: product.description,
      url: absoluteUrl(`/products/${product.slug}`),
      type: 'product'
    }
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="container space-y-10 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/" className="transition-colors hover:text-foreground">
          Home
        </Link>
        <ChevronRight className="h-4 w-4" />
        <Link href="/products" className="transition-colors hover:text-foreground">
          Products
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="truncate text-foreground" aria-current="page">
          {product.name}
        </span>
      </nav>

      <ProductDetailClient product={product} />

      <ProductReviewsSection productSlug={product.slug} />

      <RelatedProducts currentProductId={product.id} category={product.category} />
    </div>
  );
}