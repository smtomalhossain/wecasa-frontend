import Features from "@/components/Cleaning/Features";
import { cleaningHeroData } from "@/assets/data/home-cleaning/heroSectionData";
import Review from "@/components/Cleaning/Review";
import FindKeeper from "@/components/Cleaning/FindKeeper";
import ServiceCard from "@/components/Home/ServiceCard";
import About from "@/components/Cleaning/About";
import BreadCrumb from "@/components/Cleaning/BreadCrumb";
import StickyButton from "@/components/layout/StickyButton";
import CleaningHeroSection from "@/components/Cleaning/CleaningHeroSection";

const Cleaning = () => {
    return (
       <>
       <CleaningHeroSection data={cleaningHeroData} />
       <Features />
       <Review />
       <ServiceCard/>
       <FindKeeper/>
       <About/>
       <BreadCrumb/>
       <StickyButton/>
       </>
    );
}

export default Cleaning;
