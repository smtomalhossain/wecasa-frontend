'use client'

import React, { useState, useRef } from 'react';
import { FaStar } from 'react-icons/fa';
import { TfiArrowCircleLeft, TfiArrowCircleRight } from 'react-icons/tfi';
import PageLayout from "@/components/layout/PageLayout";

const reviews = [
  { name: "Margaux", role: "Session beauté.", text: "Cécile est très professionnelle et sympathique, elle inspire tout de suite confiance. Elle a réparé mes ongles et son massage du crâne est divin !" },
  { name: "Frédéric", role: "Session massage.", text: "Très professionnelle. Massage profond, pressions fortes et précises qui ont aidé à dénouer mes fortes tensions musculaires du haut du dos et des jambes. Je me sens plus léger et mobile." },
  { name: "Mélodie", role: "Session coiffure.", text: "Très bonne prestation pour mes 2 enfants. C'était une première pour ma fille et un grand changement pour mon fils qui ne fait que se regarder dans les miroirs ! Merci pour tout !" },
  { name: "Marion", role: "Session ménage.", text: "Disponible, ponctuelle, méticuleuse, efficace, pro et souriante sous son masque : je recommande chaudement Hadjila !" },
  { name: "Autre", role: "Session beauté.", text: "Un vrai moment de détente, je recommande fortement !" },
  { name: "Julie", role: "Session massage.", text: "Super expérience, je reviendraই!" },
  { name: "Paul", role: "Session enfants.", text: "Mes enfants ont adoré, merci beaucoup !" },
  { name: "Marie", role: "Session beauté.", text: "Très douce et professionnelle !" },
];

const Review = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const desktopSliderRef = useRef<HTMLDivElement>(null);
  const mobileSliderRef = useRef<HTMLDivElement>(null);

  const totalPages = Math.ceil(reviews.length / 4);

  const smoothScroll = (direction: 'next' | 'prev') => {
    if (desktopSliderRef.current) {
      const page = desktopSliderRef.current.querySelector('.review-page') as HTMLElement;
      if (page) {
        const scrollAmount = direction === 'next' ? page.offsetWidth : -page.offsetWidth;
        desktopSliderRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        
        // Update current page
        if (direction === 'next' && currentPage < totalPages - 1) {
          setCurrentPage(currentPage + 1);
        } else if (direction === 'prev' && currentPage > 0) {
          setCurrentPage(currentPage - 1);
        }
      }
    }
  };

  // Handle scroll events to update current page for desktop
  const handleDesktopScroll = () => {
    if (desktopSliderRef.current) {
      const page = desktopSliderRef.current.querySelector('.review-page') as HTMLElement;
      if (page) {
        const scrollLeft = desktopSliderRef.current.scrollLeft;
        const pageWidth = page.offsetWidth;
        const newPage = Math.round(scrollLeft / pageWidth);
        setCurrentPage(newPage);
      }
    }
  };

  // Handle scroll events for mobile (no page tracking needed)
  const handleMobileScroll = () => {
    // Mobile doesn't need page tracking, just smooth scrolling
  };

  return (
    <PageLayout variant="default">
      <div className="text-gray-600 bg-transparent" id="reviews">
        <div className="relative bg-transparent">
          {/* Title and Ratings */}
          <div className="lg:mb-12 mb-8 space-y-4 text-left">
            <h1 className="text-4xl md:text-4xl font-black text-gray-800">
              Déjà 1 500 000 moments de bonheur
            </h1>
            <div className='flex flex-col gap-2'>
              <div className="flex items-center gap-4">
                <p className="text-lg font-medium text-gray-700">
                  Nos clients nous notent
                  <strong className="font-black ml-2 text-3xl md:text-4xl text-gray-900">
                    4,9/5
                  </strong>
                </p>
              
              </div>
              <p className="text-lg text-gray-700 font-medium">Et vous ?</p>
            </div>
          </div>

          {/* Desktop 2x2 Grid Layout */}
          <div className="hidden lg:block">
            <div
              ref={desktopSliderRef}
              onScroll={handleDesktopScroll}
              className="flex snap-x snap-mandatory overflow-x-auto scrollbar-hide"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {Array.from({ length: totalPages }).map((_, pageIndex) => (
                <div
                  key={pageIndex}
                  className="review-page flex-none w-full snap-center p-2"
                >
                  {/* Top Row - Left Aligned */}
                  <div className="w-[85%] grid grid-cols-2 gap-6 mb-6">
                    {reviews.slice(pageIndex * 4, pageIndex * 4 + 2).map((review, index) => (
                      <div
                        key={index}
                        className="p-8 rounded-3xl bg-white shadow-[0_4px_20px_0_rgba(0,0,0,0.06)] flex flex-col min-h-[250px]"
                      >
                        <div className="flex gap-1 mb-4">
                          {[...Array(5)].map((_, i) => (
                            <FaStar key={i} className="text-yellow-400 w-4 h-4" />
                          ))}
                        </div>
                        <p className="text-gray-800 mb-6 leading-relaxed text-sm flex-grow">{review.text}</p>
                        <div className="text-sm text-gray-500 mt-auto">
                          <p className="font-semibold text-gray-700">{review.name},</p>
                          <p>{review.role}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Bottom Row - Right Aligned */}
                  <div className="w-[85%] grid grid-cols-2 gap-6 ml-auto">
                    {reviews.slice(pageIndex * 4 + 2, pageIndex * 4 + 4).map((review, index) => (
                      <div
                        key={index + 2}
                        className="p-8 rounded-3xl bg-white shadow-[0_4px_20px_0_rgba(0,0,0,0.06)] flex flex-col min-h-[250px]"
                      >
                        <div className="flex gap-1 mb-4">
                          {[...Array(5)].map((_, i) => (
                            <FaStar key={i} className="text-yellow-400 w-4 h-4" />
                          ))}
                        </div>
                        <p className="text-gray-800 mb-6 leading-relaxed text-sm flex-grow">{review.text}</p>
                        <div className="text-sm text-gray-500 mt-auto">
                          <p className="font-semibold text-gray-700">{review.name},</p>
                          <p>{review.role}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            
            {/* Navigation Arrows */}
            <div className="flex justify-end mt-6 gap-2">
              <button
                onClick={() => smoothScroll('prev')}
                disabled={currentPage === 0}
                className="p-2 cursor-pointer transition-opacity disabled:opacity-30"
              >
                <TfiArrowCircleLeft className='text-4xl text-gray-400' />
              </button>
              <button
                onClick={() => smoothScroll('next')}
                disabled={currentPage === totalPages - 1}
                className="p-2 cursor-pointer transition-opacity disabled:opacity-30"
              >
                <TfiArrowCircleRight className='text-4xl text-gray-400'/>
              </button>
            </div>
          </div>

          {/* Medium and Small Screen Horizontal Scroll */}
          <div className="lg:hidden">
            <div
              ref={mobileSliderRef}
              onScroll={handleMobileScroll}
              className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {reviews.map((review, index) => (
                <div
                  key={index}
                  className="flex-none w-80 p-6 rounded-3xl bg-white shadow-[0_4px_20px_0_rgba(0,0,0,0.06)] snap-center"
                >
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className="text-yellow-400 w-4 h-4" />
                    ))}
                  </div>
                  <p className="text-gray-800 mb-6 leading-relaxed text-sm">{review.text}</p>
                  <div className="text-sm text-gray-500">
                    <p className="font-semibold text-gray-700">{review.name},</p>
                    <p>{review.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default Review;
