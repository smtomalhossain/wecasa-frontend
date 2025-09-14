"use client";

import React, { useState } from 'react';
import { useBookingStore } from '@/stores/bookingStore';
import Image from 'next/image';

export default function BookingRecapStep() {
  const { 
    address, 
    service, 
    schedule, 
    duration, 
    options, 
    animals, 
    session, 
    user
  } = useBookingStore();

  const [expectations, setExpectations] = useState('');
  const [immediateAdvance, setImmediateAdvance] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvc, setCvc] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleBookCleaning = () => {
    setShowConfirmation(true);
  };

  const handleConfirmBooking = () => {
    // Here you would typically send the booking to your backend
    console.log('Booking confirmed:', {
      address,
      service,
      schedule,
      duration,
      options,
      animals,
      session,
      user,
      expectations,
      immediateAdvance,
      cardNumber,
      expiryDate,
      cvc
    });
    
    // Close confirmation popup
    setShowConfirmation(false);
    
    // Here you would typically redirect to a success page
    // For now, we'll just show a success message
    alert('Booking confirmed! Thank you for choosing Wecasa.');
  };

  const handleCancelBooking = () => {
    setShowConfirmation(false);
  };

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'AM' : 'PM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  return (
    <>
      {/* Main Content */}
      <div className="bg-white w-full lg:pb-20 pb-12">
        {/* Header */}
        <div className="lg:mb-8 mb-4">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-16 h-16 bg-[#f85d2d] rounded-lg flex items-center justify-center">
              <Image src="/images/service-categories/color-card-1.jpg" alt="Welcome character" width={96} height={96} />
            </div>
            <h1 className="lg:text-3xl text-2xl font-bold text-gray-900">
              All good? Book your cleaning
            </h1>
          </div>
        </div>

        {/* Form Content */}
        <div className="lg:space-y-6 space-y-4 max-w-2xl">
          {/* Expectations */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Any particular expectations regarding the pro or the session?
            </label>
            <textarea
              value={expectations}
              onChange={(e) => setExpectations(e.target.value)}
              rows={4}
              className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 resize-none lg:text-sm text-xs"
              placeholder=""
            />
            <p className="text-xs text-gray-500 mt-1">
              Be careful not to disclose any medical information.
            </p>
          </div>

          {/* Housekeeper Information */}
          <div 
            className="rounded-lg p-4 bg-cover bg-center bg-no-repeat relative"
            style={{ backgroundImage: 'url(/images/booking/recap/who-my-housekeeper.jpg)' }}
          >
            {/* Overlay for better text readability */}
            <div className="absolute inset-0 bg-transparent rounded-lg"></div>
            
            <div className="relative z-10 flex items-center justify-between">
              <div>
                <h3 className="font-bold lg:text-lg text-base text-gray-900 mb-2">Who will be my housekeeper?</h3>
                <button className="lg:text-sm text-xs rounded-full text-gray-800 font-medium border border-gray-500 px-3 py-1 hover:bg-gray-100">
                  Learn more
                </button>
              </div>
            </div>
          </div>

          {/* Immediate Advance of Tax Credit */}
          <div className="bg-yellow-50 rounded-lg lg:p-4 p-3 border border-yellow-200">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded">
                    Save 50%
                  </span>
                  <h3 className="font-bold text-gray-900">Immediate advance of tax credit</h3>
                </div>
                <p className="text-sm text-gray-700 mb-3">
                  Your sessions at <strong>€99.75</strong>, instead of <span className="line-through">€199.50</span>. Learn more
                </p>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-700">Enable immediate advance</span>
                  <button
                    onClick={() => setImmediateAdvance(!immediateAdvance)}
                    className={`w-10 h-6 rounded-full transition-colors ${
                      immediateAdvance ? 'bg-orange-500' : 'bg-gray-300'
                    }`}
                  >
                    <div className={`w-4 h-4 bg-white rounded-full transition-transform ${
                      immediateAdvance ? 'translate-x-5' : 'translate-x-1'
                    }`}></div>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div>
            <h3 className="font-bold lg:text-lg text-base text-gray-900 mb-2">Your payment method</h3>
            <div className="bg-yellow-50 rounded-lg lg:p-4 p-3 mb-4">
              <div className="text-left">
                <p className="text-lg lg:text-xl font-bold text-gray-900">0 € to pay now 😊</p>
                <p className="text-sm text-gray-600 mt-2">
                  Payment will take place after the session. Wecasa takes a bank imprint to guarantee your reservation and payment to the pro.
                </p>
              </div>
            </div>

            {/* Add Card Section */}
            <div className="border border-gray-200 rounded-lg lg:p-4 p-3">
              <div className="flex items-center space-x-2 mb-3">
                <div className="lg:w-6 lg:h-6 w-5 h-5 bg-gray-800 rounded flex items-center justify-center">
                  <div className="w-3 h-2 bg-white rounded-sm"></div>
                </div>
                <h4 className="font-semibold text-gray-900">Add a card</h4>
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
              </div>

              <div className="flex items-center space-x-1 mb-3">
                <Image src="/images/booking/recap/gb-payment.webp" alt="Secure payment" width={16} height={16} />
                <span className="text-sm text-gray-600">100% secure information</span>
              </div>

              <div className="flex items-center space-x-2 mb-3">
                <Image src="/images/booking/recap/visa.webp" alt="Visa" width={32} height={20} className="rounded" />
                <Image src="/images/booking/recap/master-card.webp" alt="Mastercard" width={32} height={20} className="rounded" />
                <Image src="/images/booking/recap/amex.webp" alt="American Express" width={32} height={20} className="rounded" />
                <Image src="/images/booking/recap/maestro.webp" alt="Maestro" width={32} height={20} className="rounded" />
              </div>

              {/* Card Input Fields */}
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="1234 1234 1234 1234"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 lg:text-sm text-xs"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="MM/AA"
                    value={expiryDate}
                    onChange={(e) => setExpiryDate(e.target.value)}
                    className="px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 lg:text-sm text-xs"
                  />
                  <input
                    type="text"
                    placeholder="CVC"
                    value={cvc}
                    onChange={(e) => setCvc(e.target.value)}
                    className="px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 lg:text-sm text-xs"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Additional Benefits */}
          <div className="lg:space-y-3 space-y-2">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center">
                <Image src="/images/booking/recap/free-cancellation.webp" alt="Free cancellation" width={60} height={60} />
              </div>
              <div>
                <p className="font-semibold text-gray-900">Free cancellation</p>
                <p className="text-sm text-gray-600">Up to 24 hours before each session.</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center">
                <Image src="/images/booking/recap/cleaning-expert.webp" alt="Cleaning experts" width={60} height={60} />
              </div>
              <div>
                <p className="font-semibold text-gray-900">Cleaning experts</p>
                <p className="text-sm text-gray-600">Only home cleaning professionals.</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center">
                <Image src="/images/booking/recap/excellent.webp" alt="Excellent rating" width={60} height={60} />
              </div>
              <div>
                <p className="font-semibold text-gray-900">4.8/5 - Excellent</p>
                <p className="text-sm text-gray-600">Average rating over 336,493 cleaning sessions.</p>
              </div>
            </div>
          </div>

          {/* Terms and Conditions */}
          <p className="text-xs text-gray-600">
            By selecting the button below and booking, you agree to our{' '}
            <a href="#" className="underline text-blue-600 hover:text-blue-700">
              Terms of Service
            </a>{' '}
            and waive your right of withdrawal.
          </p>

          {/* Book Button */}
          <button
            onClick={handleBookCleaning}
            className="w-full lg:py-3 py-2 bg-gradient-to-r from-orange-400 to-pink-400 text-white font-bold lg:text-base text-sm rounded-full hover:opacity-90 transition-opacity"
          >
            Book my cleaning
          </button>
        </div>
      </div>

      {/* Confirmation Popup- Can be removed in the future*/}
      {showConfirmation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 rounded-t-xl">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">Confirm your booking</h2>
                <button
                  onClick={handleCancelBooking}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* Service Details */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Service Details</h3>
                <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Service:</span>
                    <span className="font-medium">{service?.name || 'Not selected'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Duration:</span>
                    <span className="font-medium">{duration?.hours ? `${duration.hours}h` : 'Not selected'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Schedule:</span>
                    <span className="font-medium">{schedule?.frequency || 'Not selected'}</span>
                  </div>
                </div>
              </div>

              {/* Address */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Location</h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="font-medium">{address?.address || 'Not provided'}</p>
                  {address?.city && <p className="text-gray-600">{address.city}</p>}
                  {address?.postalCode && <p className="text-gray-600">{address.postalCode}</p>}
                </div>
              </div>

              {/* Session Details */}
              {session && (
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Session</h3>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Date:</span>
                      <span className="font-medium">{session.date}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Time:</span>
                      <span className="font-medium">{session.time ? formatTime(session.time) : 'Not selected'}</span>
                    </div>
                    {session.timeSlot && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Time Slots:</span>
                        <span className="font-medium">{session.timeSlot}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Options */}
              {(options?.ironing || options?.householdProducts || animals?.hasPets) && (
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Additional Options</h3>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                    {options?.ironing && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Ironing:</span>
                        <span className="font-medium">+€2.00/h</span>
                      </div>
                    )}
                    {options?.householdProducts && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Household Products:</span>
                        <span className="font-medium">+€3.00/h</span>
                      </div>
                    )}
                    {animals?.hasPets && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Pets:</span>
                        <span className="font-medium">{animals.petTypes.join(', ')} ({animals.petCount})</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* User Information */}
              {user && (
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Contact Information</h3>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                    {user.firstName && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Name:</span>
                        <span className="font-medium">{user.firstName} {user.lastName}</span>
                      </div>
                    )}
                    {user.email && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Email:</span>
                        <span className="font-medium">{user.email}</span>
                      </div>
                    )}
                    {user.phone && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Phone:</span>
                        <span className="font-medium">{user.phone}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Expectations */}
              {expectations && (
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Special Requests</h3>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-700">{expectations}</p>
                  </div>
                </div>
              )}

              {/* Tax Credit */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Tax Credit</h3>
                <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Immediate advance:</span>
                    <span className={`font-medium ${immediateAdvance ? 'text-green-600' : 'text-gray-600'}`}>
                      {immediateAdvance ? 'Enabled' : 'Disabled'}
                    </span>
                  </div>
                  {immediateAdvance && (
                    <p className="text-sm text-gray-700 mt-2">
                      Your sessions at <strong>€99.75</strong>, instead of <span className="line-through">€199.50</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Payment */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Payment</h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Payment method:</span>
                    <span className="font-medium">
                      {cardNumber ? `**** **** **** ${cardNumber.slice(-4)}` : 'Card to be added'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">
                    Payment will take place after the session.
                  </p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="sticky bottom-0 bg-white border-t border-gray-200 px-6 py-4 rounded-b-xl">
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleCancelBooking}
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmBooking}
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-orange-400 to-pink-400 text-white font-bold rounded-lg hover:opacity-90 transition-opacity"
                >
                  Confirm Booking
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
