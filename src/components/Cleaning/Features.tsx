import { featuresData } from "@/assets/data/home-cleaning/featuresData"
import Image from "next/image"
import PageLayout from "../layout/PageLayout"

const Features = () => {
  return (
      <PageLayout variant="default">
        {/* Heading */}
        <h2 className="text-2xl text-left font-black text-gray-900 mb-4">
          Vous allez nous aimer
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuresData.map((item, index) => (
            <div key={index} className='relative rounded-lg bg-[#f7eddb] md:p-4 p-5 text-left'>
              <div className="w-[calc(100%-90px)] leading-relaxed">
                <h3 className="font-bold text-lg text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 ">{item.desc}</p>
              </div>

              <div className="absolute top-11 right-4">
                <Image
                  src={item.img}
                  alt={item.title}
                  width={80}
                  height={80}
                  className="drop-shadow-md"
                />
              </div>
            </div>
          ))}
        </div>
      </PageLayout>
  )
}

export default Features