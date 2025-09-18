"use client"

import Image from 'next/image';
import { useState } from 'react';
import Link from 'next/link';
import { BsQuestionSquareFill } from 'react-icons/bs';
import YourIncome from './YourIncome';

const FindClientsHero = () => {
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(21);
  const [showModal, setShowModal] = useState(false);

  const averageHourly = 19.5; // € / h
  const monthlyEstimate = Math.round(averageHourly * hoursPerWeek * 4.2); // rough month calc

  return (
    <section className="relative">
      <div
        className="absolute inset-0 -z-10 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://www.wecasa.fr/_next/static/media/gradient-bg.f648e3d4.png)'
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 lg:pb-18 ">
        <div className="mb-10">
          <div className="flex items-center justify-between ">
            <Link href="/" className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="110" height="23" viewBox="0 0 130 24" fill="none" className="h-auto overflow-visible"><path d="M101.24 9.57H99c-1.1 0-1.67-.53-1.67-1.14 0-.75.57-1.41 1.67-1.41.73 0 1.35.44 1.58 1.08.07.17.25.28.44.28h6.5c.27 0 .48-.22.46-.48-.4-4.42-4.26-7.9-8.98-7.9-4.88 0-8.89 3.76-9 8.43.05 3.23 2.66 6 6.76 6H99c1.1 0 1.67.53 1.67 1.14 0 .75-.57 1.41-1.67 1.41-.73 0-1.35-.44-1.58-1.08a.47.47 0 0 0-.44-.28h-6.5a.45.45 0 0 0-.46.48c.4 4.42 4.26 7.9 8.98 7.9 4.88 0 8.89-3.76 9-8.43-.05-3.2-2.66-6-6.76-6ZM53.57 0H41.1A3.17 3.17 0 0 0 38 3.22v17.56c0 1.79 1.4 3.22 3.11 3.22h12.46c.24 0 .43-.2.43-.45v-6.27c0-.24-.2-.44-.43-.44H44.9a.44.44 0 0 1-.44-.45v-1.57c0-.25.2-.45.44-.45h7.05c.23 0 .43-.2.43-.44v-3.88c0-.24-.2-.45-.43-.45H44.9a.44.44 0 0 1-.44-.44V7.59c0-.25.2-.45.44-.45h8.67c.24 0 .43-.2.43-.45V.43c0-.23-.2-.43-.43-.43ZM69.59 0H66.1C59.97 0 55 5.37 55 12s4.97 12 11.1 12h3.49c.22 0 .41-.2.41-.45v-6.27c0-.24-.19-.44-.41-.44h-3.46a4.72 4.72 0 0 1-4.6-4.68c-.09-2.76 1.94-5.04 4.5-5.04h3.56c.22 0 .41-.2.41-.45V.4a.4.4 0 0 0-.41-.4ZM36.54.02h-6.07a.45.45 0 0 0-.44.4l-1.3 16.1a.41.41 0 0 1-.42.37.43.43 0 0 1-.42-.37L26.86 3.2A3.54 3.54 0 0 0 23.36 0h-5.7c-1.8 0-3.32 1.4-3.5 3.21l-1.03 13.3a.41.41 0 0 1-.42.38.43.43 0 0 1-.41-.37L11 .42a.45.45 0 0 0-.44-.4H4.44A.44.44 0 0 0 4 .51l1.63 17.1a7 7 0 0 0 7 6.39 7 7 0 0 0 7-6.4l.72-10.56c.02-.2.28-.2.3 0l.73 10.56a7.02 7.02 0 0 0 14 0L37 .5c0-.26-.22-.48-.46-.48ZM80.3 0C75.64.11 72 4.12 72 8.9v14.67c0 .24.2.44.43.44h6.05c.24 0 .43-.2.43-.44V16.3c0-.24.2-.44.43-.44h2.32c.23 0 .43.2.43.44v7.25c0 .24.2.44.43.44h6.05c.24 0 .43-.2.43-.44V8.73c0-4.9-3.93-8.86-8.7-8.73Zm1.79 10.2c0 .24-.2.44-.43.44h-2.32a.44.44 0 0 1-.43-.44V8.78c0-.82.59-1.58 1.38-1.69a1.6 1.6 0 0 1 1.8 1.62v1.49ZM117.3 0c-4.65.11-8.3 4.12-8.3 8.89v14.67c0 .24.2.44.43.44h6.05c.24 0 .43-.2.43-.44V16.3c0-.24.2-.44.43-.44h2.32c.23 0 .43.2.43.44v7.25c0 .24.2.44.43.44h6.05c.24 0 .43-.2.43-.44V8.73c0-4.9-3.93-8.86-8.7-8.73Zm1.79 10.2c0 .24-.2.44-.43.44h-2.32a.44.44 0 0 1-.43-.44V8.78c0-.82.59-1.58 1.39-1.69a1.6 1.6 0 0 1 1.79 1.62v1.49Z" fill="#2f2f2f"></path></svg>
            </Link>
            <div className='inline-flex items-center lg:text-lg text-base font-bold gap-2 bg-[#f7bacf] text-gray-900 px-3 py-2 rounded-md shadow-sm'>
              <span className="">Noté 4,7</span>
              <span className='' aria-hidden>★★★★★</span>
            </div>

          </div>
        </div>
        <div className="flex flex-col lg:flex-row  justify-between py-4 lg:py-8">

          <div>

            <h1 className="text-4xl mb-5 align-left lg:text-5xl  font-extrabold tracking-tight text-gray-900">
              Trouvez des clients <br /> ménage  près de vous
            </h1>

            <div className="mt-10  grid-cols-2 gap-6 max-w-xl hidden lg:grid">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden ring-1 ring-black/10 bg-white/40">
                <Image src="/images/find-clients/find-client-1.jpg" alt="Cleaner 1" width={640} height={480} className="h-full w-full object-cover" />
              </div>
              <div className="aspect-[4/3] rounded-2xl overflow-hidden ring-1 ring-black/10 bg-white/40">
                <Image src="/images/find-clients/find-client-2.jpg" alt="Cleaner 2" width={640} height={480} className="h-full object-cover" />
              </div>
            </div>
          </div>

          {/* Right: Simulator card */}
          <div className="w-full lg:w-[375px]">
            <div className="rounded-2xl bg-gradient-to-t from-[#fbe2e9] to-[#f7c0ca] backdrop-blur p-5 sm:p-6">
              <div className="text-sm flex items-center justify-between font-semibold text-gray-900 mb-3">
                Vos disponibilités
                <span className="font-medium text-gray-900">
                  <span className="font-bold">{hoursPerWeek}h </span>
                  par semaine
                </span>
              </div>
              <input
                type="range"
                min={4}
                max={40}
                value={hoursPerWeek}
                onChange={(e) => setHoursPerWeek(parseInt(e.target.value))}
                className="w-full h-8 bg-pink-200 rounded-2xl appearance-none cursor-pointer slider"
                style={{
                  background: `linear-gradient(to right, #2f2f2f 0%, #2f2f2f ${(hoursPerWeek - 4) / (40 - 4) * 100}%, #dfb1c0 ${(hoursPerWeek - 4) / (40 - 4) * 50}%, #dfb1c0 100%)`,
                }}
              />

              <div className="relative mt-3 rounded-xl bg-gradient-to-r border border-black from-[#ea6743] to-[#fe80b6] text-white p-5">
              <div className="">
                  <p className='text-[13px] uppercase font-bold tracking-wide opacity-90 text-black'>Votre simulation</p>
                  <span className='absolute top-2 right-2 cursor-pointer ' onClick={() => setShowModal(true)}>
                  <BsQuestionSquareFill className='rounded-full opacity-50'/>

                  </span>
                </div>
                <div className="mt-4 flex items-center gap-6">
                  <div>
                    <div className="text-sm text-black font-medium">En moyenne</div>
                    <div className="text-2xl font-extrabold text-black">
                      {averageHourly.toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
                      <span className="text-black align-top ml-1">€/h</span>
                    </div>
                  </div>
                  <div className="">
                    <div className="text-sm text-black font-medium">soit jusqu’à</div>
                    <div className="text-2xl font-extrabold text-black">
                      {Math.round(monthlyEstimate).toLocaleString('fr-FR')}
                      <span className="text-base align-top ml-1 text-black">€/mois</span>
                    </div>
                  </div>
                </div>
              </div>

              <button className="mt-6 w-full inline-flex cursor-pointer justify-center items-center rounded-full bg-gray-800 text-white text-lg py-3 px-6 font-bold hover:bg-gray-900 transition">
                M’inscrire gratuitement
              </button>
            </div>
          </div>
          
        </div>

      </div>
      <YourIncome />

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-start p-4 ">
          <div className="relative w-full max-w-5xl h-60 mx-auto rounded-3xl overflow-hidden shadow-2xl bg-white"
               onClick={(e) => e.stopPropagation()}
               >
            {/* Close Button */}
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 p-2 border-1 cursor-pointer bg-white rounded-full text-gray-500 hover:text-gray-900 transition-colors duration-200 focus:outline-none"
            >
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>

            <div className="p-4 flex flex-col items-center text-left">
              {/* Title */}
              <h2 className="text-[20px] text-center font-bold text-gray-800 mb-4 w-full">
                Votre simulation
              </h2>

              {/* Info Message Box */}
              <div className="w-full bg-[#F7EDDB] rounded-xl p-2 mb-2 flex items-center space-x-3">
              <svg className="w-4 h-4"  viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="img" ><path d="M512 1024c282.624 0 512-229.376 512-512s-229.376-512-512-512c-282.624 0-512 229.376-512 512s229.376 512 512 512zM512 256c28.16 0 51.2 23.040 51.2 51.2v204.8c0 28.16-23.040 51.2-51.2 51.2s-51.2-23.040-51.2-51.2v-204.8c0-28.16 23.040-51.2 51.2-51.2zM460.8 665.6h102.4v102.4h-102.4v-102.4z" className="sc-be7368bf-1 hLMzQw"></path></svg>
                <p className="text-[13px]  text-black">La simulation mensuelle est un montant maximal et ne constitue en rien un engagement</p>
              </div>

              {/* Main Content */}
              <p className="text-[15px] text-gray-600 leading-relaxed mb-2 w-full">Le total mensuel de votre simulation est calculé en considérant que vos disponibilités seraient entièrement remplies de sessions Wecasa.</p>

              {/* Action Button */}
              <button
                onClick={() => setShowModal(false)}
                className="px-8 py-3 cursor-pointer rounded-full text-white font-bold transition-all duration-300 transform hover:scale-105 shadow-lg"
                style={{
                  background: 'linear-gradient(90deg, #FF6F4E 0%, #FF2E6A 100%)',
                }}
              >
                Fermer
              </button>
            </div>
          </div>

        </div>
      )}
      
    </section>
  );
}

export default FindClientsHero;
