import Image from 'next/image';
import React from 'react';
import { FaFacebookSquare } from 'react-icons/fa';
import { FaSquareInstagram } from 'react-icons/fa6';

const Footer = () => {
  return (
    <footer className="bg-white  py-12">
      <div className="max-w-[1161px] mx-auto px-[0.5rem] py-4">
        <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-6 gap-8">
          {/* Column 1: Logo and description */}
          <div className="col-span-1 md:col-span-1 lg:col-span-2 justify-start">
            <div className="flex flex-col gap-2 items-center">
              <span className="text-4xl font-black text-gray-800">W</span>
              <span className="text-black-600 text-center font-bold ">Services daide et de <br /> bien-être à domicile</span>
            </div>
          </div>
          {/* Mobile Link */}
          <div className="mt-12 pt-8 border-t lg:hidden border-gray-200 flex flex-col md:flex-row items-center justify-between">
            <div className="text-gray-600 gap-3 text-center justify-center flex flex-col items-center mb-4 md:mb-0">
              <p>Échangez avec vos pros et réservez facilement : </p>
              <div className="flex space-x-4 mb-4 md:mb-0">
                <a href="https://www.apple.com/app-store/" target="_blank" rel="noopener noreferrer">
                  <Image height={40} width={120} src="/app-store.png" alt="App Store" className="h-10" />
                </a>
                <a href="https://play.google.com/store" target="_blank" rel="noopener noreferrer">
                  <Image height={40} width={120} src="/google-play.png" alt="Google Play" className="h-10" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: À propos */}
          <div className="col-span-1 lg:col-span-1">
            <h6 className="font-semibold text-gray-800  mb-4">À propos</h6>
            <ul className="space-y-2 text-gray-600 ">
              <li><a href="#">Plateforme responsable</a></li>
              <li><a href="#">Avis sur Wecasa</a></li>
              <li><a href="#">Code promos</a></li>
              <li><a href="#">Le Mag Wecasa</a></li>
            </ul>
          </div>

          {/* Column 3: Pour les pros */}
          <div className="col-span-1 lg:col-span-1">
            <h6 className="font-semibold text-gray-800  mb-4">Pour les pros</h6>
            <ul className="space-y-2 text-gray-600 ">
              <li><a href="#">Devenir pro Wecasa</a></li>
              <li><a href="#">Devenir aide-ménagère Wecasa</a></li>
              <li><a href="#">Devenir nounou Wecasa</a></li>
              <li><a href="#">Devenir coiffeur Wecasa</a></li>
              <li><a href="#">Devenir esthéticienne Wecasa</a></li>
              <li><a href="#">Devenir masseur Wecasa</a></li>
              <li><a href="#">Devenir coach sportif Wecasa</a></li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="col-span-1 lg:col-span-1">
            <h6 className="font-semibold text-gray-800  mb-4">Contact</h6>
            <ul className="space-y-2 text-gray-600 dark:text-gray-300">
              <li><a href="#">FAQ / Centre daide</a></li>
              <li><a href="#">Nous contacter</a></li>
              <li className="relative">
                <a href="#" className="flex items-center">
                  Nous rejoindre
                  <span className="absolute top-0 lg:-right-7 right-50  bg-red-500 text-white text-xs px-2 py-1 rounded-full animate-pulse">On recrute !</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 5: Besoin d'aide ? */}
          <div className="col-span-1 lg:col-span-1">
            <h6 className="font-semibold text-gray-800  mb-4">Besoin daide ?</h6>
            <ul className="space-y-2 text-gray-600 ">
              <li><a href="#">FAQ / Centre daide</a></li>
              <li><a href="#">Démarrer un chat</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom section with app stores and social media */}
        <div className="mt-12 pt-8 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between">
          <div className="text-gray-600 hidden gap-3 text-center md:text-left justify-center lg:flex items-center mb-4 md:mb-0">
            <p>Échangez avec vos pros et réservez facilement : </p>
            <div className="flex space-x-4 mb-4 md:mb-0">
              <a href="https://www.apple.com/app-store/" target="_blank" rel="noopener noreferrer">
                <Image height={40} width={120} src="/app-store.png" alt="App Store" className="h-10" />
              </a>
              <a href="https://play.google.com/store" target="_blank" rel="noopener noreferrer">
                <Image height={40} width={120} src="/google-play.png" alt="Google Play" className="h-10" />
              </a>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <span className="text-gray-600">Suivez-nous</span>
            <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer">
              <FaFacebookSquare className="w-7 h-7" />
            </a>
            <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">
              <FaSquareInstagram className="w-7 h-7" />

            </a>
          </div>
        </div>

        {/* Payment methods section */}
        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700 flex lg:flex-row flex-col items-center">
          <h6 className="font-semibold  text-gray-800 mb-4 ">Moyens de paiement acceptés</h6>
          <div className="flex lg:ml-7 justify-center items-center lg:gap-15 gap-3 ">
            <Image height={30} width={55} src="/visa.png" alt="Visa" />
            <Image height={30} width={55} src="/mastercard.png" alt="Visa" />
            <Image height={30} width={55} src="/express.png" alt="Visa" />
            <Image height={30} width={55} src="/gb.png" alt="Visa" />
            <Image height={30} width={55} src="/g-pay.png" alt="Visa" />

          </div>
        </div>

        {/* Legal and policy links */}
        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700 flex flex-col md:flex-row items-center justify-center space-y-2 md:space-y-0 md:space-x-4 text-gray-600 dark:text-gray-300 text-sm">
          <a href="#">Mentions légales</a>
          <a href="#">CGU Wecasa</a>
          <a href="#">CGU Wecasa Care</a>
          <a href="#">Politique de confidentialité</a>
          <a href="#">Info. des consommateurs</a>
          <a href="#">Cookies</a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
