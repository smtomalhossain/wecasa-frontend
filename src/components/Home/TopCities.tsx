"use client";

import React, { useState } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/solid";
import { topCitiesData } from "@/assets/topCitiesData";
import PageLayout from "@/components/layout/PageLayout";

// TypeScript types
type TopCitiesKey = keyof typeof topCitiesData;

const TopCities: React.FC = () => {
  const [openCategory, setOpenCategory] = useState<TopCitiesKey | null>('menage');

  const toggleCategory = (category: TopCitiesKey) => {
    setOpenCategory(openCategory === category ? null : category);
  };

  return (
    <PageLayout variant="default">
      <div>
        <h2 className="text-3xl md:text-4xl font-black mb-8 text-left text-gray-800">
          Les services Wecasa dans nos top villes
        </h2>

      {/* Desktop view */}
      <div className="hidden md:grid grid-cols-3 gap-8">
        {Object.keys(topCitiesData).map((key) => {
          const categoryKey = key as TopCitiesKey; // Type assertion
          const category = topCitiesData[categoryKey];

          return (
            <div key={categoryKey}>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">{category.title}</h3>
              <ul className="space-y-3">
                {category.cities.map((city, index) => (
                  <li key={index}>
                    <a
                      href="#"
                      className="text-gray-600 underline hover:text-orange-500 transition-colors duration-200 font-medium"
                    >
                      {city}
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
        {Object.keys(topCitiesData).map((key) => {
          const categoryKey = key as TopCitiesKey;
          const category = topCitiesData[categoryKey];

          return (
            <div key={categoryKey} className="border-b border-gray-200">
              <button
                className="w-full flex justify-between items-center py-4 focus:outline-none cursor-pointer"
                onClick={() => toggleCategory(categoryKey)}
              >
                <h3 className="text-lg font-bold text-gray-800">{category.title}</h3>
                <ChevronDownIcon
                  className={`w-5 h-5 text-gray-800 transition-transform duration-300 ${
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
                  {category.cities.map((city, index) => (
                    <li key={index}>
                      <a
                        href="#"
                        className="text-gray-600 underline hover:text-orange-500 transition-colors duration-200 font-medium"
                      >
                        {city}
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
    </PageLayout>
  );
};

export default TopCities;
