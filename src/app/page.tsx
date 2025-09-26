import { HeroSection } from '@/components/home/hero-section';
import { FeaturedCategories } from '@/components/home/featured-categories';
import { FeaturedProducts } from '@/components/home/featured-products';
import { AiRecommendations } from '@/components/home/ai-recommendations';

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <FeaturedCategories />
        <FeaturedProducts />
      </div>
      <AiRecommendations />
    </div>
  );
}
