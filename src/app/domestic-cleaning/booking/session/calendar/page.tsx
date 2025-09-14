"use client";

import React, { useState } from 'react';
// import { useRouter } from 'next/navigation';
import { useBookingStore } from '@/stores/bookingStore';

export default function BookingCalendarStep() {
  const { setSession, session } = useBookingStore();
  // const router = useRouter();
  const [currentMonth, setCurrentMonth] = useState(new Date(2025, 8, 1)); // September 2025
  const [selectedDate, setSelectedDate] = useState<string>(session?.date || '');

  const handleDateSelect = (date: Date) => {
    const dateString = date.toISOString().split('T')[0];
    setSelectedDate(dateString);
    // Update store immediately for real-time cart updates
    setSession({
      date: dateString,
      time: session?.time || '',
      timeSlot: session?.timeSlot || ''
    });
  };

  // const handleNext = () => {
  //   if (selectedDate) {
  //     router.push('/domestic-cleaning/booking/session/hour');
  //   }
  // };

  const handlePreviousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  // Generate calendar dates for the current month
  const generateCalendarDates = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const firstDayOfWeek = (firstDay.getDay() + 6) % 7; // Monday = 0
    const daysInMonth = lastDay.getDate();
    
    const dates = [];
    
    // Previous month days
    const prevMonth = new Date(year, month - 1, 0);
    for (let i = firstDayOfWeek - 1; i >= 0; i--) {
      dates.push({
        date: new Date(year, month - 1, prevMonth.getDate() - i),
        isCurrentMonth: false,
        isSelectable: false
      });
    }
    
    // Current month days
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      dates.push({
        date,
        isCurrentMonth: true,
        isSelectable: true
      });
    }
    
    // Next month days
    const remainingCells = 42 - dates.length; // 6 weeks * 7 days
    for (let day = 1; day <= remainingCells; day++) {
      dates.push({
        date: new Date(year, month + 1, day),
        isCurrentMonth: false,
        isSelectable: false
      });
    }
    
    return dates;
  };

  const isSunday = (date: Date) => date.getDay() === 0;

  return (
    <>
      {/* Main Content */}
      <div className="bg-white w-full lg:pb-20 pb-12">
        {/* Header */}
        <div className="lg:mb-8 mb-4">
          <h1 className="lg:text-3xl text-2xl font-bold text-gray-900 mb-2">
            Date of your session
          </h1>
        </div>

        {/* Calendar */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 lg:p-4 p-3 max-w-xl">
          {/* Month Navigation */}
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={handlePreviousMonth}
              className="lg:p-2 p-1 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <h2 className="lg:text-lg text-base font-semibold text-gray-900">
              {currentMonth.toLocaleDateString('en', { month: 'long', year: 'numeric' })}
            </h2>
            <button
              onClick={handleNextMonth}
              className="lg:p-2 p-1 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Day Headers */}
          <div className="grid grid-cols-7 gap-1 lg:mb-3 mb-2">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
              <div key={day} className="text-center lg:text-sm text-xs font-medium text-gray-500 lg:p-1.5 p-1">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1 lg:mb-3 mb-2">
            {generateCalendarDates().map(({ date, isCurrentMonth, isSelectable }, index) => {
              const dateString = date.toISOString().split('T')[0];
              const isSelected = selectedDate === dateString;
              const isSun = isSunday(date);
              
              return (
                <button
                  key={index}
                  onClick={() => isSelectable && handleDateSelect(date)}
                  disabled={!isSelectable}
                  className={`relative lg:p-2 p-1 cursor-pointer text-center rounded-lg transition-all ${
                    isSelected
                      ? 'bg-orange-500 text-white'
                      : !isCurrentMonth
                      ? 'text-gray-300 cursor-not-allowed'
                      : isSun
                      ? 'text-red-500 hover:bg-red-50'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <div className="lg:text-sm text-xs font-medium">{date.getDate()}</div>
                  {isCurrentMonth && isSun && (
                    <div className="text-xs text-gray-400 mt-1 whitespace-nowrap">+5 €/h</div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <p className="text-sm lg:text-base text-center text-gray-700 mt-4">Session on <span className="font-semibold">{selectedDate}</span></p>
      </div>

    </>
  );
}
