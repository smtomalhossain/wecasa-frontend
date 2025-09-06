"use client";

import Link from "next/link";

const HeroSection = () => {
  return (
    <section className=" flex w-full min-h-[28.667rem]
    bg-[url('https://www.wecasa.fr/packs/media/images/home/cover-mobile@2x-145ee3792cde182fd70d28f2fce87669.jpg')] bg-no-repeat bg-bottom bg-[length:contain] bg-[#f7eddb]
    md:bg-[url('https://www.wecasa.fr/packs/media/images/home/cover-desktop-44a5732ac36c0f308e1ef1132ae2da3c.jpg')] md:bg-cover md:bg-center">
      {/* Content goes here */}
      <div className="flex flex-col items-center text-center  md:items-start md:self-end md:text-left md:mb-50 w-full max-w-[76rem] mx-auto">

        <h1 className="mt-18 max-w-[37.333rem] font-primary font-black text-[1.867rem] md:text-[3.867rem] leading-[104%]">
          Ménage ponctuel ou régulier
        </h1>

        <div className="mt-3 md:mt-5 text-center md:text-left">

          <Link href="/" className="inline-flex  flex-row justify-center items-center text-center no-underline px-[1.067rem] py-[0.567rem] md:px-[1.333rem] md:py-[0.733rem] rounded-[33.333rem] font-medium cursor-pointer transition-all duration-300 ease-out text-white border-none bg-gradient-to-r from-orange-400 via-red-500 to-pink-500">
            Réserver mon ménage
          </Link>
        </div>
      </div>
    </section>


  );
};

export default HeroSection;
