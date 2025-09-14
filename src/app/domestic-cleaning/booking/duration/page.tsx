"use client";

import React, { useState } from 'react';
// import { useRouter } from 'next/navigation';
import { useBookingStore } from '@/stores/bookingStore';

const durationOptions = [
  { hours: 2, label: '2 hours' },
  { hours: 2.5, label: '2h30' },
  { hours: 3, label: '3h' },
  { hours: 3.5, label: '3:30 a.m.' },
  { hours: 4, label: '4h' },
  { hours: 4.5, label: '4:30 a.m.' },
  { hours: 5, label: '5h' },
  { hours: 6, label: '6 a.m.' },
  { hours: 7, label: '7 a.m.' },
];

export default function BookingDurationStep() {
  const { setDuration, duration } = useBookingStore();
  const [selectedDuration, setSelectedDuration] = useState<number | null>(duration?.hours || 6); // Default to 6 hours as shown in image
  // const router = useRouter();

  const handleDurationSelect = (hours: number) => {
    setSelectedDuration(hours);
    // Update store immediately for real-time cart updates
    setDuration({ hours });
  };

  // const handleNext = () => {
  //   if (selectedDuration) {
  //     router.push('/domestic-cleaning/booking/options');
  //   }
  // };

  return (
    <>
      {/* Main Content */}
      <div className="bg-white w-full lg:pb-20 pb-12">
        {/* Header */}
        <div className="lg:mb-8 mb-4">
          <h1 className="lg:text-3xl text-2xl font-bold text-gray-900 mb-2">
            Choose the length of your session
          </h1>
        </div>

        {/* Duration Options Grid */}
        <div className="grid grid-cols-5 gap-3 lg:mb-6 mb-4">
          {durationOptions.map((option) => (
            <button
              key={option.hours}
              onClick={() => handleDurationSelect(option.hours)}
              className={`lg:p-4 p-3 text-center rounded-lg border transition-all lg:text-sm text-xs ${
                selectedDuration === option.hours
                  ? 'border-orange-500 bg-orange-50 text-gray-900'
                  : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="font-medium">{option.label}</div>
            </button>
          ))}
        </div>

        {/* Recommendation Box */}
        <div className="bg-amber-100 rounded-lg lg:p-4 p-3 flex items-start space-x-3">
          <div className="lg:w-6 lg:h-6 w-5 h-5 bg-gray-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
            <span className="text-white text-sm font-bold">i</span>
          </div>
          <div className="lg:text-sm text-xs text-gray-700">
            Recommended for a cleaning area of 140 to 160m² (if you wish to include windows, allow extra time).
          </div>
        </div>
      </div>

    </>
  );
}
