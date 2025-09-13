"use client";

import { useState } from "react";
import { IconType } from "react-icons";
import { FaBan } from "react-icons/fa";
import { MdPets } from "react-icons/md";
import { TbInfoOctagonFilled } from "react-icons/tb";

interface Option {
  id: string;
  text: string;
  icon: IconType;
  recommended: boolean;
}

const supplementaryOptions: Option[] = [
  {
    id: "1",
    text: "Oui et je les adore !",
    icon: MdPets,
    recommended: false,
  },
  {
    id: "2",
    text: "Non, aucun",
    icon: FaBan,
    recommended: true,
  },
];

export default function StepSix() {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const toggleOption = (id: string) => {
    if (selectedOption === id) {
      setSelectedOption(null);
    } else {
      setSelectedOption(id);
    }
  };

  return (
    <div className=" bg-white">
      <h1 className="text-[26px] font-black mb-4 text-left text-gray-800">
      Possédez-vous des animaux ?
      </h1>

      <div className="w-full space-y-4 mb-4">
        {supplementaryOptions.map((option) => (
          <div
            key={option.id}
            onClick={() => toggleOption(option.id)}
            className={`
              relative p-0.5 rounded-lg cursor-pointer transition-all duration-200`} >
            <div
              className={`
                flex items-center justify-between p-4 rounded-md text-gray-800
                ${selectedOption === option.id
                  ? "bg-white inline-block border-3 border-orange-400 shadow-md"
                  : "inline-block shadow-[0_4px_20px_0_rgba(0,0,0,0.06)]"
                }
              `}
            >
              <div className="flex items-center space-x-3">
                {<option.icon size={20} />}
                <span className="font-medium">{option.text}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Info box */}
      
        <div className="w-full bg-[#f7eddb] text-black p-2 px-4 rounded-lg text-[13px]">
          <div className="flex gap-3 items-center">
            <span>
                <TbInfoOctagonFilled size={20}/>
            </span>
            <p className="">Nous demandons cette information car certaines aides ménagères sont allergiques.
          </p>
          </div>
        </div>
      
    </div>
  );
}
