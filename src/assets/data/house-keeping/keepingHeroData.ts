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
  bullets: { icon?: IconType; text: string }[];
  mobileImage: { src: string; alt: string };
  desktopImage: { src: string; alt: string };
  buttons: {
    primary: { text: string; link: string };
    secondary: { text: string; link: string };
  };
}

export const keepingHeroData: HeroDataTypes = {
  mainTitle: "Ménage état des lieux",
  rating: {
    value: "4,9/5",
    totalReviews: 466513,
    label: "avis vérifiés",
  },
  bullets: [
    {
      text: "Etat des lieux d'entrée ou de sortie ? Déménagement ? Les pros ménage Wecasa viennent à bout du nettoyage.",
    },
    {
      icon: FaCheck,
      text: "32,90 €/h, (soit 16,45 €/h avec l'avance immédiate du crédit d'impôt)",
    },
    {
      icon: FaCheck,
      text: "Hommes et femmes de ménage experts et sélectionnés",
    },
  ],
  mobileImage: {
    src: "/images/house-keeping/hero-image.webp",
    alt: "Image for Keeping service on mobile",
  },
  desktopImage: {
    src: "/images/house-keeping/hero-image.webp",
    alt: "Image for Keeping service on desktop",
  },
  buttons: {
    primary: {
      text: "Réserver un ménage état des lieux",
      link: "/reservation/cleaning",
    },
    secondary: {
      text: "Devenir aide ménagère Wecasa",
      link: "/services/cleaning",
    },
  },
};
