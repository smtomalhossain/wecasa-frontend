import { FaBriefcase, FaGift, FaUser } from "react-icons/fa";
import { IconType } from "react-icons";
import { IoBook } from "react-icons/io5";
import type { StaticImageData } from "next/image";


export interface menuIconProps {
  icon: IconType;
  title: string;
}



export interface colorCardDataProps {
  id: number;
  image: string | StaticImageData;
  mobileImage?: string | StaticImageData;
  title: string;
  subTitle: string;
  link: string;
}

export interface serviceDataProps {
  id: number;
  title: string;
  image: string | StaticImageData;
  link: string;
}

export const MenuIcon: menuIconProps[] = [
  {
    icon: FaGift,
    title: "Carte cadeau",
  },
  {
    icon: FaBriefcase,
    title: "Devenir pro",
  },
  {
    icon: IoBook,
    title: "Le mag'",
  },
  {
    icon: FaUser,
    title: "Connexion",
  },
];



export const ColorCardData: colorCardDataProps[] = [
  {
    id: 1,
    image: "/images/service-categories/color-card-1.jpg",
    mobileImage: "/images/service-categories/mobile/service-card-mobile-1.jpg",
    title: "Ménage",
    subTitle: "et repassage",
    link: "/",
  },
  {
    id: 2,
    image: "/images/service-categories/color-card-2.jpg",
    mobileImage: "/images/service-categories/mobile/service-card-mobile-2.jpg",
    title: "Garde d'enfants",
    subTitle: "et babysitting",
    link: "/",
  },

  {
    id: 3,
    image: "/images/service-categories/color-card-3.jpg",
    mobileImage: "/images/service-categories/mobile/service-card-mobile-3.jpg",
    title: "Coiffure",
    subTitle: "à domicile",
    link: "/",
  },

  {
    id: 4,
    image: "/images/service-categories/color-card-4.jpg",
    mobileImage: "/images/service-categories/mobile/service-card-mobile-4.jpg",
    title: "Beauté",
    subTitle: "à domicile",
    link: "/",
  },
  {
    id: 5,
    image: "/images/service-categories/color-card-5.jpg",
    mobileImage: "/images/service-categories/mobile/service-card-mobile-5.jpg",
    title: "Massage",
    subTitle: "à domicile",
    link: "/",
  },
  {
    id: 6,
    image: "/images/service-categories/color-card-6.jpg",
    mobileImage: "/images/service-categories/mobile/service-card-mobile-6.jpg",
    title: "Coach sportif",
    subTitle: "à domicile",
    link: "/",
  },
];

export const ServicesData: serviceDataProps[] = [
  { id: 1, title: "Ménage régulier", image: "/images/services/service-1.webp", link: "/" },
  { id: 2, title: "Onglerie", image: "/images/services/service-2.webp", link: "/" },
  { id: 3, title: "Garde périscolaire", image: "/images/services/service-3.webp", link: "/" },
  { id: 4, title: "Coupe de cheveux homme", image: "/images/services/service-4.webp", link: "/" },
  { id: 5, title: "Repassage à domicile", image: "/images/services/service-5.webp", link: "/" },
  { id: 6, title: "Sortie d’école", image: "/images/services/service-6.webp", link: "/" },
  { id: 7, title: "Epilation", image: "/images/services/service-7.webp", link: "/" },
  { id: 8, title: "Ménage de printemps", image: "/images/services/service-8.webp", link: "/" },
  { id: 9, title: "Coupe de cheveux femme", image: "/images/services/service-9.webp", link: "/" },
  { id: 10, title: "Ménage déménagement", image: "/images/services/service-10.webp", link: "/" },
  { id: 11, title: "Manucure", image: "/images/services/service-11.webp", link: "/" },
  { id: 12, title: "Babysitting journée", image: "/images/services/service-12.webp", link: "/" },
];
