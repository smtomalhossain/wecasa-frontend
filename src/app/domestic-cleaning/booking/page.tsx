"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useBookingStore } from '@/stores/bookingStore';

export default function BookingAddressStep() {
  const { setAddress } = useBookingStore();
  const [address, setAddressValue] = useState('');
  const router = useRouter();

  const handleNext = () => {
    if (address.trim()) {
      // Parse address (simplified - in real app, you'd use a proper address service)
      const addressParts = address.split(',');
      const addressData = {
        address: addressParts[0]?.trim() || address,
        city: addressParts[1]?.trim() || '',
        postalCode: addressParts[2]?.trim() || '',
        additionalInfo: addressParts.length > 3 ? addressParts.slice(3).join(',').trim() : undefined,
      };
      
      setAddress(addressData);
      // Navigate to the next step
      router.push('/domestic-cleaning/booking/services');
    }
  };

  return (
    <div className="bg-white w-full">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Where will your cleaning take place?
        </h1>
        <div className="flex items-center space-x-2 text-gray-600">
          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
          </svg>
          <span>Your address allows us to find home helpers near you.</span>
        </div>
      </div>

      {/* Content */}
      <div className="mb-8">
        <div className="">
          <input
            type="text"
            value={address}
            onChange={(e) => setAddressValue(e.target.value)}
            placeholder="Your full address"
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:bg-white transition-colors"
            autoComplete="address-line1"
          />
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-center">
        <button
          onClick={handleNext}
          disabled={address.trim().length === 0}
          className="bg-gradient-to-r from-orange-400 via-red-500 to-pink-500 text-white px-8 py-3 rounded-full font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Here we go!
        </button>
      </div>
    </div>
  );
}