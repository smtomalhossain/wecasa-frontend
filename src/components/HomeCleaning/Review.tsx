"use client"

import React, { useState } from 'react';
import { FaStar } from 'react-icons/fa';
import PageLayout from '../layout/PageLayout';
import { ReviewData } from '@/assets/data/house-keeping/keepingReviewData';

// Define the type for a single review item

const Review: React.FC<{ data: ReviewData }> = ({ data }) => {
  // State to manage the number of visible reviews, starting with 3
  const [visibleReviews, setVisibleReviews] = useState(3);

  // Function to show 2 more reviews
  const handleShowMoreReviews = () => {
    setVisibleReviews(prevCount => prevCount + 2);
  };

  return (
    <section className="text-gray-700">
      <PageLayout variant="default">
        <div className="grid grid-cols-1 lg:grid-cols-3 ">
          <div className="space-y-3">
            <h2 className="text-3xl font-black text-gray-900">Les avis ménage</h2>
            <div className="flex items-end gap-6">
              <span className="text-yellow-400 font-black text-5xl leading-none">
                {data.averageRating}
              </span>
              <p className="text-sm font-semibold text-gray-900">
                Déjà {data.totalReviews} avis <br /> collectés par <a href="#" className="underline font-semibold">eKomi</a>
              </p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="flex flex-col divide-y divide-gray-100">
              {/* Slice the reviews array to show only the visible ones */}
              {data.reviews.slice(0, visibleReviews).map((r, idx) => (
                <div key={idx} className="py-4 md:px-4">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <div className="flex gap-1 text-yellow-400">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <FaStar
                          key={i}
                          className={`w-5 h-5 ${i < r.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                        />
                      ))}
                    </div>
                    <span className="font-semibold text-gray-800 ">{r.rating}/5</span>
                    <span>•</span>
                    <span>{r.meta}</span>
                  </div>
                  <h3 className="mt-3 font-semibold text-gray-900 text-sm">{r.title}</h3>
                  <p className="mt-3 text-gray-900 leading-relaxed">{r.text}</p>
                  <p className="mt-3 text-sm text-gray-500">{r.author}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-center">
              {/* Conditionally render the button only if there are more reviews to show */}
              {visibleReviews < data.reviews.length && (
                <button
                  onClick={handleShowMoreReviews}
                  className="px-5 py-2 rounded-full cursor-pointer border border-gray-900 text-gray-700 hover:bg-gray-50 transition"
                >
                  Voir plus d’avis
                </button>
              )}
            </div>
          </div>
        </div>
      </PageLayout>
    </section>
  )
}

export default Review