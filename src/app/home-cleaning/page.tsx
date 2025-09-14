import Features from "@/components/HomeCleaning/Features";
import { cleaningHeroData } from "@/assets/data/home-cleaning/heroSectionData";
import Review from "@/components/HomeCleaning/Review";
import FindKeeper from "@/components/HomeCleaning/FindKeeper";
import ServiceCard from "@/components/Home/ServiceCard";
import About from "@/components/HomeCleaning/About";
import BreadCrumb from "@/components/HomeCleaning/BreadCrumb";
import StickyButton from "@/components/layout/StickyButton";
import CleaningHeroSection from "@/components/HomeCleaning/CleaningHeroSection";
import { cleaningReviewData } from "@/assets/data/home-cleaning/cleaningReviewData";

const Cleaning = () => {
    return (
       <>
       <CleaningHeroSection data={cleaningHeroData} />
       <Features />
       <Review data={cleaningReviewData}/>
       <ServiceCard/>
       <FindKeeper/>
       <About/>
       <BreadCrumb/>
       <StickyButton/>
       </>
    );
}

export default Cleaning;
