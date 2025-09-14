"use client";

import React from 'react';
import { useBookingStore } from '@/stores/bookingStore';

interface BookingStepLayoutProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  showNextButton?: boolean;
  nextButtonText?: string;
  onNext?: () => void;
  showBackButton?: boolean;
  onBack?: () => void;
}

export default function BookingStepLayout({
  title,
  subtitle,
  children,
  showNextButton = true,
  nextButtonText = "Following",
  onNext,
  showBackButton = true,
  onBack,
}: BookingStepLayoutProps) {
  const { nextStep, previousStep, currentStep } = useBookingStore();

  const handleNext = () => {
    if (onNext) {
      onNext();
    } else {
      nextStep();
    }
  };

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      previousStep();
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">{title}</h1>
        {subtitle && (
          <p className="text-gray-600">{subtitle}</p>
        )}
      </div>

      {/* Content */}
      <div className="mb-8">
        {children}
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center">
        <div>
          {showBackButton && currentStep > 1 && (
            <button
              onClick={handleBack}
              className="text-gray-600 hover:text-gray-800 font-medium"
            >
              ← Back
            </button>
          )}
        </div>
        
        <div>
          {showNextButton && (
            <button
              onClick={handleNext}
              className="bg-gradient-to-r from-orange-400 via-red-500 to-pink-500 text-white px-8 py-3 rounded-full font-medium hover:opacity-90 transition-opacity"
            >
              {nextButtonText}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
