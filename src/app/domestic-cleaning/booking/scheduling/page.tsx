"use client";

import React, { useState } from 'react';
// import { useRouter } from 'next/navigation';
import { useBookingStore } from '@/stores/bookingStore';

const scheduleOptions = [
  { id: 'weekly', label: 'Once a week', isPopular: true },
  { id: 'bi-weekly', label: 'Once every two weeks', isPopular: false },
  { id: 'monthly', label: 'Once a month', isPopular: false },
];

export default function BookingSchedulingStep() {
  const { setSchedule, schedule } = useBookingStore();
  const [selectedSchedule, setSelectedSchedule] = useState<string | null>(schedule?.frequency || null);
  // const router = useRouter();

  const handleScheduleSelect = (scheduleId: string) => {
    setSelectedSchedule(scheduleId);
    // Update store immediately for real-time cart updates
    setSchedule({ frequency: scheduleId as 'weekly' | 'bi-weekly' | 'monthly' });
  };

  // const handleNext = () => {
  //   if (selectedSchedule) {
  //     router.push('/domestic-cleaning/booking/duration');
  //   }
  // };

  return (
    <>
      {/* Main Content */}
      <div className="bg-white w-full lg:pb-20 pb-12">
        {/* Header */}
        <div className="lg:mb-8 mb-4">
          <h1 className="lg:text-3xl text-2xl font-bold text-gray-900 mb-2">
            Choose the frequency of your sessions
          </h1>
        </div>

        {/* Schedule Options */}
        <div className="lg:space-y-4 space-y-3 max-w-md">
          {scheduleOptions.map((option) => (
            <div
              key={option.id}
              className={`relative border-2 shadow-sm rounded-xl lg:p-6 p-4 cursor-pointer transition-all ${
                selectedSchedule === option.id
                  ? 'border-orange-500 border-2 bg-orange-50'
                  : 'border-transparent hover:border-transparent bg-white'
              }`}
              onClick={() => handleScheduleSelect(option.id)}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-900 text-sm lg:text-base">{option.label}</h3>
                {option.isPopular && (
                  <span className="bg-yellow-400 text-black lg:text-sm text-xs font-medium px-3 py-1 rounded-lg">
                    Popular
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

    </>
  );
}
