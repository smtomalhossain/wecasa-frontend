import BreakingNews from "@/components/Home/BreakingNews";
import ColorCard from "@/components/Home/ColorCard";
import HeroSection from "@/components/Home/HeroSection";
import Review from "@/components/Home/Review";
import ServiceCard from "@/components/Home/ServiceCard";
import TopClients from "@/components/Home/TopClients";
import VideoSection from "@/components/Home/VideoSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ColorCard />
      <ServiceCard />
      <Review />
      <VideoSection/> 
      <TopClients/>
      <BreakingNews/>
    </>
  );
}
