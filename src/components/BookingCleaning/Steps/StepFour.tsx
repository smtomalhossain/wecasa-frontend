"use client";

import { StepFourData } from "@/assets/data/booking-cleaning/data";
import { useState } from "react";
import { TbInfoOctagonFilled } from "react-icons/tb";


export default function StepFour() {
  const [selectedTime, setSelectedTime] = useState(StepFourData[2].text);

  return (
    <div className="flex flex-col items-center justify-center bg-white">
      <h1 className="text-3xl font-extrabold mb-6 text-gray-800 self-start">
        Choisissez la durée de vos sessions
      </h1>

      <div className="grid grid-cols-3 lg:grid-cols-5 gap-4 w-full mb-8">
        {StepFourData.map((option) => {
          const isActive = selectedTime === option.text;
          const showGradient = option.recommended && !isActive && selectedTime === StepFourData[2].text; // recommended + default active

          return (
            <div
              key={option.text}
              onClick={() => setSelectedTime(option.text)}
              className={`
                relative flex items-center justify-center  rounded-lg cursor-pointer
                transition-all duration-300 ease-in-out
                ${showGradient ? "bg-gradient-to-r from-orange-400 to-pink-500" : "bg-transparent"}
                ${isActive ? "scale-110 z-10" : "scale-100"}
              `}
            >
              <div
                className={`
                  flex items-center justify-center w-full h-full p-4 rounded-md text-center font-medium
                  ${isActive
                    ? "border-3 border-red-400 hover:shadow-[0_8px_20px_-2px_rgba(0,0,0,0.15)]"
                    : "shadow-[0_4px_20px_0_rgba(0,0,0,0.06)] hover:shadow-[0_8px_20px_-2px_rgba(0,0,0,0.15)] text-gray-700"
                  }
                `}
              >
                {option.text}
              </div>
            </div>
          );
        })}
      </div>

       {/* Info box */}
            
              <div className="w-full bg-[#f7eddb] text-black p-2 px-4 rounded-lg text-[13px]">
                <div className="flex gap-3 items-center">
                  <span>
                      <TbInfoOctagonFilled size={20}/>
                  </span>
                  <p className="">Recommandé pour une surface à nettoyer de 30 à 40m² (si vous souhaitez inclure les vitres, prévoir du temps supplémentaire).
                </p>
                </div>
              </div>
    </div>
  );
}
