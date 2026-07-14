"use client";

import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { Handshake, Eye, Compass } from "lucide-react";

const pillars = [
  {
    icon: Handshake,
    title: "Participación",
    description: "Creemos en el poder colectivo. Cada persona tiene voz, y juntos construimos las decisiones que transforman nuestro territorio.",
  },
  {
    icon: Eye,
    title: "Transparencia",
    description: "Gestionamos con honestidad y rendimos cuentas a la comunidad. La confianza se construye con hechos, no con promesas.",
  },
  {
    icon: Compass,
    title: "Territorio",
    description: "Nuestro trabajo nace del lugar donde vivimos. Conocemos las necesidades porque caminamos las mismas calles que nuestra comunidad.",
  },
];

export default function AboutPreview() {
  return (
    <section id="nosotros" className="py-24 md:py-32 bg-fondo">
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <AnimatedSection direction="left">
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&q=80"
                  alt="Personas reunidas en actividad comunitaria de Cauce Colectivo"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-2xl bg-primavera/10 -z-10" />
              <div className="absolute -top-6 -left-6 w-24 h-24 rounded-full bg-terracota/10 -z-10" />
            </div>
          </AnimatedSection>

          <div>
            <AnimatedSection direction="right">
              <SectionHeader
                title="Un colectivo hecho por y para la comunidad"
                subtitle="Cauce Colectivo nació en Valdivia con la convicción de que el cambio social se construye desde abajo, con paciencia, honestidad y trabajo en conjunto."
                align="left"
              />
            </AnimatedSection>

            <div className="space-y-8">
              {pillars.map((pillar, i) => (
                <AnimatedSection key={pillar.title} direction="right" delay={i * 0.1}>
                  <div className="flex gap-5">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-selva/10 flex items-center justify-center">
                      <pillar.icon className="w-6 h-6 text-selva" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-fondo-oscuro">{pillar.title}</h3>
                      <p className="mt-1 text-sm text-texto-secundario leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
