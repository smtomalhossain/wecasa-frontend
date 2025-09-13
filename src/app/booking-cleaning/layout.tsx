"use client";
import BookingButton from "@/components/BookingCleaning/StepButton";
import BookingHeader from "@/components/BookingCleaning/BookingHeader";
import BookingSidebar from "@/components/BookingCleaning/BookingSidebar";
import { useState } from "react";
import StepOne from "@/components/BookingCleaning/Steps/StepOne";
import StepTwo from "@/components/BookingCleaning/Steps/StepTwo";
import StepThree from "@/components/BookingCleaning/Steps/StepThree";
import StepFour from "@/components/BookingCleaning/Steps/StepFour";
import StepFive from "@/components/BookingCleaning/Steps/StepFive";
import StepSix from "@/components/BookingCleaning/Steps/StepSix";
import StepSeven from "@/components/BookingCleaning/Steps/StepSeven";
import StepEight from "@/components/BookingCleaning/Steps/StepEight";

export default function BookingLayout() {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    <StepOne key="step1" />,
    <StepTwo key="step2" />,
    <StepThree key="step3" />,
    <StepFour key="step4" />,
    <StepFive key="step5" />,
    <StepSix key="step6" />,
    <StepSeven key="step7" />,
    <StepEight key="step8" />,
  ];

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px- sm:px-6">
        {/* Header */}
        <BookingHeader onBack={prevStep} />

        {/* Main content + sidebar */}
        <div className="max-w-7xl mx-auto gap-15 px- lg:px-8 py-4 flex items-start justify-between">
          {/* Left content (form, children) */}
          <main className="flex-1 order-2 lg:order-1 px-4">
            {steps[currentStep]}
          </main>

          {/* Right sidebar */}
          <aside className="hidden lg:flex w-full lg:w-[490px] order-1 lg:order-2">
            <BookingSidebar />
          </aside>
        </div>
      </div>
      {/* Next button */}
      <div onClick={nextStep}>
        <BookingButton />
      </div>
    </div>
  );
}
