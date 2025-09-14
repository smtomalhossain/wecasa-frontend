"use client"

import React, { useState } from 'react';
import { questionsData } from '@/assets/data/find-clients/questionsData';


interface Question {
  question: string;
  answer: string;
}

const YourQuestions = () => {
  const [expandedIndexes, setExpandedIndexes] = useState<number[]>([]);
  const [showAllQuestions, setShowAllQuestions] = useState<boolean>(false);

  const toggleQuestion = (index: number): void => {
    setExpandedIndexes(prevIndexes => {
      if (prevIndexes.includes(index)) {
        return prevIndexes.filter(i => i !== index);
      } else {
        return [...prevIndexes, index];
      }
    });
  };

  const allQuestions: Question[] = questionsData as Question[];
  const midpoint = Math.ceil(allQuestions.length / 2);
  const firstHalf = allQuestions.slice(0, midpoint);
  const secondHalf = allQuestions.slice(midpoint);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-18">
      <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-center text-gray-900 mb-12">
        Vos questions
      </h2>

      <div className="w-full grid grid-cols-1 md:hidden">
        {allQuestions.map((item: Question, index: number) => (
          (showAllQuestions || index < 3) && (
            <div key={index} className="flex flex-col">
              <button
                onClick={() => toggleQuestion(index)}
                className="flex justify-between items-center w-full py-5 text-left border-b border-gray-200 focus:outline-none transition-colors duration-200 cursor-pointer"
              >
                <span className="text-[15px] font-medium text-black">{item.question}</span>
                <svg
                  className={`w-5 h-5 transition-transform duration-300 ${expandedIndexes.includes(index) ? 'transform rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </button>
              {expandedIndexes.includes(index) && (
                <div className="py-2 text-gray-600 animate-fade-in-down">
                  {item.answer}
                </div>
              )}
            </div>
          )
        ))}
      </div>

      <div className="flex justify-center mt-6 md:hidden">
        <button
          onClick={() => setShowAllQuestions(!showAllQuestions)}
          className="inline-flex cursor-pointer justify-center border-1 items-center rounded-full text-black text-sm py-2.5 px-6 font-semibold hover:bg-gray-100"
        >
          {showAllQuestions ? 'Voir plus' : 'Voir moins'}
        </button>
      </div>

      {/* ডেস্কটপ ভিউ: দুটি কলাম, সর্বদা সমস্ত প্রশ্ন দেখায়। */}
      <div className="hidden md:grid md:grid-cols-2 md:gap-x-6">
        <div className="flex flex-col w-full">
          {firstHalf.map((item: Question, index: number) => (
            <div key={index} className="flex flex-col">
              <button
                onClick={() => toggleQuestion(index)}
                className="flex justify-between items-center w-full py-5 text-left border-b border-gray-200 focus:outline-none transition-colors duration-200 cursor-pointer"
              >
                <span className="text-[15px] font-medium text-black">{item.question}</span>
                <svg
                  className={`w-5 h-5 transition-transform duration-300 ${expandedIndexes.includes(index) ? 'transform rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </button>
              {expandedIndexes.includes(index) && (
                <div className="py-2 text-gray-600 animate-fade-in-down">
                  {item.answer}
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="flex flex-col w-full">
          {secondHalf.map((item: Question, index: number) => (
            <div key={index + midpoint} className="flex flex-col">
              <button
                onClick={() => toggleQuestion(index + midpoint)}
                className="flex justify-between items-center w-full py-5 text-left border-b border-gray-200 focus:outline-none transition-colors duration-200 cursor-pointer"
              >
                <span className="text-[15px] font-medium text-black">{item.question}</span>
                <svg
                  className={`w-5 h-5 transition-transform duration-300 ${expandedIndexes.includes(index + midpoint) ? 'transform rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </button>
              {expandedIndexes.includes(index + midpoint) && (
                <div className="py-2 text-gray-600 animate-fade-in-down">
                  {item.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>


      <div className="flex justify-center mt-12">
        <a
          href="#"
          className="hidden lg:inline-flex  cursor-pointer justify-center items-center rounded-full bg-gradient-to-r from-[#ea6743] to-[#fe80b6] text-white text-lg py-2.5 px-6 font-bold hover:from-[#fe80b6] hover:to-[#ea6743] transition-colors duration-300 transform"
        >
          Devenir aide ménagère Wecasa
        </a>
      </div>
    </div>
  );
};

export default YourQuestions;
