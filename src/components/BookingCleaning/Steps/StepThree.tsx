"use client";

import { StepThreeData } from '@/assets/data/booking-cleaning/data';
import { useState } from 'react';



export default function StepThree() {
  const [selected, setSelected] = useState(StepThreeData[0].text);

  return (
    <>
      <div className="flex flex-col items-start justify-center bg-white mb-20">
        <h1 className="text-[26px] font-black mb-4 text-start text-gray-800">
          Choisissez la fréquence de vos sessions
        </h1>
        <div className="w-full max-w-sm space-y-4">
          {StepThreeData.map((option) => (
            <div
              key={option.text}
              onClick={() => setSelected(option.text)}
              className={`
                relative p-2 rounded-lg shadow-lg cursor-pointer 
                ${selected === option.text ? "border-3 inline-block border-red-400 hover:shadow-[0_8px_20px_-2px_rgba(0,0,0,0.15)]" : 'inline-block shadow-[0_4px_20px_0_rgba(0,0,0,0.06)] hover:shadow-[0_8px_20px_-2px_rgba(0,0,0,0.15)]'}
                }
              `}
            >
              <div className={`flex items-center gap-3 justify-between p-2 rounded-md  ${option.popular ? 'bg-white' : 'bg-white'}`}>
                <span className="text-gray-700 font-medium">
                  {option.text}
                </span>
                {option.popular && (
                  <span className="bg-yellow-400 text-black text-xs font-bold px-2 py-1 rounded-full">
                    Populaire
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}