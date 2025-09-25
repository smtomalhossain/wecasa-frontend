"use client";

import { mobileMenuData } from '@/assets/mobileMenuData';
import Link from 'next/link';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { GoChevronRight } from 'react-icons/go';

// -------------------- Types --------------------
interface FooterLink {
  title: string;
}

interface SectionLink {
  title: string;
  button?: boolean;
  subHeader?: boolean;
  underline?: boolean;
}

interface Section {
  type: 'links' | 'linksWithArrows';
  title: string;
  links: (string | SectionLink)[];
  footerLinks?: FooterLink[];
}

interface SubPage {
  title: string;
  button: { text: string };
  sections: Section[];
}

interface CategoryItem {
  name: string;
  subPage: SubPage;
}

interface MobileMenuData {
  univers: { title: string; items: CategoryItem[] };
  standalone: { name: string; highlight?: boolean }[];
  monCompte: { title: string; items: string[] };
  aPropos: { title: string; items: string[] };
}

interface MobileMenuProps {
  onClose: () => void;
}

// --------------------Main Component --------------------
const MobileMenu: React.FC<MobileMenuProps> = ({ onClose }) => {
  // Active category state
  const [activeCategory, setActiveCategory] = useState<CategoryItem | null>(null);
  const router = useRouter();

  // Lock scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  // Handle back button click
  const handleBackClick = () => setActiveCategory(null);

  // Handle category click
  const handleCategoryClick = (category: CategoryItem) => setActiveCategory(category);

  // Helpers to resolve hrefs similar to desktop logic
  const resolveHrefForText = (text: string): string => {
    if (text === 'Ménage état des lieux') {
      return '/femme-menage-domicile/cat/menage-etat-des-lieux';
    }
    return '/';
  };

  const resolveFooterHref = (title: string): string => {
    if (title === 'Devenir aide ménagère Wecasa') return '/pro/inscription-aide-menagere';
    if (title === 'Voir les services ménage') return '/femme-menage-domicile';
    return '/';
  };

  // Render normal links
  const renderLinks = (links: (string | SectionLink)[]) => (
    <ul className="space-y-4">
      {links.map((link, index) => (
        <li key={index}>
          {typeof link === 'object' ? (
            link.button ? (
              <button
                className="w-full text-white bg-orange-500 rounded-full px-6 py-3 font-semibold text-lg hover:bg-orange-600 transition-colors"
                onClick={onClose}
              >
                {link.title}
              </button>
            ) : link.subHeader ? (
              <h4 className="text-sm font-bold text-gray-800 mt-6 mb-2">{link.title}</h4>
            ) : link.underline ? (
              <Link href={resolveFooterHref(link.title)} onClick={onClose} className="block text-sm font-medium text-gray-800 underline hover:text-orange-500">
                {link.title}
              </Link>
            ) : null
          ) : (
            <Link href={resolveHrefForText(link)} onClick={onClose} className="block text-sm font-medium text-gray-600 hover:text-orange-500">
              {link}
            </Link>
          )}
        </li>
      ))}
    </ul>
  );

  // Render links with right arrow
  const renderLinksWithArrows = (links: string[]) => (
    <ul className="space-y-2">
      {links.map((link, index) => (
        <li key={index}>
          <Link href={resolveHrefForText(link)} onClick={onClose} className="w-full flex justify-between items-center text-sm font-medium text-gray-800">
            {link}
            <GoChevronRight />
          </Link>
        </li>
      ))}
    </ul>
  );

  const data: MobileMenuData = mobileMenuData;

  return (
    <div className="fixed top-0 left-0 w-full md:w-120 h-full bg-[#f3f3f3] z-50 overflow-hidden lg:hidden">
      <div className="p-6 h-full flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <Link href="/" className="flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="130" height="24" viewBox="0 0 130 24" fill="none" className="h-auto overflow-visible"><path d="M101.24 9.57H99c-1.1 0-1.67-.53-1.67-1.14 0-.75.57-1.41 1.67-1.41.73 0 1.35.44 1.58 1.08.07.17.25.28.44.28h6.5c.27 0 .48-.22.46-.48-.4-4.42-4.26-7.9-8.98-7.9-4.88 0-8.89 3.76-9 8.43.05 3.23 2.66 6 6.76 6H99c1.1 0 1.67.53 1.67 1.14 0 .75-.57 1.41-1.67 1.41-.73 0-1.35-.44-1.58-1.08a.47.47 0 0 0-.44-.28h-6.5a.45.45 0 0 0-.46.48c.4 4.42 4.26 7.9 8.98 7.9 4.88 0 8.89-3.76 9-8.43-.05-3.2-2.66-6-6.76-6ZM53.57 0H41.1A3.17 3.17 0 0 0 38 3.22v17.56c0 1.79 1.4 3.22 3.11 3.22h12.46c.24 0 .43-.2.43-.45v-6.27c0-.24-.2-.44-.43-.44H44.9a.44.44 0 0 1-.44-.45v-1.57c0-.25.2-.45.44-.45h7.05c.23 0 .43-.2.43-.44v-3.88c0-.24-.2-.45-.43-.45H44.9a.44.44 0 0 1-.44-.44V7.59c0-.25.2-.45.44-.45h8.67c.24 0 .43-.2.43-.45V.43c0-.23-.2-.43-.43-.43ZM69.59 0H66.1C59.97 0 55 5.37 55 12s4.97 12 11.1 12h3.49c.22 0 .41-.2.41-.45v-6.27c0-.24-.19-.44-.41-.44h-3.46a4.72 4.72 0 0 1-4.6-4.68c-.09-2.76 1.94-5.04 4.5-5.04h3.56c.22 0 .41-.2.41-.45V.4a.4.4 0 0 0-.41-.4ZM36.54.02h-6.07a.45.45 0 0 0-.44.4l-1.3 16.1a.41.41 0 0 1-.42.37.43.43 0 0 1-.42-.37L26.86 3.2A3.54 3.54 0 0 0 23.36 0h-5.7c-1.8 0-3.32 1.4-3.5 3.21l-1.03 13.3a.41.41 0 0 1-.42.38.43.43 0 0 1-.41-.37L11 .42a.45.45 0 0 0-.44-.4H4.44A.44.44 0 0 0 4 .51l1.63 17.1a7 7 0 0 0 7 6.39 7 7 0 0 0 7-6.4l.72-10.56c.02-.2.28-.2.3 0l.73 10.56a7.02 7.02 0 0 0 14 0L37 .5c0-.26-.22-.48-.46-.48ZM80.3 0C75.64.11 72 4.12 72 8.9v14.67c0 .24.2.44.43.44h6.05c.24 0 .43-.2.43-.44V16.3c0-.24.2-.44.43-.44h2.32c.23 0 .43.2.43.44v7.25c0 .24.2.44.43.44h6.05c.24 0 .43-.2.43-.44V8.73c0-4.9-3.93-8.86-8.7-8.73Zm1.79 10.2c0 .24-.2.44-.43.44h-2.32a.44.44 0 0 1-.43-.44V8.78c0-.82.59-1.58 1.38-1.69a1.6 1.6 0 0 1 1.8 1.62v1.49ZM117.3 0c-4.65.11-8.3 4.12-8.3 8.89v14.67c0 .24.2.44.43.44h6.05c.24 0 .43-.2.43-.44V16.3c0-.24.2-.44.43-.44h2.32c.23 0 .43.2.43.44v7.25c0 .24.2.44.43.44h6.05c.24 0 .43-.2.43-.44V8.73c0-4.9-3.93-8.86-8.7-8.73Zm1.79 10.2c0 .24-.2.44-.43.44h-2.32a.44.44 0 0 1-.43-.44V8.78c0-.82.59-1.58 1.39-1.69a1.6 1.6 0 0 1 1.79 1.62v1.49Z" fill="#2f2f2f"></path></svg>
          </Link>
          <button onClick={onClose} className="text-gray-600 hover:text-gray-900 cursor-pointer focus:outline-none" aria-label="Close menu">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
              <path fillRule="evenodd" d="M5.47 5.47a.75.75 0 011.06 0L12 10.94l5.47-5.47a.75.75 0 111.06 1.06L13.06 12l5.47 5.47a.75.75 0 11-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 01-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 010-1.06z" clipRule="evenodd" />
            </svg>
          </button>
        </div>

        {/* Sliding content container */}
        <div className="relative flex-1 overflow-hidden">
          {/* Main Menu Panel */}
          <div className={`absolute inset-0 overflow-y-auto pr-2 transition-transform duration-300 ease-out ${activeCategory ? '-translate-x-full' : 'translate-x-0'}`}>
            <div className="space-y-4">
            {/* Universe Menu */}
            <div>
              <h3 className="text-xl font-bold mb-4">{data.univers.title}</h3>
              <ul>
                {data.univers.items.map((item, index) => (
                  <li key={index}>
                    <button
                      onClick={() => handleCategoryClick(item)}
                      className="w-full flex justify-between cursor-pointer items-center py-2 text-sm font-medium text-gray-800"
                    >
                      {item.name} <GoChevronRight />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Standalone Menu */}
            <ul className="space-y-2">
              {data.standalone.map((item, index) => (
                <li key={index}>
                  <Link href={resolveHrefForText(item.name)} onClick={onClose} className={`text-lg font-medium text-gray-800 ${item.highlight ? 'text-orange-500 underline' : ''}`}>{item.name}</Link>
                </li>
              ))}
            </ul>

            {/* Account Menu */}
            <div>
              <h3 className="text-xl font-bold mb-1">{data.monCompte.title}</h3>
              <ul>
                {data.monCompte.items.map((item, index) => (
                  <li key={index}>
                    <Link href="/" onClick={onClose} className="text-sm underline font-medium text-gray-800">{item}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* About Menu */}
            <div>
              <h3 className="text-xl font-bold mb-2">{data.aPropos.title}</h3>
              <ul className="space-y-4">
                {data.aPropos.items.map((item, index) => (
                  <li key={index}>
                    <Link href="/" onClick={onClose} className="text-sm underline font-medium text-gray-800">{item}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {/* End of space-y-4 wrapper */}
          </div>
          {/* End of Main Menu absolute panel */}

          {/* Sub Menu Panel */}
          <div className={`absolute inset-0 overflow-y-auto pl-2 transition-transform duration-300 ease-out ${activeCategory ? 'translate-x-0' : 'translate-x-full'}`}>
            {/* Sub-menu */}
            <div className="flex items-center mb-6">
              <button onClick={handleBackClick} className="text-gray-600 cursor-pointer hover:text-gray-900 focus:outline-none" aria-label="Back to main menu">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 inline-block mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              <span className="text-lg font-medium text-gray-800">Retour</span>

              </button>
            </div>

            {/* Main Title and Button */}
            {activeCategory && (
              <div className="text-center mb-6">
                <h2 className="text-base font-extrabold text-orange-500 mb-4">{activeCategory.subPage.title}</h2>
                <button
                  className="w-full text-white rounded-full px-6 py-2 cursor-pointer font-semibold text-base hover:opacity-90 transition-opacity bg-gradient-to-r from-orange-400 to-pink-500"
                  onClick={() => {
                    if (activeCategory.name === 'Ménage & repassage') {
                      router.push('/domestic-cleaning/booking');
                    } else {
                      router.push('/');
                    }
                    onClose();
                  }}
                >
                  {activeCategory.subPage.button.text}
                </button>
              </div>
            )}

            <hr className="my-6 border-gray-200" />

            {/* Sections Links */}
            {activeCategory && activeCategory.subPage.sections.map((section, index) => (
              <div key={index}>
                <h4 className="text-base font-bold text-gray-800 mt-6 mb-2">{section.title}</h4>
                {section.type === 'links' && (
                  <>
                    {renderLinks(section.links)}
                    {section.footerLinks?.map((link, i) => (
                      <Link key={i} href={resolveFooterHref(link.title)} onClick={onClose} className="block text-sm font-medium text-gray-800 underline hover:text-orange-500 mt-2">{link.title}</Link>
                    ))}
                  </>
                )}
                {section.type === 'linksWithArrows' && renderLinksWithArrows(section.links as string[])}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;
