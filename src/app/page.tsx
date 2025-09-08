import BreakingNews from "@/components/Home/BreakingNews";
import ServiceCategories from "@/components/Home/ServiceCategories";
import HeroSection from "@/components/Home/HeroSection";
import Review from "@/components/Home/Review";
import ServiceCard from "@/components/Home/ServiceCard";
import TopCities from "@/components/Home/TopCities";
import VideoSection from "@/components/Home/VideoSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServiceCategories />
      <ServiceCard />
      <Review />
      <VideoSection />
      <TopCities />
      <BreakingNews />
    </>
  );
}
