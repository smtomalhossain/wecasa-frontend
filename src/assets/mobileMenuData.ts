

export interface FooterLink {
  title: string;
}

export interface SectionLink {
  title: string;
  button?: boolean;
  subHeader?: boolean;
  underline?: boolean;
}

export interface Section {
  type: 'links' | 'linksWithArrows';
  title: string;
  links: (string | SectionLink)[];
  footerLinks?: FooterLink[];
}

export interface SubPage {
  title: string;
  button: { text: string }; // Only text, no extra 'action'
  sections: Section[];
}

export interface CategoryItem {
  name: string;
  subPage: SubPage;
}

export interface MobileMenuDataType {
  univers: {
    title: string;
    items: CategoryItem[];
  };
  standalone: {
    name: string;
    highlight?: boolean;
  }[];
  monCompte: {
    title: string;
    items: string[];
  };
  aPropos: {
    title: string;
    items: string[];
  };
}

// mobileMenuData.ts

export const mobileMenuData: MobileMenuDataType = {
  univers: {
    title: 'Les univers',
    items: [
      {
        name: 'Ménage & repassage',
        subPage: {
          title: 'Ménage sans engagement',
          button: { text: 'Réserver mon ménage' },
          sections: [
            {
              type: 'links',
              title: 'Les services ménage',
              links: [
                'Ménage état des lieux',
                'Aide ménagère pour personne âgée',
                'Ménage ponctuel',
                'Ménage régulier',
                'Ménage de printemps'
              ],
              footerLinks: [
                { title: 'Voir les services ménage' },
                { title: 'Devenir aide ménagère Wecasa' }
              ]
            },
            {
              type: 'linksWithArrows',
              title: 'Partout en France',
              links: ['Les villes', 'Les régions']
            },
            {
              type: 'linksWithArrows',
              title: 'Nos articles ménage',
              links: []
            }
          ]
        }
      },
      {
        name: 'Garde d\'enfants',
        subPage: {
          title: 'Garde d\'enfants sans engagement',
          button: { text: 'Réserver ma garde d\'enfants' },
          sections: [
            {
              type: 'links',
              title: 'Les services de garde d\'enfants',
              links: [
                'Garde d’enfants occasionnelle',
                'Garde d’enfants régulière',
                'Accompagnement école / crèche',
                'Baby-sitting'
              ],
              footerLinks: [
                { title: 'Voir tous les services de garde d\'enfants' },
                { title: 'Devenir pro Wecasa' }
              ]
            },
            {
              type: 'linksWithArrows',
              title: 'Partout en France',
              links: ['Les villes', 'Les régions']
            },
            {
              type: 'linksWithArrows',
              title: 'Nos articles sur la garde d\'enfants',
              links: []
            }
          ]
        }
      },
      {
        name: 'Coiffure à domicile',
        subPage: {
          title: 'Coiffure sans engagement',
          button: { text: 'Réserver ma coiffure' },
          sections: [
            {
              type: 'links',
              title: 'Les services coiffure',
              links: [
                'Coupe & Coiffage',
                'Coloration & Balayage',
                'Coiffure de soirée & de mariage'
              ],
              footerLinks: [
                { title: 'Voir tous les services de coiffure' },
                { title: 'Devenir pro Wecasa' }
              ]
            },
            {
              type: 'linksWithArrows',
              title: 'Partout en France',
              links: ['Les villes', 'Les régions']
            },
            {
              type: 'linksWithArrows',
              title: 'Nos articles sur la coiffure',
              links: []
            }
          ]
        }
      },
      {
        name: 'Beauté à domicile',
        subPage: {
          title: 'Beauté sans engagement',
          button: { text: 'Réserver ma beauté' },
          sections: [
            {
              type: 'links',
              title: 'Les services beauté',
              links: [
                'Épilations',
                'Maquillage',
                'Soins des mains et des pieds',
                'Soins du visage',
                'Soins du corps'
              ],
              footerLinks: [
                { title: 'Voir tous les services de beauté' },
                { title: 'Devenir pro Wecasa' }
              ]
            },
            {
              type: 'linksWithArrows',
              title: 'Partout en France',
              links: ['Les villes', 'Les régions']
            },
            {
              type: 'linksWithArrows',
              title: 'Nos articles sur la beauté',
              links: []
            }
          ]
        }
      },
      {
        name: 'Massage à domicile',
        subPage: {
          title: 'Massage sans engagement',
          button: { text: 'Réserver mon massage' },
          sections: [
            {
              type: 'links',
              title: 'Les services massage',
              links: [
                'Massage relaxant',
                'Massage énergisant',
                'Massage femme enceinte',
                'Massage prénatal',
                'Massage post-natal'
              ],
              footerLinks: [
                { title: 'Voir tous les services de massage' },
                { title: 'Devenir pro Wecasa' }
              ]
            },
            {
              type: 'linksWithArrows',
              title: 'Partout en France',
              links: ['Les villes', 'Les régions']
            },
            {
              type: 'linksWithArrows',
              title: 'Nos articles sur le massage',
              links: []
            }
          ]
        }
      },
      {
        name: 'Coach sportif à domicile',
        subPage: {
          title: 'Coach sportif sans engagement',
          button: { text: 'Réserver mon coaching' },
          sections: [
            {
              type: 'links',
              title: 'Les services de coaching sportif',
              links: [
                'Pilates',
                'Yoga',
                'Cardio',
                'Renforcement musculaire',
                'Fitness'
              ],
              footerLinks: [
                { title: 'Voir tous les services de coaching sportif' },
                { title: 'Devenir pro Wecasa' }
              ]
            },
            {
              type: 'linksWithArrows',
              title: 'Partout en France',
              links: ['Les villes', 'Les régions']
            },
            {
              type: 'linksWithArrows',
              title: 'Nos articles sur le coaching sportif',
              links: []
            }
          ]
        }
      }
    ]
  },
  monCompte: {
    title: 'Mon compte',
    items: ['Connexion']
  },
  aPropos: {
    title: 'À propos',
    items: ['Nous contacter', 'Centre d\'aide', 'Le Mag\' Wecasa']
  },
  standalone: [
    { name: 'Carte cadeau' },
    { name: 'Devenir pro Wecasa', highlight: true }
  ]
};
