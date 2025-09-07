import { ColorCardData } from "@/assets/data";
import Link from "next/link";

const ColorCard = () => {
  return (
    <div className="flex flex-col items-center max-w-[1161px] mx-auto px-[0.5rem] py-4 pt-3">
      {/* Main Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4 mt-12">
        {ColorCardData.map((item, index) => (
          <Link
            href={item.link}
            key={index}
            className="group w-full h-40 md:h-61 lg:w-90 lg:h-61 flex flex-col items-start justify-between rounded-2xl text-white bg-no-repeat bg-cover object-cover bg-center"
            style={{ backgroundImage: `url(${item.image})` }}
          >
            <div className="flex flex-col gap-1 p-6"> {/* Reduced gap, added padding */}
              <h1 className="text-4xl text-gray-800 font-extrabold leading-tight">{item.title}</h1> {/* Increased size, changed color, added font-extrabold, adjusted line height */}
              <p className="text-gray-700 text-lg">{item.subTitle}</p> {/* Changed color, adjusted size */}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ColorCard;