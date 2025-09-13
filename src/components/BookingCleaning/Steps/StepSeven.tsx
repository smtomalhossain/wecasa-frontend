"use client";

import { useState } from "react";
import { IoIosArrowDropleft, IoIosArrowDropright } from "react-icons/io";

const days = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

export default function CalendarComponent() {
  const today = new Date();

  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [lastSelectedDate, setLastSelectedDate] = useState<number | null>(null);

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth);

  const dates: { day: number; disabled?: boolean }[] = [];
  const emptySlots = (firstDay + 6) % 7;
  for (let i = 0; i < emptySlots; i++) dates.push({ day: 0, disabled: true });

  for (let d = 1; d <= daysInMonth; d++) {
    let disabled = false;

    // Current month: past dates disabled
    if (currentMonth === today.getMonth() && currentYear === today.getFullYear()) {
      if (d < today.getDate()) disabled = true;
    }

    // Past months: all dates disabled
    if (currentYear < today.getFullYear() || (currentYear === today.getFullYear() && currentMonth < today.getMonth())) {
      disabled = true;
    }

    dates.push({ day: d, disabled });
  }

  const monthNames = [
    "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
    "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre",
  ];

  const handlePrevMonth = () => {
    const newMonth = currentMonth === 0 ? 11 : currentMonth - 1;
    const newYear = currentMonth === 0 ? currentYear - 1 : currentYear;
    setCurrentMonth(newMonth);
    setCurrentYear(newYear);
  };

  const handleNextMonth = () => {
    const newMonth = currentMonth === 11 ? 0 : currentMonth + 1;
    const newYear = currentMonth === 11 ? currentYear + 1 : currentYear;
    setCurrentMonth(newMonth);
    setCurrentYear(newYear);
  };

  // Determine which date is active
  const activeDate = (() => {
    // Current month → today or user-selected date
    if (currentMonth === today.getMonth() && currentYear === today.getFullYear()) {
      return lastSelectedDate && lastSelectedDate >= today.getDate()
        ? lastSelectedDate
        : today.getDate();
    }
    // Other months → last selected
    return lastSelectedDate;
  })();

  return (
    <div className="flex flex-col items-center justify-center mb-20">
      <h1 className="text-[26px] font-extrabold mb-3 text-gray-800 self-start">
        Date de votre première session
      </h1>

      <div className="bg-white rounded-lg shadow-[0_4px_20px_0_rgba(0,0,0,0.06)] p-6 w-full">
        <div className="flex justify-between items-center mb-6">
          <button onClick={handlePrevMonth} className="text-black transition-colors">
            <IoIosArrowDropleft className="w-9 h-9 cursor-pointer" />
          </button>
          <span className="text-xl font-bold text-gray-800">
            {monthNames[currentMonth]} {currentYear}
          </span>
          <button onClick={handleNextMonth} className="text-black transition-colors">
            <IoIosArrowDropright className="w-9 h-9 cursor-pointer" />
          </button>
        </div>

        <div className="grid grid-cols-7 text-center text-sm font-medium text-gray-500 mb-2">
          {days.map(day => <div key={day}>{day}</div>)}
        </div>

        <div className="grid grid-cols-7 gap-y-2 text-center">
          {dates.map((date, index) => (
            <div
              key={index}
              onClick={() => {
                if (!date.disabled && date.day !== 0) setLastSelectedDate(date.day);
              }}
              className={`
                relative flex items-center justify-center h-10 w-10 rounded-full cursor-pointer
                transition-all duration-200 ease-in-out
                ${date.day === 0
                  ? ""
                  : date.disabled
                  ? "text-gray-300 cursor-not-allowed"
                  : activeDate === date.day
                  ? "bg-red-400 text-white"
                  : "bg-white text-gray-800 hover:bg-gray-100"
                }
              `}
            >
              {date.day !== 0 ? date.day : ""}
            </div>
          ))}
        </div>
      </div>

      <div className="w-full max-w-lg mt-5 text-center text-[15px] text-gray-700 leading-relaxed">
        <p>
          <p className="font-bold">
            <span className="font-normal">Première session le</span> {activeDate} {monthNames[currentMonth]} {currentYear},
          </p>
          puis un <span className="font-bold">samedi</span> sur quatre.
        </p>
        <p className=" text-gray-500">
          Les dates de prestation sont modifiables par la suite.
        </p>
      </div>
    </div>
  );
}
