"use client";

import React, { useState } from 'react';
// import { useRouter } from 'next/navigation';
import { useBookingStore } from '@/stores/bookingStore';
import { MdPets } from 'react-icons/md';
import { TbPawOff } from 'react-icons/tb';
import { IoIosInformationCircle } from 'react-icons/io';

export default function BookingAnimalsStep() {
  const { animals, setAnimals } = useBookingStore();
  // const router = useRouter();
  const [selectedOption, setSelectedOption] = useState<'yes' | 'no' | null>(animals?.hasPets ? 'yes' : 'no');

  const handleOptionSelect = (option: 'yes' | 'no') => {
    setSelectedOption(option);
    // Update store immediately for real-time cart updates
    setAnimals({
      hasPets: option === 'yes',
      petTypes: [],
      petCount: 0,
    });
  };

  // const handleNext = () => {
  //   router.push('/domestic-cleaning/booking/session/calendar');
  // };

  return (
    <>
      {/* Main Content */}
      <div className="bg-white w-full lg:pb-20 pb-12">
        {/* Header */}
        <div className="lg:mb-8 mb-4">
          <h1 className="lg:text-3xl text-2xl font-bold text-gray-900 mb-2">
            Do you own any pets?
          </h1>
        </div>

        {/* Options */}
        <div className="lg:space-y-4 space-y-3 max-w-md">
          {/* Yes Option */}
          <div 
            className={`relative border-2 shadow-sm rounded-xl lg:p-6 p-4 cursor-pointer transition-all ${
              selectedOption === 'yes'
                ? 'border-orange-500 border-2 bg-orange-50'
                : 'border-transparent hover:border-transparent bg-white'
            }`}
            onClick={() => handleOptionSelect('yes')}
          >
            <div className="flex items-center space-x-4">
              {/* Paw Print Icon */}
              <div className="flex items-center justify-center">
                <MdPets className='lg:w-6 lg:h-6 w-5 h-5' />
              </div>
              <h3 className="font-semibold text-gray-900 text-sm lg:text-base">Yes and I love them!</h3>
            </div>
          </div>

          {/* No Option */}
          <div 
            className={`relative border-2 shadow-sm rounded-xl lg:p-6 p-4 cursor-pointer transition-all ${
              selectedOption === 'no'
                ? 'border-orange-500 border-2 bg-orange-50'
                : 'border-transparent hover:border-transparent bg-white'
            }`}
            onClick={() => handleOptionSelect('no')}
          >
            <div className="flex items-center space-x-4">
              {/* No Pets Icon */}
              <div className="flex items-center justify-center">
                <TbPawOff className='lg:w-6 lg:h-6 w-5 h-5' />
              </div>
              <h3 className="font-semibold text-gray-900 text-sm lg:text-base">No, none</h3>
            </div>
          </div>
        </div>

        {/* Information Banner */}
        <div className="lg:mt-6 mt-4 bg-amber-100 rounded-lg lg:p-3 p-2 flex items-start space-x-2">
          <div className="flex items-center justify-center">
          <IoIosInformationCircle className='lg:w-5 lg:h-5 w-4 h-4' />
          </div>
          <div className="lg:text-sm text-xs text-gray-700">
            We ask for this information because some housekeepers are allergic.
          </div>
        </div>
      </div>

    </>
  );
}
