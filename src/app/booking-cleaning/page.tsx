"use client";

import { useRouter } from "next/navigation";
import StepOne from "@/components/BookingCleaning/Steps/StepOne";
import BookingButton from "@/components/BookingCleaning/StepButton";

export default function StepOnePage() {
  const router = useRouter();

  const nextStep = () => {
    router.push("/booking-cleaning/step-two");
  };

  return (
    <div>
      <StepOne />
      <div onClick={nextStep}>
        <BookingButton />
      </div>
    </div>
  );
}
