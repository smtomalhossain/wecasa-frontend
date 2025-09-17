"use client"

import React, { useState } from 'react';
import { FaStar } from 'react-icons/fa';

// Define the ReviewDataType interface
interface Review {
  rating: number;
  meta: string;
  title: string;
  text: string;
  author: string;
}

interface ReviewDataType {
  data: {
    averageRating: number;
    totalReviews: number;
    reviews: Review[];
  };
}

const ClientsReview: React.FC<ReviewDataType> = ({ data })  => {
  // State to manage the number of visible reviews, starting with 3
  const [visibleReviews, setVisibleReviews] = useState(3);

  // Function to show 2 more reviews
  const handleShowMoreReviews = () => {
    setVisibleReviews(prevCount => prevCount + 2);
  };

  return (
    <section className="text-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:py-16 py-8">
        {/* Main Title Section */}
        <div className="lg:text-center text-left lg:mb-12 mb-8">
          <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight">
            +12 000 pros nous font déjà confiance
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row lg:space-x-8">
          {/* Left Column - Ratings Section */}
          <div className="lg:w-[350px] h-[160px] p-6 flex flex-col items-center px-6 bg-white rounded-2xl shadow-[0px_0.133333rem_1.33333rem_rgba(47,47,47,0.06)] lg:items-center text-center lg:text-left">
            <h3 className="font-bold text-xl">Indeed</h3>
            <div className="flex text-[#ea663f] my-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <FaStar key={i} className="w-8 h-8" />
              ))}
            </div>
            <p className="text-gray-500 text-[15px] font-medium">
              <strong className='text-black'>Noté {data.averageRating} / 5</strong> · {data.totalReviews} avis
            </p>
          </div>

          {/* Right Column - Reviews Section */}
          <div className="lg:w-3/4 mt-8 lg:mt-0">
            <div className="flex flex-col ">
              {data.reviews.slice(0, visibleReviews).map((r, idx) => (
                <div key={idx} className="p-4 md:px-6 border-b border-gray-200">
                  <div className="flex items-center  text-sm text-gray-500">
                    <span className="flex  text-[#ea663f]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <FaStar
                          key={i}
                          className={`w-3 h-3 ${i < r.rating ? 'text-[#ea663f]' : 'text-gray-300'}`}
                        />
                      ))}
                    </span>
                    <span className="font-semibold text-gray-800">{r.meta}</span>

                  </div>
                  <h3 className=" font-semibold text-gray-900 text-[13px]">{r.title}</h3>
                  <p className="mt-1 text-gray-700 leading-relaxed text-[15px]">{r.text}</p>
                  <p className="mt-1 text-[13px] text-gray-500">{r.author}</p>
                </div>
              ))}
            </div>

            {/* "Voir plus" button */}
            <div className="mt-8 flex justify-start">
              {visibleReviews < data.reviews.length && (
                <button
                  onClick={handleShowMoreReviews}
                  className="px-4 py-1 rounded-full cursor-pointer border-1 font-medium text-black text-sm  hover:bg-gray-100 "
                >
                  Voir plus
                </button>
              )}
            </div>

            <div className="flex justify-center mt-12">
          <a
            href="#"
            className="hidden lg:inline-flex  cursor-pointer justify-center items-center rounded-full bg-gradient-to-r from-[#ea6743] to-[#fe80b6] text-white text-lg py-2.5 px-6 font-bold hover:from-[#fe80b6] hover:to-[#ea6743] transition-colors duration-300 transform"
          >
            Devenir aide ménagère Wecasa
          </a>
        </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ClientsReview;
