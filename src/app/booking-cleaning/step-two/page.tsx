"use client";

import { useRouter } from "next/navigation";
import StepTwo from "@/components/BookingCleaning/Steps/StepTwo";
import BookingButton from "@/components/BookingCleaning/StepButton";

export default function StepTwoPage() {
  const router = useRouter();

  const nextStep = () => {
    router.push("/booking-cleaning/step-two");
  };

  return (
    <div>
      <StepTwo />
      <div onClick={nextStep}>
        <BookingButton />
      </div>
    </div>
  );
}
