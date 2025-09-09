"use client";

import React from 'react';
import PageLayout from '@/components/layout/PageLayout';
import { topCitiesData } from '@/assets/topCitiesData';

const HouseMoving = () => {
  // Derive raw city names from the existing "Ménage à <Ville>" strings
  const rawCities = topCitiesData.menage.cities.map((label) =>
    label.replace(/^Ménage à\s*/i, '').trim()
  );

  // Build the desired labels: "Ménage état des lieux à <Ville>"
  const labels = rawCities.map((city) => `Ménage état des lieux à ${city}`);

  // Split into 3 roughly equal columns for desktop layout
  const columns: string[][] = [[], [], []];
  const perColumn = Math.ceil(labels.length / 3);
  for (let i = 0; i < 3; i++) {
    const start = i * perColumn;
    const end = start + perColumn;
    columns[i] = labels.slice(start, end);
  }

  return (
    <PageLayout variant="default">
      <div>
        <h2 className="text-3xl font-black mb-4 text-left text-gray-800">
          Ménage état des lieux dans votre ville
        </h2>

        {/* Desktop: 3 columns */}
        <div className="hidden md:grid grid-cols-3 gap-8">
          {columns.map((col, colIdx) => (
            <div key={colIdx}>
              <ul className="space-y-4">
                {col.map((item, idx) => (
                  <li key={`${colIdx}-${idx}`}>
                    <a
                      href="#"
                      className="text-gray-900 underline hover:text-orange-500 transition-colors duration-200 font-medium"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Mobile: single column list */}
        <div className="md:hidden">
          <ul className="space-y-3">
            {labels.map((item, idx) => (
              <li key={idx}>
                <a
                  href="#"
                  className="text-gray-700 underline hover:text-orange-500 transition-colors duration-200 font-medium"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </PageLayout>
  );
}

export default HouseMoving;
