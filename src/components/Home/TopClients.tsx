"use client";

import React, { useState } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/solid";
import { topClientsData } from "@/assets/topClientsData";

// TypeScript types
type TopClientsKey = keyof typeof topClientsData;

const TopClients: React.FC = () => {
  const [openCategory, setOpenCategory] = useState<TopClientsKey | null>(null);

  const toggleCategory = (category: TopClientsKey) => {
    setOpenCategory(openCategory === category ? null : category);
  };

  return (
    <div className="py-12 max-w-[1161px] mx-auto px-[0.5rem]">
      <h2 className="text-3xl md:text-4xl font-black mb-8 text-left text-gray-800">
        Les services Wecasa dans nos top villes
      </h2>

      {/* Desktop view */}
      <div className="hidden md:grid grid-cols-3 gap-8">
        {Object.keys(topClientsData).map((key) => {
          const categoryKey = key as TopClientsKey; // Type assertion
          const category = topClientsData[categoryKey];

          return (
            <div key={categoryKey}>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">{category.title}</h3>
              <ul className="space-y-2">
                {category.clients.map((client, index) => (
                  <li key={index}>
                    <a
                      href="#"
                      className="text-gray-600 underline hover:text-orange-500 transition-colors duration-200"
                    >
                      {client}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Mobile accordion view */}
      <div className="md:hidden">
        {Object.keys(topClientsData).map((key) => {
          const categoryKey = key as TopClientsKey;
          const category = topClientsData[categoryKey];

          return (
            <div key={categoryKey} className="border-b border-gray-200">
              <button
                className="w-full flex justify-between items-center py-4 focus:outline-none"
                onClick={() => toggleCategory(categoryKey)}
              >
                <h3 className="text-lg font-bold text-gray-800">{category.title}</h3>
                <ChevronDownIcon
                  className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${
                    openCategory === categoryKey ? "rotate-180" : "rotate-0"
                  }`}
                />
              </button>
              <div
                className={`transition-all duration-300 ease-in-out overflow-hidden ${
                  openCategory === categoryKey ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <ul className="space-y-3 pb-4">
                  {category.clients.map((client, index) => (
                    <li key={index}>
                      <a
                        href="#"
                        className="text-gray-600 underline hover:text-orange-500 transition-colors duration-200"
                      >
                        {client}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TopClients;
