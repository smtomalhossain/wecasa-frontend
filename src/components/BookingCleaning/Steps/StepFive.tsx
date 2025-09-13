"use client";

import { StepFiveData } from "@/assets/data/booking-cleaning/data";
import Image from "next/image";
import { useState } from "react";
import { TbInfoOctagonFilled } from "react-icons/tb";


export default function StepFive() {
  const [selectedOption, setSelectedOption] = useState<string | null>(
    StepFiveData[StepFiveData.length - 1].id
  );

  const toggleOption = (id: string) => {
    if (selectedOption === id) {
      setSelectedOption(null);
    } else {
      setSelectedOption(id);
    }
  };

  return (
    <div className=" bg-white mb-20">
      <h1 className="text-[26px] font-black mb-4 text-left text-gray-800">
        Avez-vous des besoins supplémentaires ?
      </h1>

      <div className="w-full space-y-4 mb-4">
        {StepFiveData.map((option) => (
          <div
            key={option.id}
            onClick={() => toggleOption(option.id)}
            className={`
              relative p-0.5 rounded-lg cursor-pointer transition-all duration-200`} >
            <div
              className={`
                flex items-center justify-between p-4 rounded-md text-gray-800
                ${selectedOption === option.id
                  ? "bg-white inline-block border-3 hover:shadow-[0_8px_20px_-2px_rgba(0,0,0,0.15)] border-orange-400 shadow-md"
                  : "inline-block shadow-[0_4px_20px_0_rgba(0,0,0,0.06)] hover:shadow-[0_8px_20px_-2px_rgba(0,0,0,0.15)]"
                }
              `}
            >
              <div className="flex items-center space-x-3">
                <Image height={20} width={20}
                  alt="" src={option.image} />
                <span className="font-medium">{option.text}</span>
                <span className="text-gray-400 text-[15px] font-bold">{option.price}</span>
                <span className="text-lg"><TbInfoOctagonFilled /></span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Info box */}
      {selectedOption === "cleaning_products" && (
        <div className="w-full bg-[#f7eddb] text-black p-2 px-4 rounded-lg text-[13px]">
          <div className=" flex items-center gap-3">
            <div>
              <TbInfoOctagonFilled size={20} />
            </div>
            <div className="flex flex-col">
              <p className="font-bold">Inclus : {" "}
                <span className="font-normal">produits nettoyants essentiels</span>
              </p>
              <p className="font-semibold">Non inclus : {" "}
                <span className="font-normal">matériel (aspirateur, serpillère, éponges...)</span>
              </p>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}
