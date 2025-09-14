"use client";

import Link from 'next/link';
import React from 'react';

interface BookingHeaderProps {
  onBack?: () => void;
}

const BookingHeader: React.FC<BookingHeaderProps> = ({ onBack }) => {
  return (
    <header className="bg-white">
          {/* Left side: Back button */}
      <nav className="mx-auto px-4 sm:px-6 lg:px-4 py-3 sm:py-3 lg:py-4 max-w-6xl flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-gray-700 cursor-pointer hover:text-gray-900 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
            </svg>
            <span className="font-semibold text-sm">Retour</span>
          </button>
          {/* Center: Wecasa logo/text */}
          <div className="flex items-center justify-center">
            <Link href="/" className="items-center hidden md:flex">
              <span className="text-xl font-bold">Wecasa</span>
            </Link>
            <Link className='text-3xl font-black md:hidden' href="/">W</Link>
          </div>
          {/* Right side: Login button */}
          <Link
            href="#"
            className="border border-gray-900 text-gray-900 px-5 py-2 rounded-full font-semibold text-sm hover:bg-gray-100 transition-colors"
          >
            Me connecter
          </Link>
      </nav>
    </header>
  );
};

export default BookingHeader;
