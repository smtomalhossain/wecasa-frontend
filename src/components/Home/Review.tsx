'use client'

import React, { useState, useEffect, useRef } from 'react';
import { FaStar } from 'react-icons/fa';
import { TfiArrowCircleLeft, TfiArrowCircleRight } from 'react-icons/tfi';

const reviews = [
  { name: "Margaux", role: "Session beauté.", text: "Cécile est très professionnelle et sympathique, elle inspire tout de suite confiance. Elle a réparé mes ongles et son massage du crâne est divin !" },
  { name: "Frédéric", role: "Session massage.", text: "Très professionnelle. Massage profond, pressions fortes et précises qui ont aidé à dénouer mes fortes tensions musculaires du haut du dos et des jambes. Je me sens plus léger et mobile." },
  { name: "Parent", role: "Session enfants.", text: "Très bonne prestation pour mes 2 enfants. C'était une première pour ma fille et un grand changement pour mon fils qui ne fait que se regarder dans les miroirs ! Merci pour tout !" },
  { name: "Client", role: "Session massage.", text: "Disponible, ponctuelle, méticuleuse, efficace, pro et souriante sous son masque : je recommande chaudement Hadjila !" },
  { name: "Autre", role: "Session beauté.", text: "Un vrai moment de détente, je recommande fortement !" },
  { name: "Julie", role: "Session massage.", text: "Super expérience, je reviendraই!" },
  { name: "Paul", role: "Session enfants.", text: "Mes enfants ont adoré, merci beaucoup !" },
  { name: "Marie", role: "Session beauté.", text: "Très douce et professionnelle !" },
];

const Review = () => {
  const [isMobile, setIsMobile] = useState(false);
  const sliderRef = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768); // Tailwind's `md` breakpoint
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

 

  type ScrollDirection = 'next' | 'prev';

  const smoothScroll = (direction: ScrollDirection) => {
    if (sliderRef.current) {
      const page = (sliderRef.current as HTMLElement).querySelector('.review-page') as HTMLElement | null;
      if (page) {
        const scrollAmount = direction === 'next' ? page.offsetWidth : -page.offsetWidth;
        (sliderRef.current as HTMLElement).scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="text-gray-600" id="reviews">
      <div className="max-w-[1161px] mx-auto px-[0.5rem] py-10 relative">
        {/* Title and Ratings */}
        <div className="mb-12 space-y-3 text-left">
          <h1 className="text-4xl md:text-4xl font-black  text-gray-800">
            Déjà 1 500 000 moments de bonheur
          </h1>
          <p className="mt-4 text-xl text-gray-700">
            Nos clients nous notent
            <strong className="font-black ml-2 text-3xl md:text-5xl text-gray-900">
              4,9/5
            </strong>
          </p>
          <span className="text-gray-600 block">Et vous ?</span>
        </div>

        {/* Custom CSS for hiding the scrollbar */}
        <style jsx>{`
          .scrollbar-hidden::-webkit-scrollbar {
            display: none;
          }
          .scrollbar-hidden {
            -ms-overflow-style: none; /* IE and Edge */
            scrollbar-width: none;  /* Firefox */
          }
        `}</style>

        {/* --- Conditional Rendering based on screen size --- */}
        {isMobile ? (
          // Mobile Slider without Arrows
          <div className="relative">
            <div
              ref={sliderRef}
              className="flex space-x-6 overflow-x-auto snap-x snap-mandatory p-6 scrollbar-hidden"
            >
              {reviews.map((review, index) => (
                <div
                  key={index}
                  className="review-card flex-none w-[300px] lg:w-full p-8  rounded-3xl bg-white shadow-[0_.1333333333rem_1.3333333333rem_0_rgba(0,0,0,0.06)] snap-center"
                >
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className="text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-800 mb-6 leading-relaxed">{review.text}</p>
                  <div className="text-sm text-gray-500">
                    <p className="font-semibold text-gray-700">{review.name},</p>
                    <p>{review.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          // Desktop Slider with Arrows and 2x2 pages
          <div>
            <div
              ref={sliderRef}
              className="flex snap-x snap-mandatory overflow-x-auto scrollbar-hidden"
            >
              {Array.from({ length: Math.ceil(reviews.length / 4) }).map((_, pageIndex) => (
                <div
                  key={pageIndex}
                  className="review-page flex-none w-full grid grid-cols-2 gap-6 p-8 snap-center"
                >
                  {reviews.slice(pageIndex * 4, pageIndex * 4 + 4).map((review, index) => (
                    <div
                      key={index}
                      className="p-8  rounded-3xl bg-white shadow-[0_.1333333333rem_1.3333333333rem_0_rgba(0,0,0,0.06)]"
                    >
                      <div className="flex gap-1 mb-4">
                        {[...Array(5)].map((_, i) => (
                          <FaStar key={i} className="text-yellow-400" />
                        ))}
                      </div>
                      <p className="text-gray-800 mb-6 leading-relaxed">{review.text}</p>
                      <div className="text-sm text-gray-500">
                        <p className="font-semibold text-gray-700">{review.name},</p>
                        <p>{review.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
            {/* Navigation Arrows for Desktop */}
            <div className="flex justify-end">
              <button
                onClick={() => smoothScroll('prev')}
                className="p-2 cursor-pointer transition"
              >
                <TfiArrowCircleLeft className='text-4xl' />
              </button>
              <button
                onClick={() => smoothScroll('next')}
                className="p-2 cursor-pointer transition"
              >
                <TfiArrowCircleRight className='text-4xl'/>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Review;
