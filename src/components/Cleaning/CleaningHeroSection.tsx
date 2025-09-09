// components/HeroSection.jsx

import Image from 'next/image';
import React from 'react';
import { FaStar } from 'react-icons/fa';
import PageLayout from '../layout/PageLayout';
import { HeroDataTypes } from '@/assets/data/house-keeping/keepingHeroData';



// The component now accepts 'data' as a prop
const CleaningHeroSection: React.FC<{ data: HeroDataTypes }> = ({ data }) => {
  
  return (
    <div className="bg-no-repeat bg-[length:100%_130%] bg-top 
         bg-[url('https://www.wecasa.fr/packs/media/images/components/base/container/gradient-hero-banner-mobile-a6f076440e786e4d47868ae072b97397.jpg')] 
         md:bg-[length:100%_170%] bg-[url('https://www.wecasa.fr/packs/media/images/components/base/container/gradient-hero-banner-desktop-46a4113be3830e4001a0b292b1bf7f74.jpg')]">
      <PageLayout variant="default">
        <div className="pt-[0.666rem] min-[52rem]:pt-6">
          <div className="flex flex-col w-full md:flex-row min-[51.2rem]:gap-[8.667rem]">
            {/* Left Side Content */}
            <div className="w-full md:w-[37.333rem] ">
              <h1 className="text-3xl font-black leading-tight text-black mb-1">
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

              <div className="hidden md:flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 w-full sm:w-auto">
                <button className="flex-1 sm:flex-none inline-flex items-center cursor-pointer justify-center px-6 py-3 lg:py-0 rounded-full font-semibold transition duration-300 ease-in-out text-white bg-gray-800 hover:bg-gray-700">
                  {data.buttons.primary.text}
                </button>

                <button className="flex-1 sm:flex-none inline-flex items-center cursor-pointer justify-center px-6 py-3 rounded-full font-semibold transition duration-300 ease-in-out text-gray-800 border border-gray-800 hover:bg-gray-200">
                  {data.buttons.secondary.text}
                </button>
              </div>
            </div>

            {/* Right Side */}
            {/* mobile image content */}
            <div className="mt-[1.333rem] text-center md:hidden">
              <Image
                height={500}
                width={500}
                className='border-1 rounded-[1.333rem] border-black'
                src={data.mobileImage.src}
                alt={data.mobileImage.alt}
              />
            </div>
            {/* desktop image content */}
            <div className="hidden md:block">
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