"use client"

import { cleaningReviewData } from '@/assets/data/home-cleaning/cleaningReviewData'
import React from 'react'
import { FaStar } from 'react-icons/fa'
import PageLayout from '../layout/PageLayout'


const Review = () => {
  return (
    <section className="text-gray-700">
      <PageLayout variant="default">
        <div className="grid grid-cols-1 lg:grid-cols-3 ">
          <div className="space-y-3">
            <h2 className="text-3xl font-black text-gray-900">Les avis ménage</h2>
            <div className="flex items-end gap-6">
              <span className="text-yellow-400 font-black text-5xl leading-none">4,9/5</span>
              
              <p className="text-sm font-semibold text-gray-900">
                Déjà 465 920 avis <br /> collectés par <a href="#" className="underline font-semibold">eKomi</a>
              </p>

            </div>

          </div>

          <div className="lg:col-span-2">
            <div className="flex flex-col divide-y divide-gray-100 ]">
              {cleaningReviewData.map((r, idx) => (
                <div key={idx} className="py-4 md:p-8">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <div className="flex gap-1 text-yellow-400">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <FaStar key={i} className="w-5 h-5" />
                      ))}
                    </div>
                    <span className="font-semibold text-gray-800 ">5/5</span>
                    <span>•</span>
                    <span>{r.meta}</span>
                  </div>
                  <h3 className="mt-3 font-semibold text-gray-900 text-sm">{r.title}</h3>
                  <p className="mt-3 text-gray-800 leading-relaxed">{r.text}</p>
                  <p className="mt-3 text-sm text-gray-500">{r.author}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-center">
              <button className="px-5 py-2 rounded-full cursor-pointer border border-gray-900 text-gray-700 hover:bg-gray-50 transition">
                Voir plus d’avis
              </button>
            </div>
          </div>
        </div>
      </PageLayout>
    </section>
  )
}

export default Review