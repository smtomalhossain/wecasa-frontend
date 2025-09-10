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

export const cleaningReviewData: ReviewData = {
    averageRating: '4.9/5',
    totalReviews: '465 920',
    reviews: [
      {
        title: "Ménage ponctuel classique, Produits ménagers",
        text: "Parfait, sans regret très professionnel, je commande !!",
        author: "Manon (Busnes, 62350)",
        meta: "il y a 3 heures",
        rating: 5, // A rating of 5 out of 5
      },
      {
        title: "Ménage régulier classique",
        text: "Très contente de Melanie elle est sérieuse et ponctuelle je la recommande",
        author: "Colette (Le Havre, 76610)",
        meta: "il y a 3 heures",
        rating: 5, // A rating of 5 out of 5
      },
      {
        title: "Ménage ponctuel classique",
        text: "Parfait comme toujours !",
        author: "Victoire (Paris, 75020)",
        meta: "il y a 4 heures",
        rating: 4, // A rating of 4 out of 5
      },
      {
        title: "Ménage ponctuel classique",
        text: "Parfait comme toujours !",
        author: "Victoire (Paris, 75020)",
        meta: "il y a 4 heures",
        rating: 4, // A rating of 4 out of 5
      },
      {
        title: "Ménage ponctuel classique",
        text: "Parfait comme toujours !",
        author: "Victoire (Paris, 75020)",
        meta: "il y a 4 heures",
        rating: 4, // A rating of 4 out of 5
      },
      {
        title: "Ménage ponctuel classique",
        text: "Parfait comme toujours !",
        author: "Victoire (Paris, 75020)",
        meta: "il y a 4 heures",
        rating: 4, // A rating of 4 out of 5
      },
      {
        title: "Ménage ponctuel classique",
        text: "Parfait comme toujours !",
        author: "Victoire (Paris, 75020)",
        meta: "il y a 4 heures",
        rating: 4, // A rating of 4 out of 5
      },
    ],
  }
