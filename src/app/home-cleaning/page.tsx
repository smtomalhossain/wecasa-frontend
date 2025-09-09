import Features from "@/components/Cleaning/Features";
import HeroSection from "@/components/Cleaning/HeroSection";
import { cleaningHeroData } from "@/assets/data/home-cleaning/heroSectionData";
import Review from "@/components/Cleaning/Review";
import FindKeeper from "@/components/Cleaning/FindKeeper";
import ServiceCard from "@/components/Home/ServiceCard";
import About from "@/components/Cleaning/About";
import BreadCrumb from "@/components/Cleaning/BreadCrumb";

const Cleaning = () => {
    return (
       <>
       <HeroSection data={cleaningHeroData} />
       <Features />
       <Review />
       <ServiceCard/>
       <FindKeeper/>
       <About/>
       <BreadCrumb/>
       </>
    );
}

export default Cleaning;
