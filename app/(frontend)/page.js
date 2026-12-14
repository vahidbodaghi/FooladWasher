import HeroSection from "@/components/frontend/home/Hero/HeroSection";
import CategoriesSection from "@/components/frontend/home/categories/CategoriesSection";
import BrandsSection from "@/components/frontend/home/brands/BrandsSection";
import BestSellingSection from "@/components/frontend/home/best-selling/BestSellingSection";
import WhyChooseUsSection from "@/components/frontend/home/why-choose-us/WhyChooseUsSection";
import LatestArticlesSection from "@/components/frontend/home/latest-articles/LatestArticlesSection";
import CallToActionSection from "@/components/frontend/home/cta/CallToActionSection";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <CategoriesSection />
      <BrandsSection />
      <BestSellingSection />
      <WhyChooseUsSection />
      <LatestArticlesSection />
      <CallToActionSection />
    </main>
  );
}