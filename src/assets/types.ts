
// Desktop Menu Item Types 
export interface MenuItemTypes {
  title: string;
  link: string;
}

export interface HoverModalTypes {
  title: string;
  buttonText: string;
  mainLink: { title: string; link: string };
  servicesTitle: string;
  services: {
    col: number;
    items: (string | { text: string; highlight?: boolean; link?: string })[];
  }[];
}
