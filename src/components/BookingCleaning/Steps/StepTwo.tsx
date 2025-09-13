import { useState } from "react";
import Image from "next/image";
import BookingButton from "../StepButton";
import { StepTwoData } from "@/assets/data/booking-cleaning/data";



export default function StepTwo() {
  const [activeCard, setActiveCard] = useState(StepTwoData[0].id); // first card active by default

  const toggleCard = (id: number) => {
    setActiveCard(id); // clicked card becomes active
  };

  return (
    <div className="space-y-4 mb-20">
      <h2 className="text-2xl font-black text-gray-900 mb-4">
        Choisissez votre ménage ✨
      </h2>
      {StepTwoData.map((service) => {
        const isActive = activeCard === service.id;
        return (
          <div
            key={service.id}
            className={`relative rounded-xl bg-white p-4  transition cursor-pointer
              ${isActive ? "border-3 border-red-400 hover:shadow-[0_8px_20px_-2px_rgba(0,0,0,0.15)]" : "shadow-[0_4px_20px_0_rgba(0,0,0,0.06)] hover:shadow-[0_8px_20px_-2px_rgba(0,0,0,0.15)]"}
            `}
            onClick={() => toggleCard(service.id)}
          >
            {/* Top row: Image + Title/Price */}
            <div className="flex gap-4 items-center">
              <div className="w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  width={80}
                  height={80}
                  className="object-cover"
                />
              </div>

              <div className="flex-1 flex-col ">
                <h3 className="font-semibold text-[16px]">{service.title}</h3>
                <div className="">
                  {service.discountedPrice ? (
                    <p className="text-[#ea663f] text-[13px] font-bold">
                      {service.discountedPrice}{" "}
                      <span className="line-through text-gray-400 font-normal ml-1">
                        {service.price}
                      </span>
                    </p>
                  ) : (
                    <p className="text-[#ea663f] text-[13px] font-bold">{service.price}</p>
                  )}
                  <div className="flex items-center gap-2">
                    <p className="text-[#ea663f] text-[13px] font-bold">
                      {service.afterCredit}
                    </p>
                    <p className="text-gray-800 font-medium text-[13px]">
                      {service.afterCreditTitle}
                    </p>
                  </div>

                </div>
              </div>
            </div>

            {/* Bullet points - only show if active */}
            {isActive && service.description && (
              <ul className="mt-3 list-disc pl-5 text-sm text-gray-700 space-y-1">
                {service.description.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            )}

            {/* Popular badge */}
            {service.popular && (
              <span className="absolute top-2 right-2 rounded-full bg-yellow-400 px-3 py-1 text-xs font-semibold">
                Populaire
              </span>
            )}
          </div>
        );
      })}
      <BookingButton />
    </div>
  );
}
