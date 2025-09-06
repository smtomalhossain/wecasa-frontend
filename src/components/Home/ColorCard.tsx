import { ColorCardData } from "@/assets/data";
import Link from "next/link";

const ColorCard = () => {
  return (
    <div className="flex flex-col items-center px-3 md:px-5 lg:px-24 xl:px-32 pt-3">

      {/* Main Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6 mt-12">
        {ColorCardData.map((item, index) => (
          <Link href={item.link}
            key={index}
            className="group w-80  h-40 lg:w-89 lg:h-61 flex flex-col items-start justify-between gap-1 pt-12 md:pt-18 px-4 rounded-2xl text-white bg-no-repeat bg-cover bg-center "
            style={{ backgroundImage: `url(${item.image})` }}
          >

            <div>
              <h1 className="text-2xl text-black font-black  ">{item.title}</h1 >
              <p className="text-black">{item.subTitle}</p>

            </div>

          </Link>
        ))}
      </div>
    </div>
  );
}

export default ColorCard;
