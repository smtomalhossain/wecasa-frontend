import { ServicesData } from "@/assets/data";
import Image from "next/image";
import Link from "next/link";

const ServiceCard = () => {
    return (
        <div className=" flex flex-col px-3 md:px-16 lg:px-32 xl:px-48 pt-10">
            {/* Section Title */}
            <h2 className="text-4xl font-black mb-3 text-left text-gray-800">
        Les services Wecasa dans nos top villes
      </h2>

            {/* Horizontal scrollable container */}
            <div className="flex overflow-x-auto gap-5 py-5 snap-x snap-mandatory scroll-smooth [-webkit-overflow-scrolling:touch] [scrollbar-width:none]">

                {/* Card */}
                {ServicesData.map((item, index) => (
                    <Link key={index} href={item.link} className="min-w-[300px] max-w-300px] bg-white rounded-2xl shadow-md overflow-hidden snap-start flex-shrink-0 transition-transform duration-300 ease-in-out hover:-translate-y-1">
                        {/* Image */}
                        <div className="relative w-300px h-[200px] lg:w-[360px] lg:h-[250px]">
                            <Image
                                fill
                                src={item.image}
                                alt={item.title}
                                className="object-cover"
                            />
                        </div>

                        {/* Caption */}
                        <div className="p-4">
                            <h2 className="text-lg font-semibold text-gray-900">
                                {item.title}
                            </h2>
                        </div>
                    </Link>
                ))}


            </div>
        </div>
    );
};

export default ServiceCard;
