import React from 'react';

const YourIncome = () => {
  return (
    <div className="bg-white rounded-t-4xl sm:rounded-none py-6 lg:py-18">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-center tracking-tight text-gray-900 lg:my-12 my-7">
          Réinventez vos conditions de travail
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 md:gap-4 lg:gap-6">
          {/* Card 1 */}
          <div className="p-6 md:p-8 bg-white rounded-2xl shadow-[0_4px_20px_0_rgba(0,0,0,0.06)]">
            {/* Icon in top-left corner */}
            <div className='py-4'>
              <span className='text-4xl '>💸</span>
            </div>
            {/* Title */}
            <h3 className="text-xl font-bold text-gray-900">Augmentez vos revenus</h3>
            {/* Bullet points */}
            <ul className="mt-4 list-disc space-y-2 text-gray-800 font-medium text-sm">
              <li><strong>18-22€/h</strong> avant cotisations et impôts</li>
              <li><strong>Nouveaux clients</strong> sans chercher</li>
              <li><strong>Tarifs majorés</strong> selon les horaires</li>
            </ul>
          </div>



          {/* Card 2 */}
          <div className="p-6 md:p-8 bg-white rounded-2xl shadow-[1px_0.133333rem_1.33333rem_rgba(80,80,80,0.06)] ">
            {/* Icon in top-left corner */}
            <div className='py-4'>
              <span className='text-4xl '>🥳</span>
            </div>
            {/* Title */}
            <h3 className="text-xl font-bold text-gray-900">Conservez votre liberté</h3>
            {/* Bullet points */}
            <ul className="mt-4 list-disc space-y-2 text-gray-800 font-medium text-sm">
              <li>Travaillez <strong>où et quand vous voulez</strong></li>
              <li><strong>Gratuit</strong>et sans exclusivité</li>
              <li><strong>À votre compte</strong> mais accompagné</li>
            </ul>
          </div>

          {/* Card 3 */}
          <div className="p-6 md:p-8 bg-white rounded-2xl shadow-[0px_0.133333rem_1.33333rem_rgba(47,47,47,0.06)]">
            {/* Icon in top-left corner */}
            <div className='py-4'>
              <span className='text-4xl '>🫶</span>
            </div>
            {/* Title */}
            <h3 className="text-xl font-bold text-gray-900">Protégez vos arrières</h3>
            {/* Bullet points */}
            <ul className="mt-4 list-disc space-y-2 text-gray-800 font-medium text-sm">
              <li>Paiement à la <strong>semaine ou au mois</strong></li>
              <li><strong>Garanties </strong>annulations, casse, accidents</li>
              <li><strong>Administratif simplifié</strong></li>
            </ul>
          </div>
        </div>
        <div className="flex justify-center mt-12">
          <a
            href="#"
            className="hidden lg:inline-flex  cursor-pointer justify-center items-center rounded-full bg-gradient-to-r from-[#ea6743] to-[#fe80b6] text-white text-lg py-2 px-6 font-bold hover:from-[#fe80b6] hover:to-[#ea6743] transition-colors duration-300 transform"
          >
            Devenir aide ménagère Wecasa
          </a>
        </div>
      </div>
    </div>

  );
};

export default YourIncome;
