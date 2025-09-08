"use client";

import { ServicesData } from "@/assets/data";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, useEffect } from "react"; // Import useState and useEffect
import PageLayout from "@/components/layout/PageLayout";

const ServiceCard = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isAtStart, setIsAtStart] = useState(true);
  const [isAtEnd, setIsAtEnd] = useState(false);

  // Function to check scroll position and update state
  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setIsAtStart(scrollLeft === 0);
      setIsAtEnd(scrollLeft + clientWidth >= scrollWidth - 1); // Subtract 1 for minor floating point differences
    }
  };

  // Add event listener on component mount
  useEffect(() => {
    const element = scrollContainerRef.current;
    if (element) {
      element.addEventListener("scroll", handleScroll);
      // Initial check on mount
      handleScroll();
    }

    // Clean up the event listener on component unmount
    return () => {
      if (element) {
        element.removeEventListener("scroll", handleScroll);
      }
    };
  }, []); // Empty dependency array ensures it runs only once

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: -300,
        behavior: "smooth",
      });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: 300,
        behavior: "smooth",
      });
    }
  };

  return (
    <PageLayout variant="default">
      <div className="flex flex-col">
        <h2 className="text-3xl md:text-4xl font-black mb-3 text-left text-gray-800">
          Services à domicile populaires
        </h2>
      <div className="relative">
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll} // Add onScroll event handler
          className="flex overflow-x-auto gap-5 py-5 snap-x snap-mandatory scroll-smooth [-webkit-overflow-scrolling:touch] [scrollbar-width:none]"
        >
          {ServicesData.map((item, index) => (
            <Link
              key={index}
              href={item.link}
              className="min-w-[300px] max-w-300px] bg-white rounded-2xl shadow-md overflow-hidden snap-start flex-shrink-0 transition-transform duration-300 ease-in-out hover:-translate-y-1"
            >
              <div className="relative w-300px h-[200px] lg:w-[360px] lg:h-[250px]">
                <Image
                  fill
                  src={item.image}
                  alt={item.title}
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <h2 className="text-lg font-semibold text-gray-900">
                  {item.title}
                </h2>
              </div>
            </Link>
          ))}
        </div>

        {/* Left Scroll Button - Conditionally hidden */}
        <button
          onClick={scrollLeft}
          className={`hidden md:block absolute left-0 top-1/2 transform -translate-y-1/2 p-2 cursor-pointer rounded-full bg-white shadow-md z-10 transition-opacity duration-300 ${isAtStart ? 'opacity-0' : 'opacity-100'}`}
          disabled={isAtStart}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 text-gray-800"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        {/* Right Scroll Button - Conditionally hidden */}
        <button
          onClick={scrollRight}
          className={`hidden md:block absolute right-0 top-1/2 transform -translate-y-1/2 p-2 cursor-pointer rounded-full bg-white shadow-md z-10 transition-opacity duration-300 ${isAtEnd ? 'opacity-0' : 'opacity-100'}`}
          disabled={isAtEnd}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 text-gray-800"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
      </div>
    </PageLayout>
  );
};

export default ServiceCard;