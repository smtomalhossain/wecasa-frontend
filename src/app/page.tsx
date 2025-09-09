import BreakingNews from "@/components/Home/BreakingNews";
import ServiceCategories from "@/components/Home/ServiceCategories";
import Review from "@/components/Home/Review";
import ServiceCard from "@/components/Home/ServiceCard";
import TopCities from "@/components/Home/TopCities";
import VideoSection from "@/components/Home/VideoSection";
import HomeHeroSection from "@/components/Home/HomeHeroSection";


export default function Home() {
  return (
    <>
      <HomeHeroSection />
      <ServiceCategories />
      <ServiceCard />
      <Review />
      <VideoSection />
      <TopCities />
      <BreakingNews />
    </>
  );
}
