import React from "react";
import PageLayout from "../layout/PageLayout";
import { AboutCardsData } from "@/assets/data/home-cleaning/aboutData";

const About = () => {
    return (
    <PageLayout variant="default">
      <div className="text-left">
                <h1 className="text-2xl font-black text-gray-900 mb-5">
                    Tout savoir sur les services ménage Wecasa
                </h1>
            </div>

      {/* Pure CSS Masonry Grid */}
      <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
        {AboutCardsData.map((card) => (
          <div key={card.id} className="break-inside-avoid border border-gray-200 p-5 rounded-xl mb-6">
            <h2 className="text-[15px] font-bold text-gray-900 mb-3">
              {card.title}
            </h2>
            {card.content}
          </div>
        ))}
      </div>

            {/* Call to Action Button */}
            <div className="flex justify-center mt-8">
        <button className="inline-flex flex-row justify-center items-center text-center no-underline px-[1.067rem] py-[0.567rem] md:px-[1.333rem] md:py-[0.733rem] rounded-[33.333rem] font-medium cursor-pointer transition-all duration-300 ease-out text-white border-none bg-gradient-to-r from-orange-400 via-red-500 to-pink-500">
                    Réserver mon ménage
                </button>
            </div>
        </PageLayout>
    );
};

export default About;
