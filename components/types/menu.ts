export interface MegaMenuItem {
  name: string;
  href: string;
  children?:MegaMenuItem[];
}

export interface MegaMenuCategory {
  title: string;
  href?: string;
  items: MegaMenuItem[];
}