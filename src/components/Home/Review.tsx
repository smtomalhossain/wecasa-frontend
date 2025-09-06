import Image from 'next/image';
import React from 'react';
import { FaStar } from 'react-icons/fa';

// This is a placeholder for your data. In a real application, this would come from an API.
const reviews = [
  {
    name: "Daniella Doe",
    role: "Mobile dev",
    avatar: "https://randomuser.me/api/portraits/women/12.jpg",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum aliquid quo eum quae quos illo earum ipsa doloribus nostrum minus libero aspernatur laborum cum, a suscipit, ratione ea totam ullam! Lorem ipsum dolor sit amet consectetur, adipisicing elit. Architecto laboriosam deleniti aperiam ab veniam sint non cumque quis tempore cupiditate. Sint libero voluptas veniam at reprehenderit, veritatis harum et rerum.",
  },
  {
    name: "Jane doe",
    role: "Marketing",
    avatar: "https://randomuser.me/api/portraits/women/14.jpg",
    text: "Lorem ipsum dolor laboriosam deleniti aperiam ab veniam sint non cumque quis tempore cupiditate. Sint libero voluptas veniam at reprehenderit, veritatis harum et rerum.",
  },
  {
    name: "Yanick Doe",
    role: "Developer",
    avatar: "https://randomuser.me/api/portraits/women/18.jpg",
    text: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Architecto laboriosam deleniti aperiam ab veniam sint non cumque quis tempore cupiditate. Sint libero voluptas veniam at reprehenderit, veritatis harum et rerum.",
  },
  {
    name: "Jane Doe",
    role: "Mobile dev",
    avatar: "https://randomuser.me/api/portraits/women/2.jpg",
    text: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Architecto laboriosam deleniti aperiam ab veniam sint non cumque quis tempore cupiditate. Sint libero voluptas veniam at reprehenderit, veritatis harum et rerum.",
  },
  {
    name: "Andy Doe",
    role: "Manager",
    avatar: "https://randomuser.me/api/portraits/women/62.jpg",
    text: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Architecto laboriosam deleniti aperiam ab veniam sint non cumque quis tempore cupiditate. Sint libero voluptas veniam at reprehenderit, veritatis harum et rerum.",
  },
  {
    name: "Yanndy Doe",
    role: "Mobile dev",
    avatar: "https://randomuser.me/api/portraits/women/19.jpg",
    text: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Architecto laboriosam deleniti aperiam ab veniam sint non cumque quis tempore cupiditate. Sint libero voluptas veniam at reprehenderit, veritatis harum et rerum.",
  },
];

const Review = () => {
  return (
    <div className="text-gray-600" id="reviews">
      <div className="px-3 md:px-16 lg:px-24 xl:px-48 pt-10">
        {/* Section Title */}
        <div className="mb-10  space-y-4 px-6 md:px-0 text-left">
            <h1 className="font-black text-3xl md:text-5xl leading-tight text-gray-800 ">
                Déjà 1 500 000 moments de bonheur
            </h1>
            <p className="mt-6 text-xl text-gray-600 dark:text-gray-300">
                Nos clients nous notent
                <strong className="font-black ml-2 text-3xl md:text-5xl leading-tight">4,9/5</strong>
            </p>
            <span className="mt-1 text-gray-700 block">Et vous ?</span>
        </div>

        <div className="md:columns-2 lg:columns-3 gap-8 space-y-8 mt-10">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="aspect-auto p-8 border border-gray-100 rounded-3xl bg-white  shadow-2xl shadow-gray-600/10"
            >
              <div className="flex gap-4">
                <Image className="w-12 h-12 rounded-full" src={review.avatar} alt="user avatar" width="400" height="400" loading="lazy" />
                <div>
                  <h6 className="text-lg font-medium text-gray-700 dark:text-white">{review.name}</h6>
                  <div className='flex flex-row gaa-1'>
                    <FaStar className='text-yellow-400' />
                    <FaStar className='text-yellow-400' />
                    <FaStar className='text-yellow-400' />
                    <FaStar className='text-yellow-400' />
                    <FaStar className='text-yellow-400' />
                  </div>
                </div>
              </div>
              <p className="mt-8">{review.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Review;
