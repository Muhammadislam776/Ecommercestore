import { FeaturedProductsSection } from '@/components/sections/featured-products';
import { HeroSection } from '@/components/sections/hero-section';
import { ValuePropsSection } from '@/components/sections/value-props';

export default function MarketingPage() {
  return (
    <div className="flex flex-col gap-6 pb-16">
      <HeroSection />
      <FeaturedProductsSection />
      <ValuePropsSection />
    </div>
  );
}
