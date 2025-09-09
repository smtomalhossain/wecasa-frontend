import { keepingHeroData } from '@/assets/data/house-keeping/keepingHeroData';
import { KeepingReviewData } from '@/assets/data/house-keeping/keepingReviewData';
import CleaningHeroSection from '@/components/Cleaning/CleaningHeroSection';
import Features from '@/components/Cleaning/Features';
import Review from '@/components/Cleaning/Review';
import ServiceCard from '@/components/Home/ServiceCard';
import React from 'react';

const HouseKeeping = () => {
    return (
        <>
            <CleaningHeroSection data={keepingHeroData} />
            <Features/>
            <ServiceCard/>
            <Review data={KeepingReviewData}/>
        </>
    );
}

export default HouseKeeping;
