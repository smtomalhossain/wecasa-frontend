"use client";

import React from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useBookingStore } from '@/stores/bookingStore';
import BookingCart from '@/components/Booking/DomesticCleaning/BookingCart';
import BookingHeader from '@/components/layout/BookingHeader';
import PageLayout from '@/components/layout/PageLayout';
import BottomNavigation from '@/components/Booking/DomesticCleaning/BottomNavigation';

interface BookingLayoutProps {
  children: React.ReactNode;
  showBottomNavigation?: boolean;
  onNext?: () => void;
  nextDisabled?: boolean;
  nextButtonText?: string;
}

export default function BookingLayout({ 
  children, 
  showBottomNavigation: _showBottomNavigation = false, 
  onNext, 
  nextDisabled = false, 
  nextButtonText = "Following" 
}: BookingLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { service, schedule, duration, session } = useBookingStore();

  // Determine if Follow button should be shown (same logic as BookingCart)
  const shouldShowFollowButton = () => {
    const noFollowButtonSteps = [
      '/domestic-cleaning/booking/signup/option',
      '/domestic-cleaning/booking/signup/account',
      '/domestic-cleaning/booking/recap'
    ];
    
    return !noFollowButtonSteps.some(step => pathname.includes(step));
  };

  const handleBack = () => {
    // Handle conditional navigation based on service type and current path
    switch (pathname) {
      case '/domestic-cleaning/booking':
        router.push('/');
        break;
      case '/domestic-cleaning/booking/services':
        router.push('/domestic-cleaning/booking');
        break;
      case '/domestic-cleaning/booking/scheduling':
        // Scheduling only exists for "regular-classic" service
        router.push('/domestic-cleaning/booking/services');
        break;
      case '/domestic-cleaning/booking/duration':
        // If service is "regular-classic", go to scheduling, otherwise go to services
        if (service?.id === 'regular-classic') {
          router.push('/domestic-cleaning/booking/scheduling');
        } else {
          router.push('/domestic-cleaning/booking/services');
        }
        break;
      case '/domestic-cleaning/booking/options':
        router.push('/domestic-cleaning/booking/duration');
        break;
      case '/domestic-cleaning/booking/animals':
        router.push('/domestic-cleaning/booking/options');
        break;
      case '/domestic-cleaning/booking/session/calendar':
        router.push('/domestic-cleaning/booking/animals');
        break;
      case '/domestic-cleaning/booking/session/hour':
        router.push('/domestic-cleaning/booking/session/calendar');
        break;
      case '/domestic-cleaning/booking/signup/option':
        router.push('/domestic-cleaning/booking/session/hour');
        break;
      case '/domestic-cleaning/booking/signup/account':
        router.push('/domestic-cleaning/booking/signup/option');
        break;
      case '/domestic-cleaning/booking/recap':
        router.push('/domestic-cleaning/booking/signup/account');
        break;
      default:
        router.push('/');
    }
  };

  const handleNext = () => {
    // Handle forward navigation based on current path
    switch (pathname) {
      case '/domestic-cleaning/booking':
        router.push('/domestic-cleaning/booking/services');
        break;
      case '/domestic-cleaning/booking/services':
        router.push('/domestic-cleaning/booking/scheduling');
        break;
      case '/domestic-cleaning/booking/scheduling':
        router.push('/domestic-cleaning/booking/duration');
        break;
      case '/domestic-cleaning/booking/duration':
        router.push('/domestic-cleaning/booking/options');
        break;
      case '/domestic-cleaning/booking/options':
        router.push('/domestic-cleaning/booking/animals');
        break;
      case '/domestic-cleaning/booking/animals':
        router.push('/domestic-cleaning/booking/session/calendar');
        break;
      case '/domestic-cleaning/booking/session/calendar':
        router.push('/domestic-cleaning/booking/session/hour');
        break;
      case '/domestic-cleaning/booking/session/hour':
        router.push('/domestic-cleaning/booking/signup/option');
        break;
      case '/domestic-cleaning/booking/signup/option':
        router.push('/domestic-cleaning/booking/signup/account');
        break;
      case '/domestic-cleaning/booking/signup/account':
        router.push('/domestic-cleaning/booking/recap');
        break;
      default:
        break;
    }
  };

  const getNextButtonDisabled = () => {
    // Return disabled state based on current step
    switch (pathname) {
      case '/domestic-cleaning/booking':
        return false; // Address step - handled by page
      case '/domestic-cleaning/booking/services':
        return service === null;
      case '/domestic-cleaning/booking/scheduling':
        return schedule === null;
      case '/domestic-cleaning/booking/duration':
        return duration === null;
      case '/domestic-cleaning/booking/options':
        return false; // Options step - always enabled
      case '/domestic-cleaning/booking/animals':
        return false; // Animals step - always enabled
      case '/domestic-cleaning/booking/session/calendar':
        return !session?.date;
      case '/domestic-cleaning/booking/session/hour':
        return !session?.timeSlot;
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Booking Header */}
      <BookingHeader onBack={handleBack} />
      
      {/* Main Content */}
      <div className="py-0">
        <PageLayout variant="default">
          <div className="flex flex-col lg:flex-row lg:gap-16 gap-6">
            {/* Main Content Area */}
            <div className={`lg:w-[55%] ${shouldShowFollowButton() ? 'lg:pb-0 pb-20' : 'pb-0'}`}>
              {children}
            </div>
          
            {/* Cart Sidebar */}
            <div className="lg:w-[45%]">
              <div className="sticky top-8">
                <BookingCart 
                  onNext={onNext || handleNext}
                  nextDisabled={nextDisabled !== undefined ? nextDisabled : getNextButtonDisabled()}
                  nextButtonText={nextButtonText}
                />
              </div>
            </div>
          </div>
        </PageLayout>
      </div>
      
      {/* Bottom Navigation - show for all steps except signup and recap, hide on mobile when Follow button is shown */}
      {!pathname.includes('/signup') && !pathname.includes('/recap') && (
        <div className={shouldShowFollowButton() ? "hidden lg:block" : ""}>
          <BottomNavigation 
            onNext={onNext || handleNext}
            disabled={nextDisabled !== undefined ? nextDisabled : getNextButtonDisabled()}
            buttonText={nextButtonText}
          />
        </div>
      )}
    </div>
  );
}
