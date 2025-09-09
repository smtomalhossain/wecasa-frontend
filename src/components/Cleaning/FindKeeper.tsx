import React from 'react'
import PageLayout from '../layout/PageLayout'
import { popularCities, regions } from '@/assets/data/home-cleaning/findKeeperData'



const Chip: React.FC<{ label: string }> = ({ label }) => (
  <button
    className="px-4 py-2 cursor-pointer rounded-full border border-black font-medium text-black hover:border-gray-900 hover:bg-gray-100 transition whitespace-nowrap"
  >
    {label}
  </button>
)

const FindKeeper: React.FC = () => {
  return (
    <section>
      <PageLayout variant="default">
        <h2 className="text-2xl font-black text-gray-900 mb-3 text-left">
          Trouvez un homme ou une femme de ménage partout en France
        </h2>
        <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-2">
          <div>
            <p className="text-gray-700 mb-6 text-left">
              Ces pros sont disponibles dans toute la France et en particulier dans
              toutes les grandes villes suivantes :
            </p>

            <div className="flex flex-wrap gap-2">
              {popularCities.map((city) => (
                <Chip key={city} label={city} />
              ))}
            </div>

            <div className="mt-28 hidden lg:block">
              <button className="inline-flex  flex-row justify-center items-center text-center fno-underline px-[1.067rem] py-[0.567rem] md:px-[1.333rem] md:py-[0.733rem] rounded-[33.333rem] font-medium cursor-pointer transition-all duration-300 ease-out text-white border-none bg-gradient-to-r from-orange-400 via-red-500 to-pink-500">
                Donner mon adresse
              </button>
            </div>
          </div>

          <div>
            <p className="text-gray-700 mb-8 text-left">
              Nous sommes également présents dans ces régions :
            </p>

            <div className="flex flex-wrap gap-2">
              {regions.map((r) => (
                <Chip key={r} label={r} />
              ))}
            </div>

            <div className="mt-5 lg:hidden">
              <button className="inline-flex  flex-row justify-center items-center text-center no-underline px-[1.067rem] py-[0.567rem] md:px-[1.333rem] md:py-[0.733rem] rounded-[33.333rem] font-medium cursor-pointer transition-all duration-300 ease-out text-white border-none bg-gradient-to-r from-orange-400 via-red-500 to-pink-500">
                Donner mon adresse
              </button>
            </div>


          </div>
        </div>
      </PageLayout>
    </section>
  )
}

export default FindKeeper


