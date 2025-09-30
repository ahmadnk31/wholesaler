import { HeroSection } from "@/components/sections/hero-section";
import { FeaturedCategories } from "@/components/sections/featured-categories";
import { TodaysDeals } from "@/components/sections/todays-deals";
import { NewArrivals } from "@/components/sections/new-arrivals";
import { PopularBrands } from "@/components/sections/popular-brands";
import { TrustIndicators } from "@/components/sections/trust-indicators";

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <FeaturedCategories />
      <TodaysDeals />
      <NewArrivals />
      <PopularBrands />
      <TrustIndicators />
    </div>
  );
}
