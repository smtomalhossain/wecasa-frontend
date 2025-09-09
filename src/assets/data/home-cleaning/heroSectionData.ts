// pages/cleaning.tsx or data/cleaningPageData.ts

import { IconType } from "react-icons";
import { FaCheck } from "react-icons/fa"; 


export interface HeroDataTypes {
    mainTitle: string;
    rating: {
      value: string;
      totalReviews: number;
      label: string;
    };
    bullets: { icon: IconType; text: string }[];
    mobileImage: { src: string; alt: string };
    desktopImage: { src: string; alt: string };
    buttons: {
      primary: { text: string; link: string };
      secondary: { text: string; link: string };
    };
  }


export const cleaningHeroData: HeroDataTypes = {
  mainTitle: "Ménage à domicile",
  rating: {
    value: "4,9/5",
    totalReviews: 465923,
    label: "avis vérifiés",
  },
  bullets: [
    {
      icon: FaCheck,
      text: "PDès 26,90€/h, soit 13,45€/h avec l'avance immédiate de crédit d'impôt",
    },
    {
      icon: FaCheck,
      text: "Hommes et femmes de ménage experts et sélectionnés",
    },
    {
      icon: FaCheck,
      text: "Simple, accessible, respectueux des personnes",
    },
  ],
  mobileImage: {
    src: "/home-cleaning.webp",
    alt: "Image for cleaning service on mobile",
  },
  desktopImage: {
    src: "/home-cleaning.webp",
    alt: "Image for cleaning service on desktop",
  },
  buttons: {
    primary: {
      text: "Réserver mon ménage",
      link: "/reservation/cleaning",
    },
    secondary: {
      text: "Devenir aide ménagère Wecasa",
      link: "/services/cleaning",
    },
  },
};
