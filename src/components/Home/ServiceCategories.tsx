"use client";

import { ColorCardData } from "@/assets/data";
import Link from "next/link";
import PageLayout from "@/components/layout/PageLayout";

const ColorCard = () => {
  return (
    <PageLayout variant="default">
      <div className="flex flex-col mt-6">
        {/* Main Cards */}
        <div className="flex flex-col md:grid md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4">
          {ColorCardData.map((item, index) => (
            <Link
              href={item.link}
              key={index}
              className="service-card group w-full h-40 md:h-61 lg:h-61 flex flex-col items-start justify-between rounded-2xl text-white bg-no-repeat bg-cover object-cover bg-center"
              style={{ 
                '--mobile-bg': `url(${item.mobileImage || item.image})`,
                '--desktop-bg': `url(${item.image})`
              } as React.CSSProperties & { '--mobile-bg': string; '--desktop-bg': string }}
            >
              <div className="flex flex-col gap-1 p-6"> {/* Reduced gap, added padding */}
                <h1 className="text-4xl text-gray-800 font-extrabold leading-tight">{item.title}</h1> {/* Increased size, changed color, added font-extrabold, adjusted line height */}
                <p className="text-gray-700 text-lg">{item.subTitle}</p> {/* Changed color, adjusted size */}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </PageLayout>
  );
};

export default ColorCard;