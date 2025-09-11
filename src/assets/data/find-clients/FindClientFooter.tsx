"use client";
import PageLayout from '@/components/layout/PageLayout';
import React, { useState, useRef, useEffect } from 'react';


const FindClientsFooter = () => {
  const [isCountryDropdownOpen, setIsCountryDropdownOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState('FR France');
  const dropdownRef = useRef<HTMLDivElement>(null);

  const countries = [
    'AT Austria',
    'CH Switzerland (DE)',
    'CH Switzerland (FR)',
    'DE Germany',
    'FR France',
    'GB United Kingdom'
  ];

  const handleCountrySelect = (country: string) => {
    setSelectedCountry(country);
    setIsCountryDropdownOpen(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsCountryDropdownOpen(false);
      }
    };

    if (isCountryDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isCountryDropdownOpen]);

  return (
    <footer className="bg-white">
      <PageLayout variant="default">
        <div className="flex flex-col lg:flex-row gap-8 border-t border-gray-200 pt-8">
          {/* Left side: Logo and description */}
          <div className="lg:w-1/3">
            <div className="flex flex-col gap-3 items-center lg:items-start">
              <div className="flex flex-col gap-2 lg:max-w-[250px] max-w-[320px] items-center">
                <p className="text-5xl font-black text-gray-800">W</p>
                <p className="text-black text-center text-lg lg:text-center">Vous avez du talent,nous avons les clients</p>
              </div>
            </div>
          </div>

          {/* Right side: All other sections */}
          <div className="lg:w-2/3">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Column 1: À propos */}
              <div>
                <h6 className="font-bold text-black mb-4">Pour tout savoir</h6>
                <ul className="space-y-4 text-gray-600 text-sm">
                  <li><a href="#">Les avantages du partenariat</a></li>
                  <li><a href="#">Démarrer un chat</a></li>
                  <li><a href="#">Centre daide</a></li>
                  <li><a href="#">Le mag des pros</a></li>
                  <li><a href="#">Instagram</a></li>
                </ul>
              </div>

            </div>
          </div>
        </div>


        {/* Legal and policy links with country selector */}
        <div className="mt-8 pt-8 border-t border-gray-200 flex flex-row items-center justify-between text-gray-600 text-sm">
          {/* Left side - Legal links */}
          <div className="flex flex-wrap gap-4">
            <a href="#" className="hover:underline">Legal notices</a>
            <a href="#" className="hover:underline">Wecasa T&Cs</a>
            <a href="#" className="hover:underline">Wecasa Care T&Cs</a>
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Consumer Info.</a>
            <a href="#" className="hover:underline">Cookies</a>
          </div>

          {/* Right side - Country selector */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsCountryDropdownOpen(!isCountryDropdownOpen)}
              className="flex items-center gap-1 hover:opacity-80 transition-opacity cursor-pointer"
            >
              <span>
                {selectedCountry.split(' ').map((part, index) => (
                  index === 0 ? (
                    <span key={index} className='text-xs'>{part}</span>
                  ) : (
                    <span key={index}> {part}</span>
                  )
                ))}
              </span>
              <svg
                className={`w-4 h-4 transition-transform ${isCountryDropdownOpen ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Dropdown Menu */}
            {isCountryDropdownOpen && (
              <div className="absolute bottom-full right-0 mb-2 bg-white border border-gray-200 rounded-lg shadow-lg py-2 min-w-[180px] z-50">
                {countries.map((country) => (
                  <button
                    key={country}
                    onClick={() => handleCountrySelect(country)}
                    className="w-full text-left px-4 py-2 hover:bg-gray-200 transition-colors cursor-pointer font-semibold"
                  >
                    <span className='text-xs font-medium'>{country.split(' ')[0]}</span> {country.split(' ').slice(1).join(' ')}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </PageLayout>
    </footer>
  );
};

export default FindClientsFooter;
