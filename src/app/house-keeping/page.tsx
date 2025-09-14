import { keepingHeroData } from '@/assets/data/house-keeping/keepingHeroData';
import { KeepingReviewData } from '@/assets/data/house-keeping/keepingReviewData';
import CleaningHeroSection from '@/components/HomeCleaning/CleaningHeroSection';
import Features from '@/components/HomeCleaning/Features';
import Review from '@/components/HomeCleaning/Review';
import ServiceCard from '@/components/Home/ServiceCard';
import HouseMoving from '@/components/HouseKeeping/HouseMoving';
import React from 'react';
import TopArticles from '@/components/HouseKeeping/TopArticles';
import BreadCrumb from '@/components/HomeCleaning/BreadCrumb';
import AboutKeeping from '@/components/HouseKeeping/AboutKeeping';
import StickyButton from '@/components/layout/StickyButton';

const HouseKeeping = () => {
    return (
        <>
            <CleaningHeroSection data={keepingHeroData} />
            <Features/>
            <ServiceCard/>
            <Review data={KeepingReviewData}/>
            <HouseMoving/>
            <AboutKeeping/>
            <TopArticles/>
            <BreadCrumb/>
            <StickyButton/>
        </>
    );
}       

export default HouseKeeping;
