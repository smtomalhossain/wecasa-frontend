"use client";

import { useState, useEffect } from "react";
import { FaCheck, FaStar } from "react-icons/fa";
import Image from "next/image";

const HeroSection = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const mobileBgUrl = "https://www.wecasa.fr/packs/media/images/components/base/container/gradient-hero-banner-mobile-a6f076440e786e4d47868ae072b97397.jpg";
  const desktopBgUrl = "https://www.wecasa.fr/packs/media/images/components/base/container/gradient-hero-banner-desktop-46a4113be3830e4001a0b292b1bf7f74.jpg";

  return (
    <section
      className={`relative flex w-full min-h-[40.667rem] md:min-h-[24rem] bg-no-repeat bg-center bg-cover`}
      style={{
        backgroundImage: `url('${isMobile ? mobileBgUrl : desktopBgUrl}')`,
      }}
    >
      <div className="max-w-[1161px] mx-auto px-[0.5rem] py-4 flex flex-col md:flex-row items-center justify-center md:justify-start w-full ">

        {/* Left Content */}
        <div className="flex flex-col  md:items-start text-left md:mb-12 lg:mb-24 lg:w-1/2">
          <h1 className="text-3xl font-black leading-tight text-black mb-1">
            Ménage à domicile
          </h1>
          <div className="flex items-center mb-6">
            <span className="text-black flex">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </span>
            <span className="text-black ml-2 text-sm font-medium">4.9/5 • 465656 avis vérifiés</span>
          </div>
          <ul className="text-lg text-black mb-8 text-left">
            <li className="flex items-center gap-3">
              <FaCheck />
              Dès 26,90€/h, soit 13,45€/h avec l&apos;avance immédiate de crédit d&apos;impôt
            </li>
            <li className="flex items-center gap-3">
              <FaCheck />
              Hommes et femmes de ménage experts et sélectionnés
            </li>
            <li className="flex items-center gap-3">
              <FaCheck />
              Simple, accessible, respectueux des personnes
            </li>
            
          </ul>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 w-full sm:w-auto">
            <button className="flex-1 sm:flex-none inline-flex items-center cursor-pointer justify-center px-6 py-3 rounded-full font-semibold transition duration-300 ease-in-out text-white bg-gray-800 hover:bg-gray-700">
              Réserver mon ménage
            </button>
            <button className="flex-1 sm:flex-none inline-flex items-center cursor-pointer justify-center px-6 py-3 rounded-full font-semibold transition duration-300 ease-in-out text-gray-800 bg-white hover:bg-gray-200">
              Devenir aide ménagère Wecasa
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="lg:w-1/2  justify-center md:justify-end mt-10 md:mt-0 flex">
          <div className="rounded-lg overflow-hidden shadow-2xl">
            <Image
              src="/home-cleaning.webp"
              alt="Ménage à domicile"
              width={500}
              height={400}
              className="w-full h-auto object-cover"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;