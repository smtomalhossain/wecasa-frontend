import React from 'react';

const VideoSection = () => {
  return (
    <div className="bg-[#f3eadc] py-16 px-6 md:px-12 lg:px-24 mt-10">
      <div className="flex flex-col lg:flex-row items-center justify-center gap-12">
        {/* Video Player Section */}
        <div className="relative w-full lg:w-1/2 rounded-2xl overflow-hidden shadow-2xl">
          <div className="aspect-w-16 aspect-h-9" style={{paddingBottom: '56.25%'}}>
            <iframe
              className="absolute top-0 left-0 w-full h-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ" // Placeholder video URL
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
          {/* Custom video overlay with "Cercle" text */}
          <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 text-white text-5xl font-black opacity-90">
            Cercle
          </div>
        </div>

        {/* Text Content Section */}
        <div className="w-full lg:w-1/2 text-left lg:text-left p-4">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 dark:text-white mb-6">
            We are Wecasa
          </h2>
          <div className="space-y-4 text-lg text-gray-700 dark:text-gray-300">
            <p>
              <strong className="font-semibold">Permettre</strong> à chacun de retrouver du temps pour soi.
            </p>
            <p>
              <strong className="font-semibold">Révéler</strong> le talent des professionnels du domicile.
            </p>
            <p>
              <strong className="font-semibold">Construire</strong> un modèle de plateforme responsable.
            </p>
          </div>
          <p className="mt-8 text-lg text-gray-700 dark:text-gray-300">
            Voilà ce qui nous anime au quotidien !
          </p>
          <button className="mt-8 px-8 py-3 bg-white text-gray-900 font-bold rounded-full shadow-lg hover:shadow-xl transition-shadow duration-300">
            En savoir plus
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoSection;
