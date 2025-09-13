import { useState } from "react";
import Image from "next/image";
import BookingButton from "../StepButton";

const services = [
  {
    id: 1,
    title: "Ménage régulier classique",
    image: "/images/booking-cleaning/choose-1.webp",
    price: "29,90 €/h",
    discountedPrice: "29,90 €/h",
    afterCredit: "13,45 €/h",
    afterCreditTitle: "après crédit d'impôt",
    description: [
      "Sans engagement, arrêtez ou mettez en pause à tout moment sans frais",
      "Le même professionnel à chaque fois, que vous validez après la 1ère session",
      "Nettoyage des vitres inclus",
      "Repassage en option",
    ],
    popular: true,
  },
  {
    id: 2,
    title: "Ménage ponctuel classique",
    image: "/images/booking-cleaning/choose-2.webp",
    price: "29,90 €/h",
    afterCredit: "13,45 €/h",
    afterCreditTitle: "après crédit d'impôt",
    description: [
      "Pour une seule session",
      "Nettoyage des vitres inclus",
      "Repassage en option",
    ],
  },
  {
    id: 3,
    title: "Grand nettoyage",
    image: "/images/booking-cleaning/choose-3.webp",
    price: "32,90 €/h",
    afterCredit: "14,45 €/h",
    afterCreditTitle: "après crédit d'impôt",
    description: [
      "Pour un nettoyage de printemps",
      "Nettoyage des vitres inclus",
      "Fourniture des produits ménagers en option",
    ],
  },
  {
    id: 4,
    title: "Ménage état des lieux",
    image: "/images/booking-cleaning/choose-4.webp",
    price: "32,90 €/h",
    afterCredit: "16,45 €/h",
    afterCreditTitle: "après crédit d'impôt",
    description: [
      "Pour le grand ménage d’un logement vide d’affaires personnelles",
      "Nettoyage des vitres inclus",
      "Fourniture des produits ménagers en option",
    ],
  },
  // baki services
];

export default function StepTwo() {
  const [activeCard, setActiveCard] = useState(services[0].id); // first card active by default

  const toggleCard = (id: number) => {
    setActiveCard(id); // clicked card becomes active
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-black text-gray-900 mb-4">
        Choisissez votre ménage ✨
      </h2>
      {services.map((service) => {
        const isActive = activeCard === service.id;
        return (
          <div
            key={service.id}
            className={`relative rounded-xl bg-white p-4 shadow-sm transition cursor-pointer
              ${isActive ? "border-3 border-red-400" : "shadow-[0_4px_20px_0_rgba(0,0,0,0.06)]"}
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
