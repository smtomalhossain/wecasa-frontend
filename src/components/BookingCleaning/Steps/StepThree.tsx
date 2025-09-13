"use client";

import { useState } from 'react';

const options = [
  { text: '1 fois par semaine', popular: true },
  { text: '1 fois toutes les deux semaines', popular: false },
  { text: '1 fois par mois', popular: false },
];

export default function StepThree() {
  const [selected, setSelected] = useState(options[0].text);

  return (
    <>
      <div className="flex flex-col items-start justify-center bg-white">
        <h1 className="text-[26px] font-black mb-4 text-start text-gray-800">
          Choisissez la fréquence de vos sessions
        </h1>
        <div className="w-full max-w-sm space-y-4">
          {options.map((option) => (
            <div
              key={option.text}
              onClick={() => setSelected(option.text)}
              className={`
                relative p-2 rounded-lg shadow-lg cursor-pointer 
                ${selected === option.text ? "border-3 inline-block border-red-400" : 'inline-block shadow-[0_4px_20px_0_rgba(0,0,0,0.06)]0'}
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