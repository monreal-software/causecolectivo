export interface NavLink {
  label: string;
  href: string;
}

export interface WorkLine {
  slug: string;
  title: string;
  description: string;
  icon: string;
  image: string;
  color: string;
}

export interface Activity {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  spots: number;
  spotsTaken: number;
  status: "proximo" | "abierto" | "completo";
  category: string;
}

export interface Publication {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  category: string;
  image: string;
  slug: string;
}

export interface ImpactStat {
  value: number;
  label: string;
  suffix?: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface FooterLink {
  label: string;
  href: string;
}
