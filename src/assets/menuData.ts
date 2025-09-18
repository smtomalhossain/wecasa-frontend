import { HoverModalProps } from "@/components/layout/HovelModal";
import { MenuItemTypes } from "./types";



export const MenuItems: MenuItemTypes[] = [
  {
    title: "Ménage",
    link: "/femme-menage-domicile",
  },
  {
    title: "Garde d'enfants",
    link: "/",
  },
  {
    title: "Coiffure",
    link: "/",
  },
  {
    title: "Beauté",
    link: "/",
  },
  {
    title: "Massage",
    link: "/",
  },
  {
    title: "Coach sportif",
    link: "/",
  },
];
// hoverContents.ts

export const hoverContents: Record<string, HoverModalProps> = {
  Ménage: {
    title: "Ménage sans engagement",
    buttonText: "Réserver mon ménage",
    mainLink: { title: "Devenir aide ménagère Wecasa", link: "/pro/inscription-aide-menagere" },
    servicesTitle: "Les services ménage",
    services: [
      {
        col: 1,
        items: [
          { text: "Ménage état des lieux", link: "/femme-menage-domicile/cat/menage-etat-des-lieux" },
          "Aide ménagère pour personne âgée",
          "Ménage ponctuel",
          "Ménage régulier",
          "Ménage de printemps",
          { text: "Autres services ménage", highlight: true },
        ],
      },
      {
        col: 2,
        items: [
          "Ménage classique",
          "Ménage inter-locations",
          "Repassage à domicile",
          "Ménage déménagement",
          "Ménage et repassage",
        ],
      },
    ],
  },
  "Garde d'enfants": {
    title: "Garde d'enfants à domicile",
    buttonText: "Réserver une garde",
    mainLink: { title: "Devenir garde d’enfants Wecasa", link: "#" },
    servicesTitle: "Les services de garde",
    services: [
      {
        col: 1,
        items: [
          "Garde ponctuelle",
          "Sortie d'école",
          "Baby-sitting soirée",
          "Aide aux devoirs",
          { text: "Autres services garde", highlight: true },
        ],
      },
      { col: 2, items: ["Garde régulière", "Mercredis", "Vacances scolaires"] },
    ],
  },
  Coiffure: {
    title: "Coiffure à domicile",
    buttonText: "Réserver une coiffure",
    mainLink: { title: "Devenir coiffeur Wecasa", link: "#" },
    servicesTitle: "Les services coiffure",
    services: [
      {
        col: 1,
        items: [
          "Coupe femme",
          "Coupe homme",
          "Coupe enfant",
          "Brushing",
          "Coloration",
          { text: "Autres services coiffure", highlight: true },
        ],
      },
      { col: 2, items: ["Mèches", "Balayage", "Chignon", "Mariage"] },
    ],
  },
  Beauté: {
    title: "Beauté à domicile",
    buttonText: "Réserver un soin",
    mainLink: { title: "Devenir esthéticienne Wecasa", link: "#" },
    servicesTitle: "Les services beauté",
    services: [
      {
        col: 1,
        items: [
          "Manucure",
          "Pédicure",
          "Épilation cire",
          "Épilation fil",
          { text: "Autres soins beauté", highlight: true },
        ],
      },
      {
        col: 2,
        items: ["Soins visage", "Soins corps", "Maquillage", "Forfaits beauté"],
      },
    ],
  },
  Massage: {
    title: "Massage à domicile",
    buttonText: "Réserver un massage",
    mainLink: { title: "Devenir masseur Wecasa", link: "#" },
    servicesTitle: "Les services massage",
    services: [
      {
        col: 1,
        items: [
          "Massage californien",
          "Massage suédois",
          "Massage relaxant",
          "Massage tonique",
          { text: "Autres massages", highlight: true },
        ],
      },
      {
        col: 2,
        items: [
          "Massage prénatal",
          "Massage duo",
          "Massage sportif",
          "Massage crânien",
        ],
      },
    ],
  },
  "Coach sportif": {
    title: "Coaching sportif à domicile",
    buttonText: "Réserver une séance",
    mainLink: { title: "Devenir coach sportif Wecasa", link: "#" },
    servicesTitle: "Les services coaching",
    services: [
      {
        col: 1,
        items: [
          "Coaching fitness",
          "Musculation",
          "Perte de poids",
          "Cardio training",
          { text: "Autres services coaching", highlight: true },
        ],
      },
      { col: 2, items: ["Yoga", "Pilates", "Boxe", "Stretching"] },
    ],
  },
};
