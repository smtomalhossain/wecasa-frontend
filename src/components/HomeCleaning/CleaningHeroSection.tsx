// components/HeroSection.jsx

import Image from 'next/image';
import React from 'react';
import { FaStar } from 'react-icons/fa';
import PageLayout from '../layout/PageLayout';
import { HeroDataTypes } from '@/assets/data/house-keeping/keepingHeroData';



// The component now accepts 'data' as a prop
const CleaningHeroSection: React.FC<{ data: HeroDataTypes }> = ({ data }) => {
  
  return (
    <div className="relative bg-no-repeat bg-[length:100%_130%] bg-top 
         bg-[url('https://www.wecasa.fr/packs/media/images/components/base/container/gradient-hero-banner-mobile-a6f076440e786e4d47868ae072b97397.jpg')] 
         md:bg-[length:100%_170%] bg-[url('https://www.wecasa.fr/packs/media/images/components/base/container/gradient-hero-banner-desktop-46a4113be3830e4001a0b292b1bf7f74.jpg')]">
      {/* Background overlay for better content visibility */}
      <div className="absolute inset-0 bg-white/10 z-0"></div>
      <PageLayout variant="default">
        <div className="relative z-10 pt-8 pb-8">
          <div className="flex flex-col w-full md:flex-row gap-4">
            {/* Left Side Content */}
            <div className="w-full md:w-[37.333rem] relative z-20 flex-shrink-0">
              <h1 className="text-3xl font-black leading-tight text-black mb-4">
                {data.mainTitle}
              </h1>

              <div className="flex items-center mb-6">
                <span className="text-black text-lg flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FaStar key={i} className="w-5 h-5" />
                  ))}
                </span>
                <span className="text-black ml-2 text-sm ">
                  {data.rating.value}/5 - {data.rating.totalReviews} <span className='underline cursor-pointer'>{data.rating.label}</span>
                </span>
              </div>

              <ul className="text-lg text-black mb-4 flex flex-col gap-2 text-left">
                {data.bullets.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <li key={index} className="flex items-center gap-4">
                      {Icon && <Icon />}
                      {item.text}
                    </li>
                  );
                })}
              </ul>

              <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4 w-full">
                <button className="flex-1 inline-flex items-center cursor-pointer justify-center px-6 py-3 rounded-full font-semibold transition duration-300 ease-in-out text-white bg-gray-800 hover:bg-gray-700 text-center">
                  <span className="text-center leading-tight">{data.buttons.primary.text}</span>
                </button>

                <button className="flex-1 inline-flex items-center cursor-pointer justify-center px-6 py-3 rounded-full font-semibold transition duration-300 ease-in-out text-gray-800 border border-gray-800 hover:bg-gray-200 text-center">
                  <span className="text-center leading-tight">{data.buttons.secondary.text}</span>
                </button>
              </div>
            </div>

            {/* Right Side */}
            {/* mobile image content */}
            <div className="mt-8 text-center md:hidden relative z-20 w-full">
              <Image
                height={400}
                width={400}
                className='border-1 rounded-[1.333rem] border-black mx-auto'
                src={data.mobileImage.src}
                alt={data.mobileImage.alt}
              />
            </div>
            {/* desktop image content */}
            <div className="hidden md:block relative z-20 flex-shrink-0">
              <Image
                width={500}
                height={500}
                className='border-1 rounded-[1.333rem] border-black'
                src={data.desktopImage.src}
                alt={data.desktopImage.alt}
              />
            </div>
          </div>
        </div>
      </PageLayout>
    </div>
  );
};

export default CleaningHeroSection;