export interface Review {
  rating: number;
  meta: string;
  title: string;
  text: string;
  author: string;
}

export interface ReviewDataType {
  averageRating: number;
  totalReviews: number;
  reviews: Review[];
}

export const clientsReviewData: ReviewDataType = {
  averageRating: 4.71,
  totalReviews: 279,
  reviews: [
    {
      rating: 5,
      meta: "5/5",
      title: "Plateforme au top 👍",
      text: "Contact avec le client très simple, propositions de missions simple à accepter, selon notre emploi du temps et nos horaires. Plateforme sérieuse et accompagnement super",
      author: "Source Indeed : Aide a la personne - Compiegne (60)"
    },
    {
      rating: 5,
      meta: "5/5",
      title: "Environnement de travail agréable",
      text: "Travailler avec wecasa est une experience enrichissante, efficace une sensation de liberte.",
      author: "Source Indeed : Agent de service de nettoyage - Paris (75)"
    },
    {
      rating: 5,
      meta: "5/5",
      title: "Environnement de travail agréable",
      text: "Menage de toute la maison plus repassage. J'ai travaille pendant 6 ans pour une societe d'aide menagere du coup je pense avoir pas mal de connaissances. Wecasa sont top, a l'ecoute. Je ne trouve pas de difficulte dans mon poste.",
      author: "Source Indeed : Aide a la personne - Toulouse (31)"
    },
     {
      rating: 5,
      meta: "5/5",
      title: "Plateforme au top 👍",
      text: "Contact avec le client très simple, propositions de missions simple à accepter, selon notre emploi du temps et nos horaires. Plateforme sérieuse et accompagnement super",
      author: "Source Indeed : Aide a la personne - Compiegne (60)"
    },
    {
      rating: 5,
      meta: "5/5",
      title: "Environnement de travail agréable",
      text: "Travailler avec wecasa est une experience enrichissante, efficace une sensation de liberte.",
      author: "Source Indeed : Agent de service de nettoyage - Paris (75)"
    },
    {
      rating: 5,
      meta: "5/5",
      title: "Environnement de travail agréable",
      text: "Menage de toute la maison plus repassage. J'ai travaille pendant 6 ans pour une societe d'aide menagere du coup je pense avoir pas mal de connaissances. Wecasa sont top, a l'ecoute. Je ne trouve pas de difficulte dans mon poste.",
      author: "Source Indeed : Aide a la personne - Toulouse (31)"
    },
  ],
};