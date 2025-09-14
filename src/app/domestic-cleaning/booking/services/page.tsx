"use client";

import React, { useState } from 'react';
// import { useRouter } from 'next/navigation';
import { useBookingStore } from '@/stores/bookingStore';
import Image from 'next/image';

const services = [
  {
    id: "regular-classic",
    name: "Regular classic cleaning",
    price: 26.90,
    originalPrice: 29.90,
    description: "Regular cleaning service",
    popular: true,
    features: [
     "Sans engagement, arrêtez ou mettez en pause à tout moment sans frais",
     "Le même professionnel à chaque fois, que vous validez après la 1ère session",
      "Nettoyage des vitres inclus",
      "Repassage en option"
    ],
    image: "/images/booking/household-services/choose-1.webp"
  },
  {
    id: "classic-one-off",
    name: "Classic one-off cleaning",
    price: 29.90,
    description: "One-time cleaning service",
    image: "/images/booking/household-services/choose-2.webp",
    features: [
      "For a single session",
      "Window cleaning included",
      "Ironing optional"
    ]
  },
  {
    id: "big-cleaning",
    name: "Big cleaning",
    price: 32.90,
    description: "Deep cleaning service",
    image: "/images/booking/household-services/choose-3.webp",
    features: [
      "Pour un nettoyage de printemps",
      "Nettoyage des vitres inclus",
      "Fourniture des produits ménagers en option"
    ]
  },
  {
    id: "housekeeping-inventory",
    name: "Housekeeping inventory",
    price: 32.90,
    description: "Comprehensive housekeeping service",
    image: "/images/booking/household-services/choose-4.webp",
    features: [
      "Pour le grand ménage d’un logement vide d’affaires personnelles",
      "Nettoyage des vitres inclus",
      "Fourniture des produits ménagers en option"
    ]
  }
];

export default function BookingServicesStep() {
  const { setService, service } = useBookingStore();
  const [selectedService, setSelectedService] = useState<string | null>(service?.id || null);
  // const router = useRouter();

  const handleServiceSelect = (serviceId: string) => {
    setSelectedService(serviceId);
    const selectedServiceData = services.find(s => s.id === serviceId);
    if (selectedServiceData) {
      // Update store immediately for real-time cart updates
      setService(selectedServiceData);
    }
  };

  // const handleNext = () => {
  //   const service = services.find(s => s.id === selectedService);
  //   if (service) {
  //     // Only go to scheduling if "Regular classic cleaning" is selected
  //     if (service.id === "regular-classic") {
  //       router.push('/domestic-cleaning/booking/scheduling');
  //     } else {
  //       // Skip scheduling for other services, go directly to duration
  //       router.push('/domestic-cleaning/booking/duration');
  //     }
  //   }
  // };

  return (
    <>
      {/* Main Content */}
      <div className="bg-white w-full lg:pb-20 pb-12">
        {/* Header */}
        <div className="lg:mb-8 mb-4">
          <h1 className="lg:text-3xl text-2xl font-bold text-gray-900 mb-2 flex items-center">
            Choose your household
            <span className="text-yellow-500 ml-2">✨</span>
          </h1>
        </div>

        {/* Service Cards */}
        <div className="lg:space-y-4 space-y-3">
          {services.map((service) => (
            <div
              key={service.id}
              className={`relative border-2 rounded-xl lg:p-6 p-4 cursor-pointer transition-all ${
                selectedService === service.id
                  ? 'border-orange-500 bg-orange-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => handleServiceSelect(service.id)}
            >
              {service.popular && (
                <div className="absolute top-3 right-3 bg-yellow-400 text-yellow-900 text-xs font-medium px-2 py-1 rounded-full">
                  Popular
                </div>
              )}
              
              <div className="flex items-start lg:space-x-4 space-x-3">
                <div className="w-16 lg:w-20 h-16 lg:h-20 flex-shrink-0">
                  <Image
                    src={service.image}
                    alt={service.name}
                    width={80}
                    height={80}
                    className="w-full h-full object-contain rounded-md"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 mb-1">{service.name}</h3>
                  
                  <div className="mb-2">
                    {service.originalPrice && (
                      <span className="lg:text-sm text-xs text-gray-500 line-through mr-2">
                        {service.originalPrice.toFixed(2)} €/h
                      </span>
                    )}
                    <span className="lg:text-lg text-base font-bold text-gray-900">
                      {service.price.toFixed(2)} €/h
                    </span>
                    <div className="text-sm text-orange-500 font-medium">
                      €{(service.price / 2).toFixed(2)}/h after tax credit
                    </div>
                  </div>

                  {service.features && (
                    <div className="mt-2">
                      {selectedService === service.id && (
                        // Expanded features for selected service
                        <ul className="space-y-1 text-sm text-gray-600">
                          {service.features.map((feature, index) => (
                            <li key={index} className="flex items-start">
                              <span className="text-gray-400 mr-2">•</span>
                              {feature}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </>
  );
}
