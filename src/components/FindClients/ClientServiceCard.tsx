"use client";

import Image from 'next/image';
import React from 'react';

const ClientServiceCards = () => {
  return (
    <section className="lg:py-16 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight lg:mb-12 mb-8">
          Wecasa au service des pros
        </h2>

        {/* Cards container */}
        <div className="flex flex-col lg:flex-row items-center justify-center lg:space-x-12 space-y-8 lg:space-y-0">
          {/* Card 1 */}
          <div className="flex flex-col items-center max-w-sm">
            <div className="w-24 h-24 mb-6 flex items-center justify-center">
              <Image src="/images/find-clients/bulb@3x.webp" alt="bulb" width={230} height={230} />
            </div>
            <h3 className="text-[16px] font-bold text-black mb-2">Qui sommes-nous ?</h3>
            <p className="text-[15px] text-gray-900 leading-5">
              <strong className='text-black'>Créée en 2016,</strong> Wecasa est la 1ère plateforme responsable de services à domicile : <strong className="text-black">+ de 10.000 pros indépendants</strong> mettent à disposition leurs savoir-faire sur Wecasa.
            </p>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col items-center max-w-sm">
            <div className="w-24 h-24 mb-6 flex items-center justify-center">
              <Image src="/images/find-clients/magic_wand.webp" alt="bulb" width={230} height={230} />
            </div>
            <h3 className="text-[16px] font-bold text-black mb-2">Notre mission</h3>
            <p className="text-[15px] text-gray-900 leading-5">
              Vous offrir la liberté de réinventer vos conditions de travail, en allégeant votre charge administrative. <strong className="text-black">Concentrez-vous sur l&apos;essentiel : votre métier.</strong>
            </p>
          </div>

          {/* Card 3 */}
          <div className="flex flex-col items-center max-w-sm">
            <div className="w-24 h-24 mb-6 flex items-center justify-center">
              <Image src="/images/find-clients/heart.webp" alt="bulb" width={230} height={230} />

            </div>
            <h3 className="text-[16px] font-bold text-black mb-2">Notre engagement</h3>
            <p className="text-[15px] text-gray-900 leading-5">
              Nous sommes des <strong className="text-black">défenseurs,</strong> nous sommes des <strong className="text-black">médiateurs,</strong> nous sommes <span className="font-bold">à vos côtés.</span> <a href="#" className="underline text-gray-700 font-medium">Découvrir nos engagements</a>
            </p>
          </div>
        </div>

        {/* Call-to-action button */}
        <div className="mt-12">
          <a
            href="#"
            className="hidden lg:inline-flex cursor-pointer justify-center items-center rounded-full bg-gradient-to-r from-[#ea6743] to-[#fe80b6] text-white text-lg py-2.5 px-8 font-bold hover:from-[#fe80b6] hover:to-[#ea6743] transition-colors duration-300 transform"
          >
            Devenir aide ménagère Wecasa
          </a>
        </div>
      </div>
    </section>
  );
};

export default ClientServiceCards;
