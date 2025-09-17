"use client";

import Link from "next/link";
import PageLayout from "@/components/layout/PageLayout";

const HomeHeroSection = () => {
  return (
    <section className="w-full min-h-[28.667rem]
    bg-[url('https://www.wecasa.fr/packs/media/images/home/cover-mobile@2x-145ee3792cde182fd70d28f2fce87669.jpg')] bg-no-repeat bg-bottom bg-[length:contain] bg-[#f7eddb]
    md:bg-[url('https://www.wecasa.fr/packs/media/images/home/cover-desktop-44a5732ac36c0f308e1ef1132ae2da3c.jpg')] md:bg-cover md:bg-center">
      <PageLayout variant="default">
        <div className="h-full flex items-center">
          <div className="flex flex-col items-center text-center md:items-start md:text-left w-full">

            <h1 className="mt-18 max-w-[37.333rem] text-gray-900/85 font-black text-[1.867rem] md:text-[3.867rem] leading-[104%]">
              Ménage ponctuel ou régulier
            </h1>

            <div className="mt-3 md:mt-5 text-center md:text-left">

              <Link href="/domestic-cleaning/booking" className="inline-flex  flex-row justify-center items-center text-center no-underline px-[1.067rem] py-[0.567rem] md:px-[1.333rem] md:py-[0.733rem] rounded-[33.333rem] font-medium cursor-pointer transition-all duration-300 ease-out text-white border-none bg-gradient-to-r from-orange-400 via-red-500 to-pink-500">
                Réserver mon ménage
              </Link>
            </div>
          </div>
        </div>
      </PageLayout>
    </section>
  );
};

export default HomeHeroSection;
