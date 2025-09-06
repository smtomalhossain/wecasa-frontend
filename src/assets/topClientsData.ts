// type/interface declare
interface ServiceCities {
  title: string;
  clients: string[];
}

interface TopClientsData {
  menage: ServiceCities;
  repassage: ServiceCities;
  gardeEnfants: ServiceCities;
  coiffure: ServiceCities;
  beaute: ServiceCities;
  massage: ServiceCities;
}

// object
export const topClientsData: TopClientsData = {
  menage: {
    title: "Ménage",
    clients: [
      "Ménage à Paris",
      "Ménage à Marseille",
      "Ménage à Lyon",
      "Ménage à Toulouse",
      "Ménage à Nice",
      "Ménage à Nantes",
      "Ménage à Strasbourg",
      "Ménage à Montpellier",
      "Ménage à Bordeaux",
      "Ménage à Lille",
      "Ménage à Rennes",
      "Ménage à Grenoble",
    ],
  },
  repassage: {
    title: "Repassage",
    clients: [
      "Repassage à Paris",
      "Repassage à Marseille",
      "Repassage à Lyon",
      "Repassage à Toulouse",
      "Repassage à Nice",
      "Repassage à Nantes",
      "Repassage à Strasbourg",
      "Repassage à Montpellier",
      "Repassage à Bordeaux",
      "Repassage à Lille",
      "Repassage à Rennes",
      "Repassage à Grenoble",
    ],
  },
  gardeEnfants: {
    title: "Garde d'enfants",
    clients: [
      "Garde d’enfants à Paris",
      "Garde d’enfants à Lyon",
      "Garde d’enfants à Courbevoie",
      "Garde d’enfants à Boulogne-Billancourt",
      "Garde d’enfants à Asnières-sur-Seine",
      "Garde d’enfants à Argenteuil",
      "Garde d’enfants à Neuilly-sur-Seine",
      "Garde d’enfants à Issy-les-Moulineaux",
      "Garde d’enfants à Suresnes",
      "Garde d’enfants à Vincennes",
    ],
  },
  coiffure: {
    title: "Coiffure",
    clients: [
      "Coiffure à Paris",
      "Coiffure à Marseille",
      "Coiffure à Lyon",
      "Coiffure à Toulouse",
      "Coiffure à Nice",
      "Coiffure à Nantes",
      "Coiffure à Strasbourg",
      "Coiffure à Montpellier",
      "Coiffure à Bordeaux",
      "Coiffure à Lille",
      "Coiffure à Rennes",
      "Coiffure à Grenoble",
    ],
  },
  beaute: {
    title: "Beauté",
    clients: [
      "Beauté à Paris",
      "Beauté à Marseille",
      "Beauté à Lyon",
      "Beauté à Toulouse",
      "Beauté à Nice",
      "Beauté à Nantes",
      "Beauté à Strasbourg",
      "Beauté à Montpellier",
      "Beauté à Bordeaux",
      "Beauté à Lille",
      "Beauté à Rennes",
      "Beauté à Grenoble",
    ],
  },
  massage: {
    title: "Massage",
    clients: [
      "Massage à Paris",
      "Massage à Marseille",
      "Massage à Lyon",
      "Massage à Toulouse",
      "Massage à Nice",
      "Massage à Nantes",
      "Massage à Strasbourg",
      "Massage à Montpellier",
      "Massage à Bordeaux",
      "Massage à Lille",
      "Massage à Rennes",
      "Massage à Grenoble",
    ],
  },
};
