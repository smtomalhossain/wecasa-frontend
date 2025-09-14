"use client";

import React, { useState } from 'react';
import PageLayout from "@/components/layout/PageLayout";
import Image from 'next/image';

const VideoSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayClick = () => {
    setIsPlaying(true);
  };

  return (
    <div className="bg-[#f3eadc]">
      <PageLayout variant="default">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-12">
        {/* Video Player Section */}
        <div className="relative w-full lg:w-1/2">
          <div className="bg-black overflow-hidden shadow-sm py-12">
            <div className="aspect-w-16 aspect-h-9 relative" style={{paddingBottom: '56.25%'}}>
              {/* YouTube Thumbnail - Hidden when playing */}
              {!isPlaying && (
                <Image
                  width={1000}
                  height={1000}
                  src="/images/video-section/sddefault.jpg"
                  alt="YouTube Video Thumbnail"
                  className="absolute top-0 left-0 w-full h-full object-cover"
                />
              )}
              
              {/* Play Button Overlay - Hidden when playing */}
              {!isPlaying && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div 
                    onClick={handlePlayClick}
                    className="w-24 h-16 bg-gray-800/80 rounded-xl flex items-center justify-center cursor-pointer hover:bg-red-600 transition-colors shadow-lg"
                  >
                    <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z"/>
                    </svg>
                  </div>
                </div>
              )}
              
              {/* YouTube iframe - Shown when playing */}
              {isPlaying && (
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src="https://www.youtube.com/embed/LTwyDJRmyJY"
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              )}
            </div>
          </div>
        </div>

        {/* Text Content Section */}
        <div className="w-full lg:w-1/2 text-left lg:text-left p-4 py-15">
          <h2 className="text-4xl md:text-4xl font-black text-gray-800 dark:text-white mb-6">
            We are Wecasa
          </h2>
          <div className="space-y-1 text-lg text-gray-700 dark:text-gray-300">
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
          <button className="mt-8 px-8 py-2 cursor-pointer bg-transparent border border-gray-900 text-gray-900 font-bold rounded-full hover:shadow-sm hover:bg-gray-100/60 transition-shadow duration-300">
            En savoir plus
          </button>
        </div>
        </div>
      </PageLayout>
    </div>
  );
};

export default VideoSection;
