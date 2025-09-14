"use client";

import React from 'react';

interface BookingProgressProps {
  currentStep: number;
  totalSteps: number;
}

const stepLabels = [
  "Address",
  "Service",
  "Schedule", 
  "Duration",
  "Options",
  "Animals",
  "Calendar",
  "Hour",
  "Signup",
  "Account",
  "Recap"
];

export default function BookingProgress({ currentStep, totalSteps }: BookingProgressProps) {
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-sm font-medium text-gray-600">
            Step {currentStep} of {totalSteps}
          </h2>
          <span className="text-sm font-medium text-gray-600">
            {stepLabels[currentStep - 1]}
          </span>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-orange-400 via-red-500 to-pink-500 h-2 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
