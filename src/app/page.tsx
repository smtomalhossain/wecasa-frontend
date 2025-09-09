import BreakingNews from "@/components/Home/BreakingNews";
import ServiceCategories from "@/components/Home/ServiceCategories";
import HeroSection from "@/components/Cleaning/HeroSection";
import Review from "@/components/Home/Review";
import ServiceCard from "@/components/Home/ServiceCard";
import TopCities from "@/components/Home/TopCities";
import VideoSection from "@/components/Home/VideoSection";
import { cleaningHeroData } from "@/assets/data/home-cleaning/heroSectionData";

export default function Home() {
  return (
    <>
      <HeroSection data={cleaningHeroData}/>
      <ServiceCategories />
      <ServiceCard />
      <Review />
      <VideoSection />
      <TopCities />
      <BreakingNews />
    </>
  );
}
