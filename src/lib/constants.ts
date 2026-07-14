import type { NavLink, SocialLink, FooterLink } from "@/types";

export const NAV_LINKS: NavLink[] = [
  { label: "Inicio", href: "#hero" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Líneas", href: "#lineas" },
  { label: "Actividades", href: "#actividades" },
  { label: "Bitácora", href: "#bitacora" },
  { label: "Impacto", href: "#impacto" },
  { label: "Contacto", href: "#contacto" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { name: "Instagram", url: "https://instagram.com/caucecolectivo", icon: "instagram" },
  { name: "Facebook", url: "https://facebook.com/caucecolectivo", icon: "facebook" },
  { name: "YouTube", url: "https://youtube.com/@caucecolectivo", icon: "youtube" },
  { name: "X", url: "https://x.com/caucecolectivo", icon: "twitter" },
];

export const FOOTER_INSTITUTIONAL: FooterLink[] = [
  { label: "Nosotros", href: "#nosotros" },
  { label: "Manifiesto", href: "#manifiesto" },
  { label: "Líneas de trabajo", href: "#lineas" },
  { label: "Transparencia", href: "#transparencia" },
  { label: "Impacto", href: "#impacto" },
];

export const FOOTER_PARTICIPA: FooterLink[] = [
  { label: "Unirse al colectivo", href: "#participa" },
  { label: "Voluntariado", href: "#participa" },
  { label: "Colaborar", href: "#participa" },
  { label: "Actividades", href: "#actividades" },
  { label: "Bitácora", href: "#bitacora" },
];

export const FOOTER_LEGAL: FooterLink[] = [
  { label: "Política de privacidad", href: "#" },
  { label: "Términos de uso", href: "#" },
  { label: "Accesibilidad", href: "#" },
];

export const SITE_CONFIG = {
  name: "Cauce Colectivo",
  description:
    "Organización ciudadana que genera impacto social mediante la participación comunitaria, el trabajo colaborativo y la articulación de iniciativas territoriales en la Región de Los Ríos, Chile.",
  url: "https://caucecolectivo.cl",
  location: "Valdivia, Región de Los Ríos, Chile",
  email: "hola@caucecolectivo.cl",
  phone: "+56 9 1234 5678",
};
