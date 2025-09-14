"use client";

import React, { useState } from 'react';
import { useBookingStore } from '@/stores/bookingStore';
import { FaCartShopping, FaLocationDot } from 'react-icons/fa6';
import { FaRegClock } from 'react-icons/fa';
import { usePathname } from 'next/navigation';
import Image from 'next/image';

interface BookingCartProps {
  onNext?: () => void;
  nextDisabled?: boolean;
  nextButtonText?: string;
}

export default function BookingCart({ 
  onNext, 
  nextDisabled = false, 
  nextButtonText = "Following" 
}: BookingCartProps = {}) {
  const pathname = usePathname();
  const { 
    address, 
    service, 
    duration,
    schedule,
    session,
    cartTotal, 
    // taxCredit, 
    // finalTotal,
    options,
    animals
  } = useBookingStore();

  // Collapsible state for sections
  const [isAddressExpanded, setIsAddressExpanded] = useState(false);
  const [isServiceExpanded, setIsServiceExpanded] = useState(false);
  const [isSessionExpanded, setIsSessionExpanded] = useState(false);
  const [isWecasaClubEnabled, setIsWecasaClubEnabled] = useState(true);
  const [isMobileCartExpanded, setIsMobileCartExpanded] = useState(false);

  // Calculate totals with options
  const basePrice = service && duration ? service.price * duration.hours : 0;
  const ironingPrice = options.ironing && duration ? 2 * duration.hours : 0;
  const householdProductsPrice = options.householdProducts && duration ? 3 * duration.hours : 0;
  const subtotal = basePrice + ironingPrice + householdProductsPrice;
  const wecasaDiscount = isWecasaClubEnabled ? 15 : 0;
  const totalAfterDiscount = subtotal - wecasaDiscount;
  const taxCreditAmount = totalAfterDiscount * 0.5;
  const finalAmount = totalAfterDiscount - taxCreditAmount;

  // Format time for display
  const formatTime = (timeString: string) => {
    if (!timeString) return '';
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    // const minute = parseInt(minutes);
    
    if (hour === 0) {
      return `12:${minutes} AM`;
    } else if (hour < 12) {
      return `${hour}:${minutes} AM`;
    } else if (hour === 12) {
      return `12:${minutes} PM`;
    } else {
      return `${hour - 12}:${minutes} PM`;
    }
  };

  // Show welcome state when no data is available
  const showWelcomeState = !address && !service;

  // Determine if Follow button should be shown based on current step
  const shouldShowFollowButton = () => {
    // Steps where Follow button should NOT be shown
    const noFollowButtonSteps = [
      '/domestic-cleaning/booking/signup/option',
      '/domestic-cleaning/booking/signup/account',
      '/domestic-cleaning/booking/recap'
    ];
    
    return !noFollowButtonSteps.some(step => pathname.includes(step));
  };

  return (
    <>
      {/* Desktop Cart */}
      <div className="hidden lg:block bg-white rounded-xl shadow-md p-6 mb-12">
        <h3 className="text-lg font-bold text-gray-900 mb-6">My cart</h3>
      
      {showWelcomeState ? (
        // Welcome State
        <div className="text-center">
          {/* Character Illustration */}
          <div className="mb-6">
            <div className="w-20 h-20 mx-auto">
              <Image 
                src="/images/booking/booking-welcome-icon.svg" 
                alt="Welcome character" 
                className="w-full h-full object-contain"
                width={80}
                height={80}
              />
            </div>
          </div>
          
          {/* Welcome message */}
          <div className="space-y-2">
            <p className="text-gray-600 font-medium">Welcome!</p>
            <p className="text-gray-500 text-sm">We look forward to taking care of your home.</p>
          </div>
        </div>
      ) : (
        // Booking Data State
        <>
          {/* Address Section */}
          {(address || service) && (
            <div className="mb-6 border-b border-gray-200 pb-4">
              <div className="flex items-start space-x-3">
              <FaLocationDot className="h-6 w-6 text-orange-500 mt-0.5 flex-shrink-0" />

                <div className="flex-1 min-w-0">
                  <p className="text-sm lg:text-base font-medium text-gray-900">
                    {address ? address.address : "124 Rue Petit, 75019, Paris"}
                  </p>
                  {isAddressExpanded && (
                    <p className="text-xs lg:text-sm text-gray-500">
                      No further information
                    </p>
                  )}
                </div>
                <button 
                  onClick={() => setIsAddressExpanded(!isAddressExpanded)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg 
                    className={`h-4 w-4 transition-transform ${isAddressExpanded ? 'rotate-180' : ''}`} 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>
            </div>
          )}

          {/* Service Section */}
          {service && (
            <div className="mb-6">
              <div className="flex items-start space-x-3">
              <FaCartShopping className="h-6 w-6 text-orange-500 mt-0.5 flex-shrink-0" />

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <p className="text-sm lg:text-base font-bold text-gray-900">Household</p>
                    <div className="flex items-center space-x-2">
                      <div className="text-right">
                        <p className="text-sm lg:text-base font-bold text-gray-900">
                          {service && duration ? (service.price * duration.hours * 0.5).toFixed(2) : '99.75'} €
                        </p>
                        <p className="text-xs lg:text-sm text-gray-500">
                          or {service && duration ? (service.price * duration.hours).toFixed(2) : '199.50'}€ before tax credit
                        </p>
                      </div>
                      <button 
                        onClick={() => setIsServiceExpanded(!isServiceExpanded)}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <svg 
                          className={`h-4 w-4 transition-transform ${isServiceExpanded ? 'rotate-180' : ''}`} 
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  
                  {/* Expanded Service Details */}
                  {isServiceExpanded && (
                    <div className="mt-1">
                      <p className="text-xs lg:text-sm text-gray-600">• {service ? service.name : 'Regular classic cleaning'}</p>
                      {schedule && (
                        <p className="text-xs lg:text-sm text-gray-600">
                          • {schedule.frequency === 'weekly' ? 'Once a week' : 
                             schedule.frequency === 'bi-weekly' ? 'Once every two weeks' : 
                             schedule.frequency === 'monthly' ? 'Once a month' : 'Only once'}
                        </p>
                      )}
                      {duration && (
                        <p className="text-xs lg:text-sm text-gray-600">• For {duration.hours} hour{duration.hours !== 1 ? 's' : ''}</p>
                      )}
                      
                      {/* Options listed under Household */}
                      {options.ironing && (
                        <div className="flex justify-between">
                          <p className="text-xs lg:text-sm text-gray-600">• Ironing</p>
                          <p className="text-xs lg:text-sm text-gray-600">2.00 €/h</p>
                        </div>
                      )}
                      {options.householdProducts && (
                        <div className="flex justify-between">
                          <p className="text-xs lg:text-sm text-gray-600">• Household products</p>
                          <p className="text-xs lg:text-sm text-gray-600">3.00 €/h</p>
                        </div>
                      )}
                      
                      {/* Animals information */}
                      {animals && animals.hasPets && (
                        <p className="text-xs lg:text-sm text-gray-600">• Presence of animals</p>
                      )}
                      
                      {/* Hourly rate display */}
                      <div className="mt-2 flex justify-end">
                        <p className="text-sm lg:text-base text-gray-600">
                          {service ? service.price.toFixed(2) : '29.90'} €/h
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Session Date Section */}
          {session && (
            <div className="mb-6">
              <div className="flex items-start space-x-3">
              <FaRegClock className="h-6 w-6 text-orange-500 mt-0.5 flex-shrink-0" />

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm lg:text-base font-bold text-gray-900">Session date</p>
                    <button 
                      onClick={() => setIsSessionExpanded(!isSessionExpanded)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <svg 
                        className={`h-4 w-4 transition-transform ${isSessionExpanded ? 'rotate-180' : ''}`} 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                  </div>
                  
                  {/* Collapsed Session Details */}
                  {!isSessionExpanded && session?.date && session?.time && (
                    <div className="mt-1">
                      <p className="text-xs lg:text-sm text-gray-600">
                        {new Date(session.date).toLocaleDateString('en', { 
                          weekday: 'short', 
                          month: 'short', 
                          day: 'numeric' 
                        })} at {formatTime(session.time)}
                      </p>
                      {session?.timeSlot && session.timeSlot.split(',').length > 1 && (
                        <p className="text-xs lg:text-sm text-gray-500 mt-1">
                          {session.timeSlot.split(',').length - 1} other availabilities
                        </p>
                      )}
                    </div>
                  )}

                  {/* Expanded Session Details */}
                  {isSessionExpanded && (
                    <div className="mt-1">
                      {session?.date && session?.time ? (
                        <div>
                          <p className="text-xs lg:text-sm text-gray-600">
                            {new Date(session.date).toLocaleDateString('en', { 
                              weekday: 'short', 
                              month: 'short', 
                              day: 'numeric' 
                            })} at {formatTime(session.time)}
                          </p>
                          {session?.timeSlot && session.timeSlot.split(',').length > 1 && (
                            <p className="text-xs lg:text-sm text-gray-500 mt-1">
                              {session.timeSlot.split(',').length - 1} other availabilities
                            </p>
                          )}
                          
                          {/* Time slots display */}
                          {session?.timeSlot && (
                            <div className="mt-2">
                              <p className="text-xs lg:text-sm font-medium text-gray-700 mb-1">
                                {new Date(session.date).toLocaleDateString('en', { 
                                  weekday: 'long', 
                                  month: 'long', 
                                  day: 'numeric' 
                                })}
                              </p>
                              <div className="flex flex-wrap gap-1">
                                {session.timeSlot.split(',').map((slot, index) => (
                                  <span
                                    key={index}
                                    className={`px-2 py-1 text-xs rounded ${
                                      index === 0 
                                        ? 'bg-gradient-to-r from-orange-400 to-pink-400 text-white' 
                                        : 'bg-gray-100 text-gray-600'
                                    }`}
                                  >
                                    {formatTime(slot)}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      ) : (
                        <p className="text-xs lg:text-sm text-gray-600">
                          Choose a date for your session.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Discounts */}
          {isWecasaClubEnabled && (
            <div className="mb-4">
              <div className="flex justify-between text-sm lg:text-base">
                <span className="text-gray-600">Discounts Club Wecasa</span>
                <span className="text-pink-500">-{wecasaDiscount.toFixed(2)} €</span>
              </div>
            </div>
          )}

          {/* Price Breakdown */}
          {(cartTotal > 0 || (service && duration)) && (
            <div className="border-t border-gray-200 pt-4 mb-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm lg:text-base">
                  <span className="text-gray-600">Total</span>
                  <span className="font-medium">
                    {subtotal.toFixed(2)} €
                  </span>
                </div>
                <div className="flex justify-between text-sm lg:text-base">
                  <span className="text-gray-600 underline cursor-pointer">
                    50% tax credit
                  </span>
                  <span className="text-gray-500">
                    - {taxCreditAmount.toFixed(2)} €
                  </span>
                </div>
                <div className="flex justify-between text-sm lg:text-base font-bold">
                  <span className="text-gray-900">After tax credit</span>
                  <span className="text-gray-900">
                    €{finalAmount.toFixed(2)}
                  </span>
                </div>
              </div>
              
              <p className="text-xs lg:text-sm text-gray-500 mt-2 text-right">
                Service charge included
              </p>
            </div>
          )}

          {/* Club Wecasa Offer */}
          <div className="mt-4 bg-pink-100 rounded-lg p-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 flex-1">
                
                <div className="text-xs lg:text-sm text-gray-700">
                  <p>You save <span className="font-bold text-xl text-pink-700">€{wecasaDiscount.toFixed(2)}</span> with the Wecasa Club. Great!</p>
                  <p>Free for 1 month then €9.90/month, cancel anytime.</p>
                </div>
              </div>
              <div className="ml-3">
                <button 
                  onClick={() => setIsWecasaClubEnabled(!isWecasaClubEnabled)}
                  className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2 ${
                    isWecasaClubEnabled ? 'bg-pink-500' : 'bg-gray-200'
                  }`}
                >
                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-lg transition-transform ${
                    isWecasaClubEnabled ? 'translate-x-4' : 'translate-x-0'
                  }`} />
                </button>
              </div>
            </div>
          </div>
        </>
      )}
      </div>

      {/* Mobile Cart Overlay */}
      {isMobileCartExpanded && (
        <div className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-[80]" onClick={() => setIsMobileCartExpanded(false)}>
          <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-xl max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-gray-900">My cart</h3>
                <button onClick={() => setIsMobileCartExpanded(false)} className="text-gray-400">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              {/* Mobile Cart Content - Same as desktop but simplified */}
              {!showWelcomeState ? (
                <>
                  {/* Address Section */}
                  {(address || service) && (
                    <div className="mb-4 border-b border-gray-200 pb-4">
                      <div className="flex items-start space-x-3">
                        <FaLocationDot className="h-5 w-5 text-orange-500 mt-0.5 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900">
                            {address ? address.address : "124 Rue Petit, 75019, Paris"}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Service Section */}
                  {service && (
                    <div className="mb-4">
                      <div className="flex items-start space-x-3">
                        <FaCartShopping className="h-5 w-5 text-orange-500 mt-0.5 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <p className="text-sm font-bold text-gray-900">Household</p>
                            <div className="text-right">
                              <p className="text-sm font-bold text-gray-900">
                                {service && duration ? (service.price * duration.hours * 0.5).toFixed(2) : '99.75'} €
                              </p>
                              <p className="text-xs text-gray-500">
                                or {service && duration ? (service.price * duration.hours).toFixed(2) : '199.50'}€ before tax credit
                              </p>
                            </div>
                          </div>
                          
                          <div className="mt-2">
                            <p className="text-xs text-gray-600">• {service ? service.name : 'Regular classic cleaning'}</p>
                            {schedule && (
                              <p className="text-xs text-gray-600">
                                • {schedule.frequency === 'weekly' ? 'Once a week' : 
                                   schedule.frequency === 'bi-weekly' ? 'Once every two weeks' : 
                                   schedule.frequency === 'monthly' ? 'Once a month' : 'Only once'}
                              </p>
                            )}
                            {duration && (
                              <p className="text-xs text-gray-600">• For {duration.hours} hour{duration.hours !== 1 ? 's' : ''}</p>
                            )}
                            
                            {options.ironing && (
                              <div className="flex justify-between">
                                <p className="text-xs text-gray-600">• Ironing</p>
                                <p className="text-xs text-gray-600">2.00 €/h</p>
                              </div>
                            )}
                            {options.householdProducts && (
                              <div className="flex justify-between">
                                <p className="text-xs text-gray-600">• Household products</p>
                                <p className="text-xs text-gray-600">3.00 €/h</p>
                              </div>
                            )}
                            
                            {animals && animals.hasPets && (
                              <p className="text-xs text-gray-600">• Presence of animals</p>
                            )}
                            
                            <div className="mt-2 flex justify-end">
                              <p className="text-sm text-gray-600">
                                {service ? service.price.toFixed(2) : '29.90'} €/h
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Session Date Section */}
                  {session && (
                    <div className="mb-4">
                      <div className="flex items-start space-x-3">
                        <FaRegClock className="h-5 w-5 text-orange-500 mt-0.5 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <p className="text-sm font-bold text-gray-900">Session date</p>
                          </div>
                          
                          {session?.date && session?.time && (
                            <div className="mt-1">
                              <p className="text-xs text-gray-600">
                                {new Date(session.date).toLocaleDateString('en', { 
                                  weekday: 'short', 
                                  month: 'short', 
                                  day: 'numeric' 
                                })} at {formatTime(session.time)}
                              </p>
                              {session?.timeSlot && session.timeSlot.split(',').length > 1 && (
                                <p className="text-xs text-gray-500 mt-1">
                                  {session.timeSlot.split(',').length - 1} other availabilities
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Price Breakdown */}
                  {(cartTotal > 0 || (service && duration)) && (
                    <div className="border-t border-gray-200 pt-4 mb-4">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Total</span>
                          <span className="font-medium">{subtotal.toFixed(2)} €</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600 underline cursor-pointer">50% tax credit</span>
                          <span className="text-gray-500">- {taxCreditAmount.toFixed(2)} €</span>
                        </div>
                        <div className="flex justify-between text-sm font-bold">
                          <span className="text-gray-900">After tax credit</span>
                          <span className="text-gray-900">€{finalAmount.toFixed(2)}</span>
                        </div>
                      </div>
                      
                      <p className="text-xs text-gray-500 mt-2 text-right">Service charge included</p>
                    </div>
                  )}

                  {/* Club Wecasa Offer */}
                  <div className="mt-4 bg-pink-100 rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 flex-1">
                        <div className="text-xs text-gray-700">
                          <p>You save <span className="font-bold text-xl text-pink-700">€{wecasaDiscount.toFixed(2)}</span> with the Wecasa Club. Great!</p>
                          <p>Free for 1 month then €9.90/month, cancel anytime.</p>
                        </div>
                      </div>
                      <div className="ml-3">
                        <button 
                          onClick={() => setIsWecasaClubEnabled(!isWecasaClubEnabled)}
                          className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2 ${
                            isWecasaClubEnabled ? 'bg-pink-500' : 'bg-gray-200'
                          }`}
                        >
                          <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-lg transition-transform ${
                            isWecasaClubEnabled ? 'translate-x-4' : 'translate-x-0'
                          }`} />
                        </button>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                // Welcome State for Mobile
                <div className="text-center py-8">
                  <div className="w-16 h-16 mx-auto mb-4">
                    <Image 
                      src="/images/booking/booking-welcome-icon.svg" 
                      alt="Welcome character" 
                      className="w-full h-full object-contain"
                      width={80}
                      height={80}
                    />
                  </div>
                  <div className="space-y-2">
                    <p className="text-gray-600 font-medium">Welcome!</p>
                    <p className="text-gray-500 text-sm">We look forward to taking care of your home.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Cart - Sticky Bottom */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white shadow-md border-t border-gray-100 p-3 z-[70]">
        <div className={`flex items-center ${shouldShowFollowButton() ? 'justify-between' : 'justify-center'}`}>
          <div className={`flex items-center space-x-3 ${shouldShowFollowButton() ? 'flex-1' : 'flex-1'}`}>
            <div className="text-gray-900" onClick={() => setIsMobileCartExpanded(true)}>
              <div className="text-base font-bold">
                {service && duration ? `${(service.price * 0.5).toFixed(2)} €/h` : '21.45 €/h'}
              </div>
              <div className="text-xs opacity-90">
                €{service && duration ? (service.price * duration.hours).toFixed(2) : '42.90'}/hour before tax credit
              </div>
            </div>
            <button 
              onClick={() => setIsMobileCartExpanded(true)}
              className="text-gray-900 hover:text-gray-500 transition-colors self-start -mt-2"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
              </svg>
            </button>
          </div>
          {shouldShowFollowButton() && (
            <button 
              onClick={onNext}
              disabled={nextDisabled}
              className="bg-gradient-to-r from-orange-400 to-pink-400 hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium px-6 py-2 rounded-full transition-colors flex items-center space-x-2"
            >
              <span>{nextButtonText}</span>
              
            </button>
          )}
        </div>
      </div>
    </>
  );
}
