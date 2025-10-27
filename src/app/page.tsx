import BestSellingProductsSection from "@/components/home/best-selling-products/best-selling-products-section";
import BrowseByCategorySection from "@/components/home/browse-by-category/browse-by-category-section";
import ExploreOurProductsSection from "@/components/home/explore-our-products/explore-our-products-section";
import FlashSalesSection from "@/components/home/flash-sales/flash-sales-section";
import HeroSection from "@/components/home/hero/hero-section";
import MusicExperienceBannerSection from "@/components/home/music-experience-banner/music-experience-banner-section";
import NewArrivalSection from "@/components/home/new-arrival/new-arrival-section";
import ServicesSection from "@/components/home/services/services-section";
import { Container, Divider } from "@mantine/core";

export default function Home() {
  return (
    <Container size="lg" flex={1} className="min-h-screen" py={10}>
      <HeroSection />
      <FlashSalesSection />
      <Divider h={2} w={"100%"} className="bg-gray-50" />
      <BrowseByCategorySection />
      <Divider h={2} w={"100%"} className="bg-gray-50" />
      <BestSellingProductsSection />
      <MusicExperienceBannerSection />
      <ExploreOurProductsSection />
      <NewArrivalSection />
      <ServicesSection />
    </Container>
  );
}
