"use client";

import React from 'react';

interface BottomNavigationProps {
  onNext: () => void;
  disabled?: boolean;
  buttonText?: string;
}

export default function BottomNavigation({ 
  onNext, 
  disabled = false, 
  buttonText = "Following" 
}: BottomNavigationProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 lg:p-4 p-3 z-50">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={onNext}
          disabled={disabled}
          className="w-fit bg-gradient-to-r from-orange-400 via-red-500 to-pink-500 text-white lg:px-12 px-8 py-3 rounded-full font-medium lg:text-base text-sm hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
}
