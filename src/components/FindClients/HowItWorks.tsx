import Image from "next/image";

const HowItWorks = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:py-16 py-8">
      <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-center text-gray-900 lg:mb-10 mb-6">
        Comment ça marche ?
      </h2>

      {/* Cards wrapper */}
      <div className="flex overflow-x-auto gap-3 pb-4  md:gap-3 lg:grid lg:grid-cols-3 lg:gap-3 lg:overflow-visible">
        {/* Card 1 */}
        <div className="bg-[#F7EDDB] h-[360px] w-[275] lg:w-full  flex-shrink-0 rounded-xl p-4 relative overflow-hidden">
          <h3 className="text-[38px] font-black">1</h3>
          <h4 className="text-[20px] font-extrabold">Inscrivez-vous</h4>
          <p className="text-[15px] text-gray-700">
            C&apos;est gratuit, seulement 2 minutes suffisent.
          </p>
          <Image
            height={300}
            width={300}
            src="/images/find-clients/stop-watch.webp"
            alt="Une main qui tient un chronomètre."
            className="absolute right-[-10px] bottom-[-30px] w-auto h-[150px] lg:h-[230px] object-contain"
          />
        </div>

        {/* Card 2 */}
        <div className="bg-[#F7EDDB] h-[360px] w-[275] lg:w-full flex-shrink-0 rounded-xl p-4 relative overflow-hidden">
          <h3 className="text-[38px] font-black">2</h3>
          <h4 className="text-[20px] font-extrabold">Inscrivez-vous</h4>
          <p className="text-sm text-gray-700">
            Vous nen avez pas ? On est là pour vous aider.
          </p>
          <Image
            height={900}
            width={900}
            src="/images/find-clients/glove-hand-shake.webp"
            alt="Une main qui tient un chronomètre."
            className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-full h-[150px] lg:h-[230px] object-contain"
          />
        </div>

        {/* Card 3 */}
        <div className="bg-[#F7EDDB] h-[360px] w-[275] lg:w-full flex-shrink-0 rounded-xl p-4 relative overflow-hidden">
          <h3 className="text-[38px] font-black">3</h3>
          <h4 className="text-[20px] font-black mt-1">Inscrivez-vous</h4>
          <p className="text-[15px] text-gray-700">
            Horaires, services, zone de déplacement : vous choisissez.
          </p>
          <Image
            height={300}
            width={300}
            src="/images/find-clients/simulator-schedule-fr.webp"
            alt="Une main qui tient un chronomètre."
            className="absolute bottom-[-20px] left-1/2 -translate-x-1/2 w-[250px] h-[150px] lg:h-[230px] object-contain"
          />
        </div>

        {/* Card 4 */}
        <div className="bg-[#F7EDDB] h-[360px] w-[275] lg:w-full flex-shrink-0 rounded-xl p-4 relative overflow-hidden">
          <h3 className="text-[38px] font-black">4</h3>
          <h4 className="text-[20px] font-extrabold">Inscrivez-vous</h4>
          <p className="text-sm text-gray-700">
            100% libre daccepter ou de refuser chaque proposition.
          </p>
          <Image
            height={300}
            width={300}
            src="/images/find-clients/simulator-offer-fr-cleaning.webp"
            alt="Une main qui tient un chronomètre."
            className="absolute bottom-[-20px] left-1/2 -translate-x-1/2 w-[250px] h-[150px] lg:h-[230px] object-contain"
          />
        </div>

        {/* Card 5 */}
        <div className="bg-[#F7EDDB] h-[360px] w-[275] lg:w-full flex-shrink-0 rounded-xl p-4 relative overflow-hidden">
          <h3 className="text-[38px] font-black">5</h3>
          <h4 className="text-[20px] font-extrabold">Inscrivez-vous</h4>
          <p className="text-sm text-gray-700">
            Sur votre compte, chaque semaine ou chaque mois.
          </p>
          <Image
            height={300}
            width={300}
            src="/images/find-clients/simulator-payment-fr.webp"
            alt="Une main qui tient un chronomètre."
            className="absolute bottom-[-20px] left-1/2 -translate-x-1/2 w-[250px] h-[150px] lg:h-[230px] object-contain"
          />
        </div>
      </div>

      {/* CTA Button */}
      <div className="flex justify-center mt-12 ">
        <a
          href="#"
          className="hidden lg:inline-flex  cursor-pointer justify-center items-center rounded-full bg-gradient-to-r from-[#ea6743] to-[#fe80b6] text-white text-lg py-2.5 px-6 font-bold hover:from-[#fe80b6] hover:to-[#ea6743] transition-colors duration-300 transform"
        >
          Devenir aide ménagère Wecasa
        </a>
      </div>
    </div>
  );
};

export default HowItWorks;
