import { IconType } from "react-icons";
import { FaBan } from "react-icons/fa";
import { MdPets } from "react-icons/md";

export const StepTwoData = [
  {
    id: 1,
    title: "Ménage régulier classique",
    image: "/images/booking-cleaning/choose-1.webp",
    price: "29,90 €/h",
    discountedPrice: "29,90 €/h",
    afterCredit: "13,45 €/h",
    afterCreditTitle: "après crédit d'impôt",
    description: [
      "Sans engagement, arrêtez ou mettez en pause à tout moment sans frais",
      "Le même professionnel à chaque fois, que vous validez après la 1ère session",
      "Nettoyage des vitres inclus",
      "Repassage en option",
    ],
    popular: true,
  },
  {
    id: 2,
    title: "Ménage ponctuel classique",
    image: "/images/booking-cleaning/choose-2.webp",
    price: "29,90 €/h",
    afterCredit: "13,45 €/h",
    afterCreditTitle: "après crédit d'impôt",
    description: [
      "Pour une seule session",
      "Nettoyage des vitres inclus",
      "Repassage en option",
    ],
  },
  {
    id: 3,
    title: "Grand nettoyage",
    image: "/images/booking-cleaning/choose-3.webp",
    price: "32,90 €/h",
    afterCredit: "14,45 €/h",
    afterCreditTitle: "après crédit d'impôt",
    description: [
      "Pour un nettoyage de printemps",
      "Nettoyage des vitres inclus",
      "Fourniture des produits ménagers en option",
    ],
  },
  {
    id: 4,
    title: "Ménage état des lieux",
    image: "/images/booking-cleaning/choose-4.webp",
    price: "32,90 €/h",
    afterCredit: "16,45 €/h",
    afterCreditTitle: "après crédit d'impôt",
    description: [
      "Pour le grand ménage d’un logement vide d’affaires personnelles",
      "Nettoyage des vitres inclus",
      "Fourniture des produits ménagers en option",
    ],
  },
  
];

export const StepThreeData = [
  { text: '1 fois par semaine', popular: true },
  { text: '1 fois toutes les deux semaines', popular: false },
  { text: '1 fois par mois', popular: false },
];

export const StepFourData = [
  { text: "2h", recommended: false },
  { text: "2h30", recommended: false },
  { text: "3h", recommended: true },
  { text: "3h30", recommended: false },
  { text: "4h", recommended: false },
  { text: "4h30", recommended: false },
  { text: "5h", recommended: false },
  { text: "6h", recommended: false },
  { text: "7h", recommended: false },
];

export interface StepFiveTypes {
  id: string;
  text: string;
  price: string;
  image: string;
  recommended: boolean;
}
export const StepFiveData: StepFiveTypes[] = [
  {
    id: "ironing",
    text: "Repassage",
    price: "+2 €/h",
    image: "/images/booking-cleaning/ironing.svg",
    recommended: false,
  },
  {
    id: "cleaning_products",
    text: "Produits ménagers",
    price: "+3 €/h",
    image: "/images/booking-cleaning/products-.svg",
    recommended: true,
  },
];

export interface StepSixTypes {
  id: string;
  text: string;
  icon: IconType;
  recommended: boolean;
}

export const StepSixData: StepSixTypes[] = [
  {
    id: "1",
    text: "Oui et je les adore !",
    icon: MdPets,
    recommended: false,
  },
  {
    id: "2",
    text: "Non, aucun",
    icon: FaBan,
    recommended: true,
  },
];

export const StepEightData = [
  { time: '07:00', price: '+5 €/h' },
  { time: '07:30', price: '+5 €/h' },
  { time: '08:00', price: '' },
  { time: '08:30', price: '' },
  { time: '09:00', price: '' },
  { time: '09:30', price: '' },
  { time: '10:00', price: '' },
  { time: '10:30', price: '' },
  { time: '11:00', price: '' },
  { time: '11:30', price: '' },
  { time: '12:00', price: '' },
  { time: '12:30', price: '' },
  { time: '13:00', price: '' },
  { time: '13:30', price: '' },
  { time: '14:00', price: '' },
  { time: '14:30', price: '' },
  { time: '15:00', price: '' },
  { time: '15:30', price: '' },
  { time: '16:00', price: '' },
  { time: '16:30', price: '' },
  { time: '17:00', price: '' },
  { time: '17:30', price: '' },
  { time: '18:00', price: '' },
  { time: '18:30', price: '' },
  { time: '19:00', price: '' },
  { time: '19:30', price: '' },
  { time: '20:00', price: '+5 €/h' },
  { time: '20:30', price: '+5 €/h' },
  { time: '21:00', price: '+5 €/h' },
  { time: '21:30', price: '+5 €/h' },
  { time: '22:00', price: '+5 €/h' },
];
