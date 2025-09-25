"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { FaUser } from "react-icons/fa";
import HoverModal from "./HovelModal";
import { hoverContents, MenuItems } from "@/assets/menuData";
import { MenuIcon } from "@/assets/data";
import { IoCloseSharp } from "react-icons/io5";
import MobileMenuOverlay from "./MobileMenuOverlay";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const [activeItem, setActiveItem] = useState<string | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(false); // Start with false to prevent flash
  const [isClient, setIsClient] = useState(false);
  const pathname = usePathname();

  // Handle client-side hydration
  useEffect(() => {
    setIsClient(true);
    const bannerClosed = sessionStorage.getItem('bannerClosed');
    setBannerVisible(bannerClosed !== 'true');
  }, []);

  // Handle banner close with session storage
  const handleBannerClose = () => {
    setBannerVisible(false);
    sessionStorage.setItem('bannerClosed', 'true');
  };


  return (
    <div className=" bg-white sticky w-full top-0 z-50">
      
      {/* Top Banner */}
      {isClient && bannerVisible && (
        <div className="relative text-left font-medium py-3 bg-[rgb(234,102,63)] px-4 md:px-0 space-y-2">
          <div className=" mr-4 lg:mr-0 flex flex-col md:justify-center justify-start gap-2 md:flex-row md:items-center items-start">
            <p className="text-sm flex items-center justify-center text-white font-bold flex-wrap">
              🔥 OFFRE SPÉCIALE : -25% sur votre première session ménage régulier avec le code RENTREE25
            </p>
            <Link href="/domestic-cleaning/booking" className="bg-white rounded-md text-sm px-2 py-1 text-black font-bold cursor-pointer">
             Réserver mon ménage
            </Link>
          </div>

          {/* Close Button */}
          <button
            onClick={handleBannerClose}
            className="absolute  top-1 md:top-4 right-2 md:right-4 text-white font-bold text-xl cursor-pointer hover:text-gray-200 transform md:-translate-y-1/2"
            aria-label="Close banner"
          >
            <IoCloseSharp />
          </button>
        </div>
      )}


      {/* Navbar */}
      <nav className="relative lg:h-[95px] h-[60px] flex items-center justify-between max-w-[1161px] mx-auto px-[0.5rem] py-4 bg-white text-gray-900 transition-all border-b border-gray-200 ">
        {/* Logo */}

        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="130" height="23" viewBox="0 0 130 24" fill="none" className="h-auto overflow-visible"><path d="M101.24 9.57H99c-1.1 0-1.67-.53-1.67-1.14 0-.75.57-1.41 1.67-1.41.73 0 1.35.44 1.58 1.08.07.17.25.28.44.28h6.5c.27 0 .48-.22.46-.48-.4-4.42-4.26-7.9-8.98-7.9-4.88 0-8.89 3.76-9 8.43.05 3.23 2.66 6 6.76 6H99c1.1 0 1.67.53 1.67 1.14 0 .75-.57 1.41-1.67 1.41-.73 0-1.35-.44-1.58-1.08a.47.47 0 0 0-.44-.28h-6.5a.45.45 0 0 0-.46.48c.4 4.42 4.26 7.9 8.98 7.9 4.88 0 8.89-3.76 9-8.43-.05-3.2-2.66-6-6.76-6ZM53.57 0H41.1A3.17 3.17 0 0 0 38 3.22v17.56c0 1.79 1.4 3.22 3.11 3.22h12.46c.24 0 .43-.2.43-.45v-6.27c0-.24-.2-.44-.43-.44H44.9a.44.44 0 0 1-.44-.45v-1.57c0-.25.2-.45.44-.45h7.05c.23 0 .43-.2.43-.44v-3.88c0-.24-.2-.45-.43-.45H44.9a.44.44 0 0 1-.44-.44V7.59c0-.25.2-.45.44-.45h8.67c.24 0 .43-.2.43-.45V.43c0-.23-.2-.43-.43-.43ZM69.59 0H66.1C59.97 0 55 5.37 55 12s4.97 12 11.1 12h3.49c.22 0 .41-.2.41-.45v-6.27c0-.24-.19-.44-.41-.44h-3.46a4.72 4.72 0 0 1-4.6-4.68c-.09-2.76 1.94-5.04 4.5-5.04h3.56c.22 0 .41-.2.41-.45V.4a.4.4 0 0 0-.41-.4ZM36.54.02h-6.07a.45.45 0 0 0-.44.4l-1.3 16.1a.41.41 0 0 1-.42.37.43.43 0 0 1-.42-.37L26.86 3.2A3.54 3.54 0 0 0 23.36 0h-5.7c-1.8 0-3.32 1.4-3.5 3.21l-1.03 13.3a.41.41 0 0 1-.42.38.43.43 0 0 1-.41-.37L11 .42a.45.45 0 0 0-.44-.4H4.44A.44.44 0 0 0 4 .51l1.63 17.1a7 7 0 0 0 7 6.39 7 7 0 0 0 7-6.4l.72-10.56c.02-.2.28-.2.3 0l.73 10.56a7.02 7.02 0 0 0 14 0L37 .5c0-.26-.22-.48-.46-.48ZM80.3 0C75.64.11 72 4.12 72 8.9v14.67c0 .24.2.44.43.44h6.05c.24 0 .43-.2.43-.44V16.3c0-.24.2-.44.43-.44h2.32c.23 0 .43.2.43.44v7.25c0 .24.2.44.43.44h6.05c.24 0 .43-.2.43-.44V8.73c0-4.9-3.93-8.86-8.7-8.73Zm1.79 10.2c0 .24-.2.44-.43.44h-2.32a.44.44 0 0 1-.43-.44V8.78c0-.82.59-1.58 1.38-1.69a1.6 1.6 0 0 1 1.8 1.62v1.49ZM117.3 0c-4.65.11-8.3 4.12-8.3 8.89v14.67c0 .24.2.44.43.44h6.05c.24 0 .43-.2.43-.44V16.3c0-.24.2-.44.43-.44h2.32c.23 0 .43.2.43.44v7.25c0 .24.2.44.43.44h6.05c.24 0 .43-.2.43-.44V8.73c0-4.9-3.93-8.86-8.7-8.73Zm1.79 10.2c0 .24-.2.44-.43.44h-2.32a.44.44 0 0 1-.43-.44V8.78c0-.82.59-1.58 1.39-1.69a1.6 1.6 0 0 1 1.79 1.62v1.49Z" fill="#2f2f2f"></path></svg>
          </Link>

          {/* Desktop Menu */}
          <nav className="relative">
            <ul className="hidden xl:flex items-center space-x-4">
              {MenuItems.map((item) => (
                <li
                  key={item.title}
                  className="relative"
                  onMouseEnter={() => setActiveItem(item.title)}
                  onMouseLeave={() => setActiveItem(null)}
                >
                  {/* Menu Link */}
                  <Link
                    className={`font-semibold lg:text-[0.95rem] text-[0.8rem] tracking-wide hover:text-orange-500 rounded-md px-2 py-1 ${
                      pathname && item.link !== "/" && pathname.startsWith(item.link)
                        ? "bg-orange-500 text-white hover:text-gray-100"
                        : "text-gray-600"
                    }`}
                    href={item.link}
                    onClick={() => setActiveItem(null)}
                  >
                    {item.title}
                  </Link>

                  {/* Hover Modal */}
                  {hoverContents[item.title] && (
                    <div
                      className={`absolute top-full left-1/2 mt-4 w-[500px] z-50 transition-all duration-300 transform -translate-x-1/2 ${activeItem === item.title
                          ? "opacity-100 scale-100 visible"
                          : "opacity-0 scale-95 invisible"
                        }`}
                      onMouseEnter={() => setActiveItem(item.title)}
                      onMouseLeave={() => setActiveItem(null)}
                    >
                      <HoverModal {...hoverContents[item.title]} onClose={() => setActiveItem(null)} />
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>



        {/* Desktop Icons */}
        <div className="items-center justify-between space-x-3 hidden xl:flex">
          <div className="items-center justify-between space-x-3 hidden xl:flex">
            {MenuIcon.map((item, index) => (
              <Link
                key={index}
                href="#"
                className="flex items-center flex-col lg:flex gap-2 cursor-pointer hover:text-orange-500"
              >
                <item.icon className="text-xl" />
                <span className="text-xs">{item.title}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center xl:hidden gap-5">

          <Link href="#" className=" text-sm font-medium underline gap-2 cursor-pointer hover:text-orange-500">
            Devenir pro
          </Link>
          <Link href="#" className="font-medium text-xl cursor-pointer hover:text-orange-500">
            <FaUser />
          </Link>


          <button
            aria-label="menu-btn"
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`menu-btn inline-block xl:hidden active:scale-90 transition-all duration-200 ${
              isMenuOpen ? 'rotate-90' : 'rotate-0'
            }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="30"
              height="30"
              viewBox="0 0 30 30"
            >
              <path d="M3 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2zm0 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2zm0 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2z" />
            </svg>
          </button>

        </div>


        {/* Mobile Menu Overlay */}
        <MobileMenuOverlay 
          isOpen={isMenuOpen} 
          onClose={() => setIsMenuOpen(false)} 
        />
      </nav>
      <div className=" xl:hidden flex justify-start border-t border-gray-200 overflow-x-auto snap-x snap-mandatory scroll-smooth [-webkit-overflow-scrolling-touch] [scrollbar-width:none] whitespace-nowrap scrollbar-none items-center bg-white p-2.5">
        {MenuItems.map((item, index) => (
          <ul key={index}>
            <li className="mr-4">
              <Link
                className={`font-medium lg:text-[1.0rem] text-[0.9rem] leading-[1.3] hover:text-orange-500 rounded-md px-2 py-1 ${
                  pathname && item.link !== "/" && pathname.startsWith(item.link)
                    ? "bg-orange-500 text-white hover:text-gray-100"
                    : "text-gray-600"
                }`}
                href={item.link}
              >
                {item.title}
              </Link>
            </li>
          </ul>
        ))}

      </div>
    </div>

  );
};

export default Navbar;
