"use client";

import { StepEightData } from "@/assets/data/booking-cleaning/data";
import { useState } from "react";



export default function StepEight() {
  const [primarySelected, setPrimarySelected] = useState<string | null>(null);
  const [secondarySelected, setSecondarySelected] = useState<string[]>([]);

  const handleClick = (time: string) => {
    if (primarySelected === time) {
      // Clicking primary again → clear all
      setPrimarySelected(null);
      setSecondarySelected([]);
    } else if (!primarySelected) {
      // No primary → set clicked as primary
      setPrimarySelected(time);
    } else {
      // Primary exists → toggle secondary selection
      setSecondarySelected(prev => 
        prev.includes(time) ? prev.filter(t => t !== time) : [...prev, time]
      );
    }
  };

  return (
    <div className="flex flex-col items-center justify-start bg-white mb-20">
      <h1 className="text-3xl font-extrabold mb-2 text-gray-800 self-start w-full">
        Quel horaire pour vos sessions ?
      </h1>
      <p className="text-gray-600 text-base mb-8 self-start w-full">
        Vous êtes flexible ? Sélectionnez plusieurs créneaux.
      </p>

      <div className="grid grid-cols-4 md:grid-cols-6 gap-3 w-full mb-8">
        {StepEightData.map((slot) => {
          const isPrimary = primarySelected === slot.time;
          const isSecondary = secondarySelected.includes(slot.time);

          return (
            <div
              key={slot.time}
              onClick={() => handleClick(slot.time)}
              className={`
                flex flex-col items-center justify-center p-2 rounded-lg cursor-pointer
                transition-all duration-200 ease-in-out border
                ${isPrimary
                  ? 'bg-gradient-to-r from-orange-400 to-pink-500 border-transparent text-white shadow-md hover:shadow-[0_8px_20px_-2px_rgba(0,0,0,0.15)]'
                  : isSecondary
                    ? 'bg-white border-3 border-orange-400 shadow hover:shadow-[0_8px_20px_-2px_rgba(0,0,0,0.15)]'
                    : 'bg-white border-gray-200 text-gray-800 hover:border-gray-300 hover:shadow-[0_8px_20px_-2px_rgba(0,0,0,0.15)]'
                }
              `}
            >
              <span className={`font-medium ${isPrimary ? 'text-white' : isSecondary ? 'text-orange-400' : 'text-gray-800'}`}>
                {slot.time}
              </span>
              {slot.price && (
                <span className={`text-xs ${isPrimary ? 'text-white' : isSecondary ? 'text-orange-400' : 'text-gray-500'}`}>
                  {slot.price}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
