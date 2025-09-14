"use client";

import React, { useState } from 'react';
// import { useRouter } from 'next/navigation';
import { useBookingStore } from '@/stores/bookingStore';

// Generate time slots from 07:00 to 22:00 in 30-minute intervals
const generateTimeSlots = () => {
  const slots = [];
  for (let hour = 7; hour <= 22; hour++) {
    for (let minute = 0; minute < 60; minute += 30) {
      if (hour === 22 && minute > 0) break; // Stop at 22:00
      const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
      const displayTime = hour < 12 
        ? `${hour === 0 ? 12 : hour}:${minute.toString().padStart(2, '0')}`
        : hour === 12 
        ? `12:${minute.toString().padStart(2, '0')}`
        : `${hour - 12}:${minute.toString().padStart(2, '0')} p.m.`;
      
      slots.push({
        value: timeString,
        display: displayTime,
        isAM: hour < 12
      });
    }
  }
  return slots;
};

export default function BookingHourStep() {
  const { setSession, session } = useBookingStore();
  // const router = useRouter();
  const [selectedSlots, setSelectedSlots] = useState<string[]>(session?.timeSlot ? session.timeSlot.split(',') : []);

  const timeSlots = generateTimeSlots();

  const handleSlotSelect = (timeValue: string) => {
    let newSelectedSlots;
    if (selectedSlots.includes(timeValue)) {
      // Remove slot if already selected
      newSelectedSlots = selectedSlots.filter(slot => slot !== timeValue);
    } else {
      // Add slot if not selected
      newSelectedSlots = [...selectedSlots, timeValue];
    }
    
    setSelectedSlots(newSelectedSlots);
    
    // Update store immediately for real-time cart updates
    setSession({
      date: session?.date || '',
      time: newSelectedSlots[0] || '', // Primary time slot
      timeSlot: newSelectedSlots.join(',')
    });
  };

  // const handleNext = () => {
  //   if (selectedSlots.length > 0) {
  //     router.push('/domestic-cleaning/booking/signup/option');
  //   }
  // };

  // Format date for display
  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  // Format time for display
  // const formatTime = (timeString: string) => {
  //   if (!timeString) return '';
  //   const [hours, minutes] = timeString.split(':');
  //   const hour = parseInt(hours);
  //   const minute = parseInt(minutes);
  //   
  //   if (hour === 0) {
  //     return `12:${minutes} AM`;
  //   } else if (hour < 12) {
  //     return `${hour}:${minutes} AM`;
  //   } else if (hour === 12) {
  //     return `12:${minutes} PM`;
  //   } else {
  //     return `${hour - 12}:${minutes} PM`;
  //   }
  // };

  return (
    <>
      {/* Main Content */}
      <div className="bg-white w-full lg:pb-20 pb-12">
        {/* Header */}
        <div className="lg:mb-8 mb-6">
          <h1 className="lg:text-3xl text-2xl font-bold text-gray-900 mb-2">
            What are your availability on {session?.date ? formatDate(session.date) : 'Sunday, September 21'}?
          </h1>
          <p className="text-gray-600">
            Are you flexible? Select <span className="font-bold">multiple slots</span>.
          </p>
        </div>

        {/* Time Slots Grid */}
        <div className="grid xl:grid-cols-6 lg:grid-cols-5 md:grid-cols-6 grid-cols-4 gap-2 lg:max-w-4xl max-w-2xl">
          {timeSlots.map((slot) => {
            const isSelected = selectedSlots.includes(slot.value);
            
            return (
              <button
                key={slot.value}
                onClick={() => handleSlotSelect(slot.value)}
                className={`lg:p-2 p-1 text-center rounded-lg border-2 transition-all ${
                  isSelected
                    ? 'bg-gradient-to-r from-orange-400 to-pink-400 text-white border-orange-400'
                    : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="font-medium lg:text-sm text-xs">{slot.display}</div>
                <div className="lg:text-xs text-xs mt-1 text-gray-500">+5 €/h</div>
              </button>
            );
          })}
        </div>
      </div>

    </>
  );
}
