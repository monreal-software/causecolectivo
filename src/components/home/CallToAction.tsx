"use client";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { Heart, Handshake, ArrowRight } from "lucide-react";

export default function CallToAction() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1920&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-fondo-oscuro/85 backdrop-blur-[2px]" />
      </div>

      <Container className="relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <AnimatedSection>
            <div className="inline-flex p-3 rounded-full bg-primavera/10 mb-6">
              <Heart className="w-6 h-6 text-primavera" />
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white leading-tight text-balance">
              El cambio lo construimos{" "}
              <span className="text-primavera italic">juntos</span>
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <p className="mt-6 text-lg text-verde-suave/70 max-w-xl mx-auto leading-relaxed">
              No necesitas ser experto. Solo necesitas querer hacer la diferencia.
              Hay un lugar para ti en Cauce Colectivo.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.3}>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="primary" size="lg">
                <Handshake className="w-5 h-5" />
                Unirme al colectivo
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white/30 text-white hover:bg-white/10 hover:border-white/50"
              >
                Ser voluntario
                <ArrowRight className="w-5 h-5" />
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </Container>
    </section>
  );
}
