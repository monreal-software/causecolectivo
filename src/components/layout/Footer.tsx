"use client";

import Logo from "@/components/ui/Logo";
import Container from "@/components/ui/Container";
import {
  FOOTER_INSTITUTIONAL,
  FOOTER_PARTICIPA,
  FOOTER_LEGAL,
  SOCIAL_LINKS,
  SITE_CONFIG,
} from "@/lib/constants";
import { Mail, MapPin, Phone } from "lucide-react";

function SocialIcon({ icon }: { icon: string }) {
  switch (icon) {
    case "instagram":
      return (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
        </svg>
      );
    case "facebook":
      return (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      );
    case "youtube":
      return (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
    case "twitter":
      return (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    default:
      return null;
  }
}

export default function Footer() {
  return (
    <footer className="bg-fondo-oscuro text-texto-claro" role="contentinfo">
      <Container>
        <div className="py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            <div className="lg:col-span-1">
              <Logo className="[&_span:first-child]:text-white [&_span:last-child]:text-verde-suave [&_svg_circle]:stroke-verde-suave [&_svg_path:first-of-type]:stroke-white [&_svg_path:last-of-type]:stroke-primavera [&_svg_circle:last-of-type]:fill-white" />
              <p className="mt-4 text-sm text-verde-suave/70 leading-relaxed max-w-xs">
                {SITE_CONFIG.description}
              </p>
              <div className="mt-6 flex flex-col gap-2 text-sm text-verde-suave/70">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 flex-shrink-0 text-primavera" />
                  <span>{SITE_CONFIG.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 flex-shrink-0 text-primavera" />
                  <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white transition-colors">
                    {SITE_CONFIG.email}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 flex-shrink-0 text-primavera" />
                  <a href={`tel:${SITE_CONFIG.phone}`} className="hover:text-white transition-colors">
                    {SITE_CONFIG.phone}
                  </a>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-sm uppercase tracking-wider text-white mb-4">
                Institucional
              </h3>
              <ul className="space-y-2.5">
                {FOOTER_INSTITUTIONAL.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-verde-suave/70 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-sm uppercase tracking-wider text-white mb-4">
                Participa
              </h3>
              <ul className="space-y-2.5">
                {FOOTER_PARTICIPA.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-verde-suave/70 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-sm uppercase tracking-wider text-white mb-4">
                Legal
              </h3>
              <ul className="space-y-2.5">
                {FOOTER_LEGAL.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-verde-suave/70 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <h3 className="font-semibold text-sm uppercase tracking-wider text-white mb-3">
                  Síguenos
                </h3>
                <div className="flex gap-3">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-white/5 text-verde-suave/70 hover:bg-primavera/20 hover:text-white transition-all duration-200"
                      aria-label={`Síguenos en ${social.name}`}
                    >
                      <SocialIcon icon={social.icon} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-verde-suave/50">
            <p>&copy; {new Date().getFullYear()} Cauce Colectivo. Todos los derechos reservados.</p>
            <p className="flex items-center gap-1">
              Hecho con
              <span className="text-terracota" aria-label="amor">
                ♥
              </span>
              en Valdivia, Chile
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
