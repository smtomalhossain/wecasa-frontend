"use client";

import { useState } from "react";
import ChooseYourHouseHold from "./StepTwo";

export default function StepOne() {
  const [address, setAddress] = useState("");
  const [showServices, setShowServices] = useState(false);

  const handleSubmit = () => {
    if (address.trim() !== "") {
      setShowServices(true); // show next component
    } 
  };

  if (showServices) {
    return <ChooseYourHouseHold />; // 👈 replace with your component
  }

  return (
    <div className="bg-white rounded-xl">
      {/* Label */}
      <h1 className="text-[26px] font-black mb-4 text-left text-gray-800">
        Où aura lieu votre ménage ?
      </h1>

      {/* Helper text with icon */}
      <div className="flex items-start text-gray-900 mb-4">
        <p className="text-[15px]">
          🕵️ Votre adresse nous permet de trouver les aides ménagères proches de chez vous.
        </p>
      </div>

      {/* Input */}
      <div className="relative mb-6 cursor-text">
        <input
          type="text"
          id="address"
          placeholder="Votre adresse complète"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className="peer w-full rounded-lg bg-gray-100 border border-gray-200 px-4 pt-5 pb-2 text-gray-900 placeholder-transparent focus:outline-none focus:ring-4 focus:ring-[#ea6743]"
        />
        <label
          htmlFor="address"
          className="absolute left-4 top-3 text-gray-400 text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-sm peer-focus:text-[#ea6743]"
        >
          Votre adresse complète
        </label>
      </div>

      {/* Submit button */}
      <div className="flex items-center justify-center">
        <button
          onClick={handleSubmit}
          className="w-90px] cursor-pointer sm:w-auto rounded-full bg-gradient-to-r from-[#ea6743] to-[#fe80b6] text-white font-bold px-4 py-3 transition hover:from-[#fe80b6] hover:to-[#ea6743]"
        >
          C’est parti !
        </button>
      </div>
    </div>
  );
}
