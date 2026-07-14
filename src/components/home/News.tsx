"use client";

import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedSection from "@/components/ui/AnimatedSection";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { publications } from "@/lib/data/publications";
import { formatDate } from "@/lib/utils";
import { ArrowRight, Clock } from "lucide-react";

export default function News() {
  return (
    <section id="bitacora" className="py-24 md:py-32 bg-fondo">
      <Container>
        <AnimatedSection>
          <SectionHeader
            title="Últimas desde la bitácora"
            subtitle="Noticias, crónicas y documentos del trabajo colectivo."
          />
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-6">
          {publications.map((pub, i) => (
            <AnimatedSection key={pub.id} delay={i * 0.1}>
              <article className="group h-full flex flex-col bg-white rounded-2xl border border-selva/5 overflow-hidden hover:shadow-lg hover:border-selva/10 transition-all duration-300">
                <div className="aspect-[16/10] overflow-hidden relative">
                  <img
                    src={pub.image}
                    alt={pub.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge>{pub.category}</Badge>
                  </div>
                </div>

                <div className="flex-1 flex flex-col p-5 sm:p-6">
                  <div className="flex items-center gap-2 text-xs text-texto-secundario mb-3">
                    <Clock className="w-3.5 h-3.5" />
                    <time dateTime={pub.date}>{formatDate(pub.date)}</time>
                    <span className="text-selva/30">&middot;</span>
                    <span>{pub.author}</span>
                  </div>

                  <h3 className="font-serif text-lg text-fondo-oscuro leading-snug mb-3 group-hover:text-selva transition-colors line-clamp-3">
                    {pub.title}
                  </h3>

                  <p className="text-sm text-texto-secundario leading-relaxed line-clamp-3 mb-4 flex-1">
                    {pub.excerpt}
                  </p>

                  <div className="flex items-center gap-2 text-sm font-medium text-selva group-hover:text-bosque transition-colors">
                    Leer más
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.3}>
          <div className="mt-12 text-center">
            <Button variant="outline" size="md">
              Ver toda la bitácora
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
