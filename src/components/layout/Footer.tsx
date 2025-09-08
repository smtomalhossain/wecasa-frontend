"use client";
import Image from 'next/image';
import React, { useState, useRef, useEffect } from 'react';
import { FaFacebookSquare } from 'react-icons/fa';
import { FaSquareInstagram } from 'react-icons/fa6';
import PageLayout from './PageLayout';

const Footer = () => {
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
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left side: Logo and description */}
          <div className="lg:w-1/3">
            <div className="flex flex-col gap-3 items-center lg:items-start">
              <div className="flex flex-col gap-2 lg:max-w-[200px] max-w-[320px] items-center">
                <p className="text-5xl font-black text-gray-800">W</p>
                <p className="text-black-600 text-center lg:text-center font-semibold">Services daide et de bien-être à domicile</p>
              </div>
              
              {/* Mobile app store links */}
              <div className="lg:hidden w-full">
                <div className="border-t border-gray-200 pt-6 mt-6">
                  <div className="text-center">
                    <p className="text-gray-600 text-sm mb-4">Échangez avec vos pros et réservez facilement :</p>
                    <div className="flex space-x-4 justify-center">
                      <a href="https://www.apple.com/app-store/" target="_blank" rel="noopener noreferrer">
                        <Image height={40} width={120} src="/images/footer/app-store.png" alt="App Store" className="h-10" />
                      </a>
                      <a href="https://play.google.com/store" target="_blank" rel="noopener noreferrer">
                        <Image height={40} width={120} src="/images/footer/google-play.png" alt="Google Play" className="h-10" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right side: All other sections */}
          <div className="lg:w-2/3">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Column 1: À propos */}
              <div>
                <h6 className="font-semibold text-gray-800 mb-4">À propos</h6>
                <ul className="space-y-3 text-gray-600 text-sm">
                  <li><a href="#">Plateforme responsable</a></li>
                  <li><a href="#">Avis sur Wecasa</a></li>
                  <li><a href="#">Code promos</a></li>
                  <li><a href="#">Le Mag Wecasa</a></li>
                </ul>
              </div>

              {/* Column 2: Pour les pros */}
              <div>
                <h6 className="font-semibold text-gray-800 mb-4">Pour les pros</h6>
                <ul className="space-y-3 text-gray-600 text-sm">
                  <li><a href="#">Devenir pro Wecasa</a></li>
                  <li><a href="#">Devenir aide-ménagère Wecasa</a></li>
                  <li><a href="#">Devenir nounou Wecasa</a></li>
                  <li><a href="#">Devenir coiffeur Wecasa</a></li>
                  <li><a href="#">Devenir esthéticienne Wecasa</a></li>
                  <li><a href="#">Devenir masseur Wecasa</a></li>
                  <li><a href="#">Devenir coach sportif Wecasa</a></li>
                </ul>
              </div>

              {/* Column 3: Contact */}
              <div>
                <h6 className="font-semibold text-gray-800 mb-4">Contact</h6>
                <ul className="space-y-3 text-gray-600 dark:text-gray-300 text-sm">
                  <li><a href="#">FAQ / Centre daide</a></li>
                  <li><a href="#">Nous contacter</a></li>
                  <li className="relative">
                    <a href="#" className="flex items-center">
                      Nous rejoindre
                      <span className="absolute -bottom-5 left-10 -rotate-6 bg-[#ea663f] text-black font-semibold text-xs px-1.5 py-0.5 rounded">On recrute !</span>
                    </a>
                  </li>
                </ul>
              </div>

              {/* Column 4: Besoin d'aide ? */}
              <div>
                <h6 className="font-semibold text-gray-800 mb-4">Besoin daide ?</h6>
                <ul className="space-y-3 text-gray-600 text-sm">
                  <li><a href="#">FAQ / Centre daide</a></li>
                  <li><a href="#">Démarrer un chat</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>


        {/* Bottom section with app stores and social media */}
        <div className="mt-12 pt-8 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between">
          <div className="text-gray-600 hidden gap-3 text-center md:text-left justify-center lg:flex items-center mb-4 md:mb-0">
            <p>Échangez avec vos pros et réservez facilement : </p>
            <div className="flex space-x-4 mb-4 md:mb-0">
              <a href="https://www.apple.com/app-store/" target="_blank" rel="noopener noreferrer">
                <Image height={40} width={120} src="/images/footer/app-store.png" alt="App Store" className="h-10" />
              </a>
              <a href="https://play.google.com/store" target="_blank" rel="noopener noreferrer">
                <Image height={40} width={120} src="/images/footer/google-play.png" alt="Google Play" className="h-10" />
              </a>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <span className="text-gray-600">Suivez-nous</span>
            <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer">
              <FaFacebookSquare className="w-7 h-7" />
            </a>
            <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">
              <FaSquareInstagram className="w-7 h-7" />

            </a>
          </div>
        </div>

        {/* Payment methods section */}
        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700 flex lg:flex-row flex-col items-center">
          <h6 className="font-semibold  text-gray-800 mb-4 ">Moyens de paiement acceptés</h6>
          <div className="flex lg:ml-7 justify-center items-center lg:gap-15 gap-3 ">
            <Image height={30} width={55} src="/images/footer/visa.png" alt="Visa" />
            <Image height={30} width={55} src="/images/footer/mastercard.png" alt="Visa" />
            <Image height={30} width={55} src="/images/footer/express.png" alt="Visa" />
            <Image height={30} width={55} src="/images/footer/gb.png" alt="Visa" />
            <Image height={30} width={55} src="/images/footer/g-pay.png" alt="Visa" />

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

export default Footer;
