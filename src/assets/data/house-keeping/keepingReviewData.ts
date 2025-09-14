export type ReviewTypes = {
  title: string;
  text: string;
  author: string;
  meta: string;
  rating: number;
};

export type ReviewData = {
  averageRating: string;
  totalReviews: string;
  reviews: ReviewTypes[];
};

export const KeepingReviewData: ReviewData = {
    averageRating: '4.9/5',
    totalReviews: '465 920',
    reviews: [
      {
        title: "Ménage ponctuel classique, Produits ménagers",
        text: "Tres content du service de Samia, ponctuelle et sympathique. Je recommande.",
        author: "Manon (Busnes, 62350)",
        meta: "il y a 3 heures",
        rating: 5, // A rating of 5 out of 5
      },
      {
        title: "Ménage régulier classique",
        text: "Très bonne expérience. Lakhdar est super professionnel et fort sympathique. Je recommande fortement ses services. Merci pour votre travail !",
        author: "Colette (Le Havre, 76610)",
        meta: "il y a 3 heures",
        rating: 5, // A rating of 5 out of 5
      },
      {
        title: "Ménage ponctuel classique",
        text: "Merci infiniment à Martine pour le ménage réalisé avant un état des lieux de sortie. Ponctuelle, professionnelle et absolument efficace, je recomma..",
        author: "Victoire (Paris, 75020)",
        meta: "il y a 4 heures",
        rating: 4, // A rating of 4 out of 5
      },
      {
        title: "Ménage ponctuel classique",
        text: "Dalila est une personne très professionnelle, à l'écoute et attentionnée. J'ai pris une session ménage État des lieux de 2h30 ,nous avons évalué le..",
        author: "Victoire (Paris, 75020)",
        meta: "il y a 4 heures",
        rating: 4, // A rating of 4 out of 5
      },
      {
        title: "Ménage ponctuel classique",
        text: "Christine a fait des miracles la fée du logis et parmi nous",
        author: "Victoire (Paris, 75020)",
        meta: "il y a 4 heures",
        rating: 4, // A rating of 4 out of 5
      },
    ],
  }
