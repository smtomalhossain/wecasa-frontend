"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useBookingStore } from '@/stores/bookingStore';
import { CountryDropdown, Country } from '@/components/ui/country-dropdown';

export default function BookingAccountStep() {
  const { setUser } = useBookingStore();
  const router = useRouter();
  const [formData, setFormData] = useState({
    gender: '',
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<Country | undefined>(undefined);

  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleCreateAccount = () => {
    if (formData.firstName && formData.lastName && formData.email && formData.phone && formData.password && selectedCountry) {
      const fullPhoneNumber = `${selectedCountry.countryCallingCodes[0]}${formData.phone}`;
      setUser({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: fullPhoneNumber,
        password: formData.password,
        signupOption: 'account'
      });
      router.push('/domestic-cleaning/booking/recap');
    }
  };

  const handleLogin = () => {
    // Handle login logic here
    console.log('Login clicked');
  };

  const isFormValid = Boolean(formData.firstName && formData.lastName && formData.email && formData.phone && formData.password && selectedCountry);

  return (
    <>
      {/* Main Content */}
      <div className="bg-white w-full lg:pb-20 pb-12">
        {/* Header */}
        <div className="lg:mb-8 mb-4">
          <h1 className="lg:text-3xl text-2xl font-bold text-gray-900 mb-2">
            New to Wecasa? Sign up to continue
          </h1>
        </div>

        {/* Form */}
        <div className="lg:space-y-6 space-y-4 max-w-full">
          {/* Gender Selection */}
          <div className="space-y-3">
            <p className="text-sm font-medium text-gray-700">Gender</p>
            <div className="flex lg:space-x-6 space-x-4">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="gender"
                  value="madam"
                  checked={formData.gender === 'madam'}
                  onChange={(e) => handleInputChange('gender', e.target.value)}
                  className="h-5 w-5 text-orange-600 focus:ring-orange-500 border-gray-300 cursor-pointer"
                />
                <span className="ml-2 text-sm text-gray-700">Madam</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="gender"
                  value="sir"
                  checked={formData.gender === 'sir'}
                  onChange={(e) => handleInputChange('gender', e.target.value)}
                  className="h-5 w-5 text-orange-600 focus:ring-orange-500 border-gray-300 cursor-pointer"
                />
                <span className="ml-2 text-sm text-gray-700">Sir</span>
              </label>
            </div>
          </div>

          {/* Name Fields */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <input
                type="text"
                placeholder="First name"
                value={formData.firstName}
                onChange={(e) => handleInputChange('firstName', e.target.value)}
                className="w-full px-3 lg:py-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              />
            </div>
            <div>
              <input
                type="text"
                placeholder="Name"
                value={formData.lastName}
                onChange={(e) => handleInputChange('lastName', e.target.value)}
                className="w-full px-3 lg:py-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              />
            </div>
          </div>

          {/* Phone Field */}
          <div>
            <div className="relative">
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2 z-10">
                <CountryDropdown
                  onChange={setSelectedCountry}
                  defaultValue="FRA"
                  slim={true}
                  placeholder=""
                />
              </div>
              <input
                type="tel"
                placeholder="Phone"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                className="w-full pl-24 pr-3 lg:py-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Used by your pro to communicate with you.
            </p>
          </div>

          {/* Email Field */}
          <div>
            <input
              type="email"
              placeholder="E-mail"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className="w-full px-3 lg:py-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
            />
          </div>

          {/* Password Field */}
          <div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
                className="w-full px-3 lg:py-3 py-2 pr-20 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {showPassword ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L8.464 8.464M14.12 14.12l1.415 1.415M14.12 14.12L9.878 9.878m4.242 4.242L9.878 9.878" />
                  ) : (
                    <>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </>
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* Legal Agreement */}
          <p className="text-xs text-gray-600">
            By creating an account, you agree to our{' '}
            <a href="#" className="underline text-blue-600 hover:text-blue-700">
              Terms of Service
            </a>{' '}
            and{' '}
            <a href="#" className="underline text-blue-600 hover:text-blue-700">
              Privacy Policy
            </a>
            .
          </p>

          {/* Create Account Button */}
          <button
            onClick={handleCreateAccount}
            disabled={!isFormValid}
            className={`w-full lg:py-3 py-2 rounded-lg font-semibold transition-all ${
              isFormValid
                ? 'bg-gradient-to-r from-orange-400 to-pink-400 text-white hover:opacity-90'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            Create an account
          </button>

          {/* Login Link */}
          <div className="text-center">
            <p className="text-gray-700">
              Already registered?{' '}
              <button
                onClick={handleLogin}
                className="text-blue-600 hover:text-blue-700 underline"
              >
                Log in here
              </button>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
