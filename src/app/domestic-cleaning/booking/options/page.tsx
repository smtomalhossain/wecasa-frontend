"use client";

import React from 'react';
// import { useRouter } from 'next/navigation';
import { useBookingStore } from '@/stores/bookingStore';
import { TbIroningFilled } from 'react-icons/tb';
import { PiSprayBottleFill } from 'react-icons/pi';

export default function BookingOptionsStep() {
  const { options, setOptions } = useBookingStore();
  // const router = useRouter();
  // const [isWecasaClubEnabled, setIsWecasaClubEnabled] = useState(false);

  const handleOptionChange = (key: keyof typeof options, value: boolean) => {
    setOptions({ ...options, [key]: value });
  };

  // const handleNext = () => {
  //   router.push('/domestic-cleaning/booking/animals');
  // };

  // const toggleWecasaClub = () => {
  //   setIsWecasaClubEnabled(!isWecasaClubEnabled);
  // };

  return (
    <>
      {/* Main Content */}
      <div className="bg-white w-full lg:pb-20 pb-12">
        {/* Header */}
        <div className="lg:mb-8 mb-4">
          <h1 className="lg:text-3xl text-2xl font-bold text-gray-900 mb-2">
            Do you have any additional needs?
          </h1>
        </div>

        {/* Options */}
        <div className="lg:space-y-4 space-y-3 max-w-md">
          {/* Ironing Option */}
          <div 
            className={`relative border-2 shadow-sm rounded-xl lg:p-6 p-4 cursor-pointer transition-all ${
              options.ironing
                ? 'border-orange-500 border-2 bg-orange-50'
                : 'border-transparent hover:border-transparent bg-white'
            }`}
            onClick={() => handleOptionChange('ironing', !options.ironing)}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center lg:space-x-4 space-x-3">
                {/* Ironing Icon */}
                <div className="flex items-center justify-center">
                <TbIroningFilled className='w-7 h-7 text-gray-700' />

                </div>
                <h3 className="font-semibold text-gray-900 text-sm lg:text-base">Ironing</h3>
              </div>
              <div className="flex items-center lg:space-x-3 space-x-2">
                <span className="text-sm lg:text-base text-gray-600">+2 €/h</span>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    // Handle info button click
                  }}
                  className="lg:w-6 lg:h-6 w-5 h-5 bg-gray-600 rounded-full flex items-center justify-center"
                >
                  <span className="text-white text-xs font-bold">i</span>
                </button>
              </div>
            </div>
          </div>

          {/* Household Products Option */}
          <div 
            className={`relative border-2 shadow-sm rounded-xl lg:p-6 p-4 cursor-pointer transition-all ${
              options.householdProducts
                ? 'border-orange-500 border-2 bg-orange-50'
                : 'border-transparent hover:border-transparent bg-white'
            }`}
            onClick={() => handleOptionChange('householdProducts', !options.householdProducts)}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center lg:space-x-4 space-x-3">
                {/* Household Products Icon */}
                <div className="flex items-center justify-center">
                <PiSprayBottleFill className='w-7 h-7 text-gray-700' />

                </div>
                <h3 className="font-semibold text-gray-900 text-sm lg:text-base">Household products</h3>
              </div>
              <div className="flex items-center lg:space-x-3 space-x-2">
                <span className="text-sm lg:text-base text-gray-600">+3 €/h</span>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    // Handle info button click
                  }}
                  className="lg:w-6 lg:h-6 w-5 h-5 bg-gray-600 rounded-full flex items-center justify-center"
                >
                  <span className="text-white text-xs font-bold">i</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

    </>
  );
}
